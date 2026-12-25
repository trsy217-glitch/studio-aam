"use client";

import { useEffect, useState } from "react";
import InquiryForm from "@/components/InquiryForm";
import InquiryBoard from "@/components/InquiryBoard";
import InquiryAdmin from "@/components/InquiryAdmin";
import { KAKAO_CHANNEL_URL } from "@/lib/links";

// 제작문의 상담 탭 (#inquiry)
//  · 문의 작성      — 홈페이지 안에서 문의를 남기고 서버에 저장
//  · 문의·답변 현황 — 공개 문의와 관리자 답변 확인 (비밀글은 비밀번호로 열람)
//  · 관리자 모드    — 관리자 로그인 후 답변 작성·수정·삭제·상태 변경
const VIEWS = [
  { key: "write", label: "문의 작성" },
  { key: "board", label: "문의·답변 현황" },
  { key: "admin", label: "관리자 모드" },
];

export default function InquirySection() {
  const [view, setView] = useState("write");
  // meta: 서버 저장소(Supabase) · 관리자 비밀번호 설정 상태 — 아직 연결 전이면 화면에 그대로 안내한다.
  const [meta, setMeta] = useState(null);

  useEffect(() => {
    let alive = true;
    fetch("/api/inquiries", { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => {
        if (!alive) return;
        setMeta({
          configured: Boolean(j.configured),
          tableReady: j.tableReady !== false,
          adminConfigured: Boolean(j.adminConfigured),
        });
      })
      .catch(() => {
        if (alive) setMeta({ configured: null, tableReady: null, adminConfigured: null });
      });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section className="section inq-section" id="inquiry">
      <div className="wrap inq-wrap">
        <div className="inq-side">
          <div className="section-head inq-head">
            <p className="label">Contact · 제작 문의상담</p>
            <h2>제작 문의상담</h2>
            <p>
              궁금한 점을 남겨 주시면 확인 후 답변드립니다. 답변은 <strong>문의·답변 현황</strong>에서 보실 수 있고,
              급한 상담은 <strong>카카오톡 채널</strong>로 바로 이야기하셔도 좋습니다.
            </p>
          </div>

          <div className="inq-tabs" role="tablist" aria-label="제작문의 상담 메뉴">
            {VIEWS.map((v) => (
              <button
                key={v.key}
                type="button"
                role="tab"
                id={`inq-tab-${v.key}`}
                aria-selected={view === v.key}
                aria-controls={`inq-view-${v.key}`}
                className={`inq-tab${view === v.key ? " on" : ""}`}
                onClick={() => setView(v.key)}
              >
                {v.label}
              </button>
            ))}
          </div>

          <a className="inq-kakao-link" href={KAKAO_CHANNEL_URL} target="_blank" rel="noopener noreferrer">
            카카오톡 채널로 바로 상담하기 →
          </a>
        </div>

        <div className="inq-panel" role="tabpanel" id={`inq-view-${view}`} aria-labelledby={`inq-tab-${view}`}>
          {view === "write" && <InquiryForm meta={meta} onGoBoard={() => setView("board")} />}
          {view === "board" && <InquiryBoard />}
          {view === "admin" && <InquiryAdmin />}
        </div>
      </div>
    </section>
  );
}
