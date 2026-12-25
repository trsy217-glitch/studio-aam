"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ALL_WORKS, PORTFOLIO_SECTIONS } from "@/lib/portfolio-data";
import PortfolioCorridor from "@/components/PortfolioCorridor";
import PortfolioModal from "@/components/PortfolioModal";
import useModalHistory from "@/lib/useModalHistory";

// 각 파트 공통 스타일: 검정 배경 위 16:10 큰 이미지 카드가 한 줄로 부드럽게 흐르는 마퀴.
// 카드를 누르면 상세가 열리고, hover·touch 중에는 흐름이 잠시 멈춘다.
function MarqueeRow({ items, hoverText, onOpen }) {
  const [paused, setPaused] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const pause = () => {
    clearTimeout(timer.current);
    setPaused(true);
  };
  const resumeSoon = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPaused(false), 2200);
  };

  const loop = [...items, ...items];

  return (
    <div
      className={`pf-marquee${paused ? " is-paused" : ""}`}
      onTouchStart={pause}
      onTouchEnd={resumeSoon}
      onTouchCancel={resumeSoon}
    >
      <div className="pf-track" style={{ "--pf-count": items.length }}>
        {loop.map((it, i) => {
          const clone = i >= items.length;
          return (
            <button
              type="button"
              key={`${it.key}-${i}`}
              className="pf-card"
              data-hover={hoverText}
              onClick={() => onOpen(it)}
              aria-label={`${it.title} 자세히 보기`}
              aria-hidden={clone || undefined}
              tabIndex={clone ? -1 : 0}
            >
              <img
                src={it.img}
                alt={clone ? "" : `${it.title} 대표 이미지`}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
              {it.cat === "film" && (
                <span className="pf-play" aria-hidden="true">
                  ▶
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [modal, setModal] = useState(null);
  const closeModal = useModalHistory(Boolean(modal), setModal);

  const openWorkFromCorridor = useCallback((item) => {
    setModal({ kind: "work", item, backTo: null });
  }, []);

  const openList = useCallback((cat) => {
    setModal({ kind: "list", cat });
  }, []);

  const openWorkFromList = useCallback((item, cat) => {
    setModal({ kind: "work", item, backTo: cat });
  }, []);

  const openWorkFromMarquee = useCallback((item) => {
    setModal({ kind: "work", item, backTo: item.cat });
  }, []);

  return (
    <div className="portfolio-tab" id="portfolio">
      <PortfolioCorridor items={ALL_WORKS} onOpen={openWorkFromCorridor} />

      {PORTFOLIO_SECTIONS.map((sec) => (
        <section className="pf-section" id={sec.id} key={sec.key}>
          <div className="wrap wide pf-top">
            <div className="section-head">
              <p className="label">{sec.label}</p>
              <h2>{sec.title}</h2>
              <p>{sec.desc}</p>
            </div>
            <button
              type="button"
              className="btn small ghost pf-more"
              onClick={() => openList(sec.key)}
              aria-label={`${sec.title} 전체 ${sec.items.length}${sec.key === "film" ? "편" : "개"} 자세히보기`}
            >
              자세히보기
              <span className="pf-more-count">{sec.items.length}</span>→
            </button>
          </div>

          <MarqueeRow items={sec.items} hoverText={sec.hoverText} onOpen={openWorkFromMarquee} />
        </section>
      ))}

      <PortfolioModal
        modal={modal}
        onClose={closeModal}
        onOpenList={openList}
        onOpenWork={openWorkFromList}
      />
    </div>
  );
}
