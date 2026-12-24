"use client";
import { useEffect, useState } from "react";

// 우측 하단 고정 버튼 — 히어로의 '제작 문의상담' 버튼과 같은 문의상담 탭(#inquiry)으로 이동한다.
// 이미 문의상담 탭에 들어와 있을 때는 버튼을 숨긴다.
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
      href="#inquiry"
      className="btn"
      aria-label="제작 문의상담"
      style={{ position: "fixed", right: 20, bottom: 20, zIndex: 50, boxShadow: "0 8px 24px rgba(27,23,37,.28)" }}
    >
      제작 문의상담
    </a>
  );
}
