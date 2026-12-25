import { tooManyRequests } from "@/lib/ratelimit";
import {
  adminConfigured,
  checkAdminPassword,
  createAdminToken,
  adminCookieHeader,
  isAdminRequest,
  clientIp,
} from "@/lib/inquiries";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GET /api/inquiries/admin/session — 관리자 설정 여부 · 로그인 상태
export async function GET(req) {
  return Response.json({ adminConfigured: adminConfigured(), authenticated: isAdminRequest(req) });
}

// POST /api/inquiries/admin/session — 관리자 비밀번호 로그인 (환경변수 INQUIRY_ADMIN_PASSWORD 와 대조)
export async function POST(req) {
  if (!adminConfigured()) {
    return Response.json(
      {
        error: "관리자 비밀번호가 아직 설정되지 않았습니다. 배포 환경변수 INQUIRY_ADMIN_PASSWORD 를 설정해 주세요.",
        code: "ADMIN_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  const ip = clientIp(req);
  if (tooManyRequests(`inq-admin-login:${ip}`, 8, 5 * 60_000)) {
    return Response.json({ error: "로그인 시도가 너무 많습니다. 잠시 후 다시 시도해 주세요." }, { status: 429 });
  }

  let body = {};
  try {
    body = await req.json();
  } catch {
    body = {};
  }
  if (!checkAdminPassword(body.password)) {
    return Response.json({ error: "비밀번호가 올바르지 않습니다." }, { status: 401 });
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "Set-Cookie": adminCookieHeader(req, createAdminToken()),
    },
  });
}

// DELETE /api/inquiries/admin/session — 로그아웃 (쿠키 삭제)
export async function DELETE(req) {
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "Set-Cookie": adminCookieHeader(req, "", 0),
    },
  });
}
