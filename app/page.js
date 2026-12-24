"use client";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Narration from "@/components/Narration";
import Approach from "@/components/Approach";
import Portfolio from "@/components/Portfolio";
import FilmPortfolio from "@/components/FilmPortfolio";
import ShowroomThreeD from "@/components/ShowroomThreeD";
import Planner from "@/components/Planner";
import AiMarketingLab from "@/components/AiMarketingLab";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingPlanner from "@/components/FloatingPlanner";
import InquirySection from "@/components/InquirySection";

// 스크롤로 이어지던 홈을 상단 메뉴(탭) 전환형으로 바꾼다.
// 해시(#portfolio, #story …)를 탭 키로 쓴다 → 새로고침·뒤로가기·공유가 그대로 동작한다.
const HASH_TO_TAB = {
  "": "home",
  home: "home",
  hero: "home",
  portfolio: "portfolio",
  "portfolio-showcase": "portfolio",
  "showroom-3d": "portfolio",
  "film-portfolio": "portfolio",
  story: "story",
  film: "story",
  method: "method",
  planner: "planner",
  "ai-lab": "ai-lab",
  process: "process",
  inquiry: "inquiry",
  contact: "inquiry",
};

function tabFromHash(hash) {
  return HASH_TO_TAB[String(hash || "").replace(/^#/, "")] || "home";
}

export default function Page() {
  const [tab, setTab] = useState("home");

  useEffect(() => {
    const sync = () => {
      setTab(tabFromHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <main className={`home-main tab-${tab}`}>
      <Navbar />

      {tab === "home" && <Hero />}

      {tab === "portfolio" && (
        <div className="tab-view">
          <Portfolio />
          <ShowroomThreeD />
          <FilmPortfolio />
        </div>
      )}

      {tab === "story" && (
        <div className="tab-view">
          <Narration />
        </div>
      )}

      {tab === "method" && (
        <div className="tab-view">
          <Approach />
        </div>
      )}

      {tab === "planner" && (
        <div className="tab-view">
          <Planner />
        </div>
      )}

      {tab === "ai-lab" && (
        <div className="tab-view">
          <AiMarketingLab />
        </div>
      )}

      {tab === "process" && (
        <div className="tab-view">
          <Process />
        </div>
      )}

      {tab === "inquiry" && (
        <div className="tab-view">
          <InquirySection />
          <Contact />
        </div>
      )}

      {tab !== "home" && <Footer />}
      <FloatingPlanner />
    </main>
  );
}
