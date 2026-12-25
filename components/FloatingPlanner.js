import { KAKAO_CHANNEL_URL } from "@/lib/links";

// 우측 가장자리 고정 탭 — 카카오 노란색(#FEE500) 카카오 상담 아이콘.
// 누르면 카카오톡 채널 1:1 채팅이 새 창으로 열린다. 모든 탭(#inquiry 포함)에서 항상 보인다. (2026-12-25)
export default function FloatingPlanner() {
  return (
    <a
      href={KAKAO_CHANNEL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="kakao-tab"
      aria-label="카카오톡 상담 — 새 창으로 열기"
    >
      <svg className="kakao-tab-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M12 3.5c-4.97 0-9 3.02-9 6.75 0 2.32 1.46 4.36 3.7 5.6l-.9 3.1c-.06.2.15.36.33.25l3.6-2.42c.73.13 1.49.22 2.27.22 4.97 0 9-3.02 9-6.75s-4.03-6.75-9-6.75z"
        />
      </svg>
      <span className="kakao-tab-label">카카오 상담</span>
    </a>
  );
}
