import { getAdminClient } from "@/lib/supabase";
import { UUID_RE, isAdminRequest, isMissingTable, statusOf } from "@/lib/inquiries";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// PATCH /api/inquiries/admin/[id] — 관리자만: 답변 작성·수정 + 상태 변경(답변 대기 / 답변 완료)
export async function PATCH(req, { params }) {
  if (!isAdminRequest(req)) {
    return Response.json({ error: "관리자 로그인이 필요합니다." }, { status: 401 });
  }
  const { id } = await params;
  if (!UUID_RE.test(String(id || ""))) {
    return Response.json({ error: "문의를 찾을 수 없습니다." }, { status: 404 });
  }

  let body = {};
  try {
    body = await req.json();
  } catch {
    body = {};
  }

  const answer = String(body.answer ?? "").trim().slice(0, 4000);
  const requested = body.status === "answered" || body.status === "pending" ? body.status : null;
  const status = requested || (answer ? "answered" : "pending");
  if (status === "answered" && !answer) {
    return Response.json({ error: "답변 내용을 입력해야 '답변 완료'로 바꿀 수 있습니다." }, { status: 400 });
  }

  const db = getAdminClient();
  if (!db) {
    return Response.json({ error: "웹 문의 저장소(Supabase)가 연결되지 않았습니다." }, { status: 503 });
  }

  const now = new Date().toISOString();
  const { data, error } = await db
    .from("inquiries")
    .update({
      answer,
      status,
      answered_at: status === "answered" ? now : null,
      updated_at: now,
    })
    .eq("id", id)
    .select("id, name, contact, interests, detail, secret, status, answer, created_at, answered_at, updated_at")
    .maybeSingle();

  if (error) {
    if (isMissingTable(error)) {
      return Response.json({ error: "inquiries 테이블이 없습니다." }, { status: 503 });
    }
    console.error("[inquiries admin PATCH]", error.message);
    return Response.json({ error: "답변을 저장하지 못했습니다." }, { status: 500 });
  }
  if (!data) return Response.json({ error: "문의를 찾을 수 없습니다." }, { status: 404 });

  return Response.json({ ok: true, item: { ...data, status: statusOf(data.status) } });
}

// DELETE /api/inquiries/admin/[id] — 관리자만: 문의 삭제
export async function DELETE(req, { params }) {
  if (!isAdminRequest(req)) {
    return Response.json({ error: "관리자 로그인이 필요합니다." }, { status: 401 });
  }
  const { id } = await params;
  if (!UUID_RE.test(String(id || ""))) {
    return Response.json({ error: "문의를 찾을 수 없습니다." }, { status: 404 });
  }

  const db = getAdminClient();
  if (!db) {
    return Response.json({ error: "웹 문의 저장소(Supabase)가 연결되지 않았습니다." }, { status: 503 });
  }

  const { error } = await db.from("inquiries").delete().eq("id", id);
  if (error) {
    if (isMissingTable(error)) return Response.json({ error: "inquiries 테이블이 없습니다." }, { status: 503 });
    console.error("[inquiries admin DELETE]", error.message);
    return Response.json({ error: "문의를 삭제하지 못했습니다." }, { status: 500 });
  }

  return Response.json({ ok: true });
}
