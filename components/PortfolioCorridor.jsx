"use client";

import { useMemo } from "react";

// 작업물 화면들이 어두운 3D 회랑을 따라 양쪽에서 중앙 지평선으로 모여들며 흐른다.
// 회랑은 보여 주기 전용이다 — 카드를 눌러도 상세 화면으로 들어가지 않는다.
const PER_WALL = 8;

function Wall({ side, items }) {
  const list = useMemo(() => [...items, ...items], [items]);

  return (
    <div className={`corr-wall ${side}`}>
      <div className="corr-strip">
        {list.map((it, i) => (
          <div key={`${side}-${i}`} className="corr-card">
            <img src={it.img} alt="" loading="lazy" decoding="async" draggable={false} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Hall({ items }) {
  // 양쪽 벽이 서로 다른 작품을 보여 주도록 한 칸씩 어긋나게 시작한다.
  const left = useMemo(() => items.slice(0, PER_WALL), [items]);
  const right = useMemo(() => {
    const out = [];
    for (let i = 0; i < PER_WALL; i++) out.push(items[(i + 3) % items.length]);
    return out;
  }, [items]);

  return (
    <div className="corr-hall">
      <Wall side="left" items={left} />
      <Wall side="right" items={right} />
    </div>
  );
}

export default function PortfolioCorridor({ items }) {
  const screens = useMemo(
    () =>
      items.map((it) => ({
        img: it.img || (it.images && it.images[0]),
        title: it.title,
      })),
    [items]
  );

  if (!screens.length) return null;

  return (
    <div className="corr" id="portfolio-showcase">
      <div className="corr-copy">
        <p className="corr-label">Selected Works · 2026</p>
        <h2>
          우리가 만들어 온
          <br />
          브랜드 경험들.
        </h2>
        <p className="corr-sub">
          화려한 디자인을 넘어서, 브랜드의 진짜 ‘이야기’가 사람들에게 닿도록 만든 작업물입니다.
        </p>
      </div>

      <div className="corr-scene" aria-hidden="true">
        <div className="corr-stage">
          <Hall items={screens} />
        </div>

        <div className="corr-floor">
          <div className="corr-stage mirror">
            <Hall items={screens} />
          </div>
        </div>

        <div className="corr-axis" />
        <div className="corr-glow" />
        <div className="corr-vignette" />
      </div>

      <div className="corr-cta">
        <a className="btn" href="#film-portfolio">
          영상제작 포트폴리오
        </a>
        <a className="btn ghost dark" href="#showroom-3d">
          3D 가상쇼룸 둘러보기
        </a>
      </div>
    </div>
  );
}
