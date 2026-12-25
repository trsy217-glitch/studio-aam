"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { KAKAO_CHANNEL_URL } from "@/lib/links";

// 상단 메뉴는 스크롤 앵커가 아니라 "탭"이다. 홈(/)에서는 해시(#portfolio 등)로 뷰를 전환하고,
// 다른 페이지(/trends 등)에서는 /#탭 으로 이동해 홈의 해당 탭을 연다.
// 상단 탭은 6개만 둔다: 홈 · 포트폴리오 · AAM 방식 · 진행순서 · 트렌드 소식 · 제작문의 상담
// (이야기·AI 기획실은 상단 메뉴에서 제외, AI 마케팅 체험은 푸터 사업자 정보 영역의 링크로 이동)
// 제작문의 상담은 내부 탭(#inquiry)이 아니라 카카오톡 채널 1:1 채팅으로 새 창에서 바로 연결한다 (2026-12-25).
const TABS = [
  { key: "home", label: "홈" },
  { key: "portfolio", label: "포트폴리오" },
  { key: "method", label: "AAM 방식" },
  { key: "process", label: "진행순서" },
];

const HASH_TO_TAB = {
  portfolio: "portfolio",
  "portfolio-showcase": "portfolio",
  "showroom-3d": "portfolio",
  "website-portfolio": "portfolio",
  story: "story",
  film: "story",
  method: "method",
  planner: "planner",
  "ai-lab": "ai-lab",
  process: "process",
  inquiry: "inquiry",
  contact: "inquiry",
};

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "";
  const isTrends = Boolean(pathname && pathname.startsWith("/trends"));
  const [hash, setHash] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sync = () => setHash(window.location.hash.replace(/^#/, ""));
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname]);

  // 탭을 옮기면 모바일 메뉴는 자동으로 닫는다.
  useEffect(() => {
    setOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const activeTab = isTrends ? "trends" : isHome ? HASH_TO_TAB[hash] || "home" : "";
  const hrefFor = (key) => (isHome ? `#${key}` : `/#${key}`);

  const items = [
    ...TABS,
    { key: "trends", label: "트렌드 소식", isPage: true },
    { key: "inquiry", label: "제작문의 상담", external: KAKAO_CHANNEL_URL },
  ];
  const hrefOf = (it) => (it.isPage ? "/trends" : it.external ? it.external : hrefFor(it.key));

  return (
    <header className={`nav-header${open ? " open" : ""}`}>
      <div className="nav-inner">
        <a className="nav-logo" href={isHome ? "#home" : "/"} onClick={() => setOpen(false)}>
          AAM STUDIO
        </a>

        <nav className="nav-links" aria-label="주요 메뉴">
          {items.map((it) => {
            const active = activeTab === it.key;
            return (
              <a
                key={it.key}
                href={hrefOf(it)}
                target={it.external ? "_blank" : undefined}
                rel={it.external ? "noopener noreferrer" : undefined}
                className={active ? "active" : undefined}
                aria-current={active ? "page" : undefined}
              >
                {it.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className="nav-burger"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          aria-controls="nav-drawer"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {open && (
        <nav className="nav-drawer" id="nav-drawer" aria-label="모바일 메뉴">
          {items.map((it) => {
            const active = activeTab === it.key;
            return (
              <a
                key={it.key}
                href={hrefOf(it)}
                target={it.external ? "_blank" : undefined}
                rel={it.external ? "noopener noreferrer" : undefined}
                className={`nav-drawer-link${active ? " active" : ""}`}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {it.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
