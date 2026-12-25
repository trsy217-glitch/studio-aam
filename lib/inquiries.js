// 웹 제작문의 상담(문의 · 답변 + 관리자 모드) 공용 서버 헬퍼.
// 이 파일은 API 라우트(서버)에서만 불러온다 — 비밀번호·세션 서명 키가 브라우저로 나가지 않는다.
import crypto from "node:crypto";

export const ADMIN_COOKIE = "aam_inq_admin";
export const SESSION_TTL_SEC = 60 * 60 * 8; // 관리자 로그인 유지 8시간
export const INTERESTS = ["웹·앱", "3D 쇼룸", "영상", "AI 직원", "대만 마케팅", "기타"];
export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/* ── 관리자 인증 ───────────────────────────────────────
   관리자 비밀번호는 소스코드에 두지 않는다. 배포 환경변수 INQUIRY_ADMIN_PASSWORD 로만 읽는다.
   값이 없으면 관리자 로그인은 잠기고, 화면에는 "설정 필요" 안내가 뜬다. */
export function adminConfigured() {
  return Boolean(process.env.INQUIRY_ADMIN_PASSWORD);
}

function sessionKey() {
  const pw = process.env.INQUIRY_ADMIN_PASSWORD || "";
  const explicit = process.env.INQUIRY_SESSION_SECRET;
  const base = explicit && explicit.length >= 16 ? explicit : `aam-inquiry-admin|${pw}`;
  return crypto.createHash("sha256").update(base).digest();
}

function sign(payload) {
  return crypto.createHmac("sha256", sessionKey()).update(payload).digest("base64url");
}

export function checkAdminPassword(input) {
  const expected = process.env.INQUIRY_ADMIN_PASSWORD;
  if (!expected) return false;
  const a = crypto.createHash("sha256").update(String(input || "")).digest();
  const b = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

export function createAdminToken() {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SEC;
  const payload = Buffer.from(JSON.stringify({ exp })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifyAdminToken(token) {
  if (!token || typeof token !== "string" || !token.includes(".")) return false;
  const [payload, sig] = token.split(".");
  const expect = sign(payload);
  const a = Buffer.from(String(sig));
  const b = Buffer.from(String(expect));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const { exp } = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return typeof exp === "number" && exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export function readCookie(req, name) {
  const raw = req.headers.get("cookie") || "";
  for (const part of raw.split(";")) {
    const i = part.indexOf("=");
    if (i === -1) continue;
    if (part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return "";
}

export function isAdminRequest(req) {
  return adminConfigured() && verifyAdminToken(readCookie(req, ADMIN_COOKIE));
}

export function adminCookieHeader(req, token, maxAge = SESSION_TTL_SEC) {
  const proto = (req.headers.get("x-forwarded-proto") || "").split(",")[0].trim();
  const secure = proto === "https" ? "; Secure" : "";
  if (!token) return `${ADMIN_COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure}`;
  return `${ADMIN_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`;
}

/* ── 비밀글 비밀번호 (scrypt + 무작위 salt) ───────────── */
export function hashPassword(pw) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(String(pw), salt, 32).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(pw, stored) {
  if (!stored || !stored.includes(":")) return false;
  const [salt, hash] = stored.split(":");
  try {
    const calc = crypto.scryptSync(String(pw || ""), salt, 32);
    const want = Buffer.from(hash, "hex");
    return calc.length === want.length && crypto.timingSafeEqual(calc, want);
  } catch {
    return false;
  }
}

/* ── 표시용 정리 ─────────────────────────────────────── */
export function maskName(name) {
  const s = String(name || "").trim();
  if (!s) return "익명";
  if (s.length === 1) return s;
  return s[0] + "○".repeat(Math.min(s.length - 1, 4));
}

export function statusOf(v) {
  return v === "answered" ? "answered" : "pending";
}

export function isMissingTable(error) {
  if (!error) return false;
  if (error.code === "42P01" || error.code === "PGRST205") return true;
  return /relation .* does not exist|could not find the table/i.test(error.message || "");
}

export function clientIp(req) {
  return (
    (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
    req.headers.get("x-real-ip") ||
    "local"
  );
}

export function ipHash(ip) {
  return crypto.createHash("sha256").update(String(ip)).digest("hex").slice(0, 16);
}
