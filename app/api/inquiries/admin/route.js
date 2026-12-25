import { getAdminClient } from "@/lib/supabase";
import { isAdminRequest, isMissingTable } from "@/lib/inquiries";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GET /api/inquiries/admin — 관리자만: 연락처·비밀글·답변까지 포함한 전체 문의 목록
export async function GET(req) {
  if (!isAdminRequest(req)) {
    return Response.json({ error: "관리자 로그인이 필요합니다." }, { status: 401 });
  }
  const db = getAdminClient();
  if (!db) {
    return Response.json({ error: "웹 문의 저장소(Supabase)가 연결되지 않았습니다." }, { status: 503 });
  }

  const { data, error } = await db
    .from("inquiries")
    .select("id, name, contact, interests, detail, secret, status, answer, created_at, answered_at, updated_at")
    .order("created_at", { ascending: false })
    .limit(200);

  if (error) {
    if (isMissingTable(error)) {
      return Response.json(
        { error: "inquiries 테이블이 없습니다. supabase/schema.sql 을 실행해 주세요.", code: "DB_TABLE_MISSING" },
        { status: 503 }
      );
    }
    console.error("[inquiries admin GET]", error.message);
    return Response.json({ error: "문의 목록을 불러오지 못했습니다." }, { status: 500 });
  }

  return Response.json({ ok: true, items: data || [] });
}
