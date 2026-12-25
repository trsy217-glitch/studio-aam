import { getAdminClient } from "@/lib/supabase";
import { tooManyRequests } from "@/lib/ratelimit";
import { UUID_RE, maskName, statusOf, verifyPassword, clientIp, isMissingTable } from "@/lib/inquiries";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// POST /api/inquiries/[id]/unlock — 비밀글을 비밀번호로 열람한다.
// 공개 문의는 비밀번호 없이 그대로 돌려준다.
export async function POST(req, { params }) {
  const { id } = await params;
  if (!UUID_RE.test(String(id || ""))) {
    return Response.json({ error: "문의를 찾을 수 없습니다." }, { status: 404 });
  }

  const ip = clientIp(req);
  if (tooManyRequests(`inq-unlock:${ip}`, 20, 60_000)) {
    return Response.json({ error: "시도가 너무 많습니다. 잠시 후 다시 시도해 주세요." }, { status: 429 });
  }

  const db = getAdminClient();
  if (!db) {
    return Response.json({ error: "웹 문의 저장소가 아직 연결되지 않았습니다." }, { status: 503 });
  }

  const { data, error } = await db
    .from("inquiries")
    .select("id, name, interests, detail, answer, secret, password_hash, status, created_at, answered_at")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    if (isMissingTable(error)) return Response.json({ error: "문의 테이블이 아직 만들어지지 않았습니다." }, { status: 503 });
    console.error("[inquiries unlock]", error.message);
    return Response.json({ error: "문의를 불러오지 못했습니다." }, { status: 500 });
  }
  if (!data) return Response.json({ error: "문의를 찾을 수 없습니다." }, { status: 404 });

  if (data.secret) {
    let body = {};
    try {
      body = await req.json();
    } catch {
      body = {};
    }
    if (!verifyPassword(String(body.password || ""), data.password_hash)) {
      return Response.json({ error: "비밀번호가 올바르지 않습니다." }, { status: 403 });
    }
  }

  return Response.json({
    ok: true,
    item: {
      id: data.id,
      name: maskName(data.name),
      interests: data.interests || "",
      detail: data.detail || "",
      answer: data.answer || "",
      status: statusOf(data.status),
      secret: Boolean(data.secret),
      created_at: data.created_at,
      answered_at: data.answered_at || null,
    },
  });
}
