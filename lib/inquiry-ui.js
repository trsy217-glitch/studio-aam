// 웹 제작문의 상담 화면(클라이언트 컴포넌트) 공용 상수·포맷터.
// 서버 전용 헬퍼(lib/inquiries.js)는 node:crypto 를 쓰므로 클라이언트에서 불러오지 않는다.
export const INQUIRY_INTERESTS = ["웹·앱", "3D 쇼룸", "영상", "AI 직원", "대만 마케팅", "기타"];

export const STATUS_LABEL = { pending: "답변 대기", answered: "답변 완료" };

export function fmtDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())}`;
}

export function shortId(id) {
  return String(id || "").slice(0, 8);
}
