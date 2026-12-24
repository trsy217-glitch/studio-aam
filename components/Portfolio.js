"use client";
import { useMemo } from "react";
import { PORTFOLIO } from "@/lib/portfolio";
import PortfolioCorridor from "@/components/PortfolioCorridor";

// 작업물 카드는 클릭 없이 보여 주기 전용이다. (이미지 + 제목만 있던 아래 영역은 이미지만 남긴다)
function Card({ item, clone }) {
  return (
    <div className={`work${clone ? " clone" : ""}`} aria-hidden={clone || undefined}>
      <span className="thumb">
        <img src={item.images[0]} alt={clone ? "" : item.title} loading="lazy" />
      </span>
    </div>
  );
}

function Row({ items, reverse }) {
  // 마키 애니메이션을 위해 한 벌을 더 붙인다. 모바일에서는 복제분을 숨기고 직접 스크롤한다.
  const loop = [...items, ...items];

  return (
    <div className={`marquee${reverse ? " rev" : ""}`}>
      <div className="marquee-track">
        {loop.map((it, i) => (
          <Card key={`${it.id}-${i}`} item={it} clone={i >= items.length} />
        ))}
      </div>
    </div>
  );
}

export default function Portfolio() {
  const half = Math.ceil(PORTFOLIO.length / 2);

  // 3D 회랑에 흐르는 화면들 (첫 번째 이미지 = 대표 이미지)
  const corridorItems = useMemo(
    () =>
      PORTFOLIO.map((p) => ({
        img: p.images[0],
        title: p.title,
      })),
    []
  );

  return (
    <section className="section portfolio-section" id="portfolio" style={{ paddingTop: 0 }}>
      <PortfolioCorridor items={corridorItems} />

      <div className="wrap wide" style={{ marginTop: "4.5rem" }}>
        <div className="section-head">
          <p className="label">Selected Works</p>
          <h2>포트폴리오</h2>
          <p>웹·앱, 3D 쇼룸, 영상으로 완성한 실제 작업물입니다.</p>
        </div>
      </div>

      <Row items={PORTFOLIO.slice(0, half)} />
      <div style={{ height: 24 }} />
      <Row items={PORTFOLIO.slice(half)} reverse />
    </section>
  );
}
