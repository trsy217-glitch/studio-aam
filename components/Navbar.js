"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "#portfolio", label: "포트폴리오" },
  { href: "#film", label: "이야기" },
  { href: "#method", label: "AAM 방식" },
  { href: "#planner", label: "AI 기획실" },
  { href: "#ai-lab", label: "AI 마케팅 체험" },
  { href: "#process", label: "진행순서" },
  { href: "/trends", label: "트렌드 소식" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "";
  // 하위 페이지에서는 앵커 링크가 홈 섹션으로 돌아가도록 앞에 "/"를 붙인다.
  const resolve = (href) => (href.startsWith("#") && !isHome ? `/${href}` : href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="nav-header" style={scrolled ? {} : { background: "transparent", boxShadow: "none" }}>
      <div className="nav-inner">
        <a className="nav-logo" href={isHome ? "#" : "/"}>
          AAM STUDIO
        </a>
        <nav className="nav-links">
          {LINKS.map((l) => (
            <a key={l.href} href={resolve(l.href)}>{l.label}</a>
          ))}
        </nav>
        <a className="nav-cta" href={resolve("#planner")}>
          7분 AI 기획실
        </a>
      </div>
    </header>
  );
}
