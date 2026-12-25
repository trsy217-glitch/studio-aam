import { getAdminClient } from "@/lib/supabase";
import { tooManyRequests } from "@/lib/ratelimit";
import {
  INTERESTS,
  adminConfigured,
  hashPassword,
  maskName,
  statusOf,
  isMissingTable,
  clientIp,
  ipHash,
} from "@/lib/inquiries";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GET /api/inquiries — 공개 문의·답변 목록 + 저장소 설정 상태
//   비밀글은 내용 없이 잠긴 항목(locked)으로만 내려보내고, 비밀번호는 /api/inquiries/[id]/unlock 에서 확인한다.
export async function GET() {
  const db = getAdminClient();
  const meta = { configured: Boolean(db), adminConfigured: adminConfigured() };
  if (!db) return Response.json({ ...meta, tableReady: false, items: [] });

  const { data, error } = await db
    .from("inquiries")
    .select("id, name, interests, detail, secret, status, answer, created_at, answered_at")
    .order("created_at", { ascending: false })
    .limit(40);

  if (error) {
    if (isMissingTable(error)) return Response.json({ ...meta, tableReady: false, items: [] });
    console.error("[inquiries GET]", error.message);
    return Response.json({ ...meta, tableReady: true, items: [], error: "문의 목록을 불러오지 못했습니다." }, { status: 500 });
  }

  const items = (data || []).map((row) => {
    const base = {
      id: row.id,
      name: maskName(row.name),
      interests: row.interests || "",
      status: statusOf(row.status),
      created_at: row.created_at,
      answered_at: row.answered_at || null,
      secret: Boolean(row.secret),
    };
    if (row.secret) return { ...base, locked: true };
    return { ...base, detail: row.detail || "", answer: row.answer || "" };
  });

  return Response.json({ ...meta, tableReady: true, items });
}

// POST /api/inquiries — 고객 문의 등록
export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "요청 형식이 올바르지 않습니다." }, { status: 400 });
  }

  const ip = clientIp(req);
  if (tooManyRequests(`inquiries:${ip}`, 8, 60_000)) {
    return Response.json({ error: "문의가 너무 많습니다. 잠시 후 다시 시도해 주세요." }, { status: 429 });
  }

  const name = String(body.name || "").trim().slice(0, 60);
  const contact = String(body.contact || "").trim().slice(0, 100);
  const detail = String(body.detail || "").trim().slice(0, 2000);
  const interests = Array.isArray(body.interests)
    ? body.interests.filter((x) => INTERESTS.includes(x)).slice(0, INTERESTS.length)
    : [];
  const secret = Boolean(body.secret);
  const password = String(body.password || "");

  const fields = {};
  if (!name) fields.name = "이름 또는 업체명을 입력해 주세요.";
  if (!contact) fields.contact = "연락처(전화 또는 이메일)를 입력해 주세요.";
  if (!detail) fields.detail = "문의 내용을 입력해 주세요.";
  if (secret && (password.length < 4 || password.length > 60)) {
    fields.password = "비밀글 비밀번호는 4~60자로 정해 주세요.";
  }
  if (Object.keys(fields).length) {
    return Response.json({ error: "입력 내용을 확인해 주세요.", fields }, { status: 400 });
  }

  const db = getAdminClient();
  if (!db) {
    return Response.json(
      {
        error: "웹 문의 저장소가 아직 연결되지 않았습니다. 카카오톡 상담을 이용해 주세요.",
        code: "DB_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  const { data, error } = await db
    .from("inquiries")
    .insert({
      name,
      contact,
      detail,
      interests: interests.join(", "),
      secret,
      password_hash: secret ? hashPassword(password) : null,
      status: "pending",
      ip_hash: ipHash(ip),
      user_agent: (req.headers.get("user-agent") || "").slice(0, 300),
    })
    .select("id, created_at")
    .single();

  if (error) {
    if (isMissingTable(error)) {
      return Response.json(
        {
          error: "문의 테이블이 아직 만들어지지 않았습니다. supabase/schema.sql 을 실행해 주세요.",
          code: "DB_TABLE_MISSING",
        },
        { status: 503 }
      );
    }
    console.error("[inquiries POST]", error.message);
    return Response.json({ error: "문의를 접수하지 못했습니다. 잠시 후 다시 시도해 주세요." }, { status: 500 });
  }

  return Response.json({ ok: true, id: data.id, createdAt: data.created_at }, { status: 201 });
}
