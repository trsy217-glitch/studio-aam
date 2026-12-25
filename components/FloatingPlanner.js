"use client";
import { useEffect, useState } from "react";
import { KAKAO_CHANNEL_URL } from "@/lib/links";

// 우측 하단 고정 버튼 — 카카오톡 채널 1:1 채팅으로 새 창에서 바로 연결한다 (2026-12-25).
// #inquiry 탭을 직접 열고 있을 때는 이미 안에 카카오 채널 버튼이 있으므로 버튼을 숨긴다.
const INQUIRY_HASHES = new Set(["inquiry", "contact"]);

export default function FloatingPlanner() {
  const [onInquiry, setOnInquiry] = useState(false);

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.replace(/^#/, "");
      setOnInquiry(INQUIRY_HASHES.has(hash));
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  if (onInquiry) return null;

  return (
    <a
      href={KAKAO_CHANNEL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="btn"
      aria-label="제작 문의상담 (카카오톡 채널)"
      style={{ position: "fixed", right: 20, bottom: 20, zIndex: 50, boxShadow: "0 8px 24px rgba(27,23,37,.28)" }}
    >
      제작 문의상담
    </a>
  );
}
