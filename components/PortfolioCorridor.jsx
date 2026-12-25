"use client";

import { useMemo, useRef, useState } from "react";

// 작업물 화면들이 어두운 3D 회랑을 따라 양쪽에서 중앙 지평선으로 모여들며 흐른다.
// 두 벽 모두 전체 포트폴리오(웹사이트·3D 쇼룸)를 빠짐없이 흘려보내고,
// 카드를 누르면 해당 작품 상세가 열린다. (바닥 반사는 장식이라 클릭되지 않는다)
function Wall({ side, items, interactive, onOpen }) {
  const list = useMemo(() => [...items, ...items], [items]);

  return (
    <div className={`corr-wall ${side}`}>
      <div className="corr-strip">
        {list.map((it, i) => {
          const clone = i >= items.length;
          if (!interactive) {
            return (
              <div key={`${side}-${i}`} className="corr-card" aria-hidden="true">
                <img src={it.img} alt="" loading="lazy" decoding="async" draggable={false} />
              </div>
            );
          }
          return (
            <button
              type="button"
              key={`${side}-${i}`}
              className="corr-card"
              onClick={() => onOpen(it.item)}
              aria-label={`${it.title} 자세히 보기`}
              aria-hidden={clone || undefined}
              tabIndex={clone ? -1 : 0}
            >
              <img src={it.img} alt="" loading="lazy" decoding="async" draggable={false} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Hall({ items, interactive, onOpen }) {
  // 왼쪽 벽은 순서대로, 오른쪽 벽은 절반만큼 어긋나게 시작해 두 벽이 서로 다른 작품을 보여 준다.
  // 각 벽에는 전체 작품이 모두 들어간다.
  const left = items;
  const right = useMemo(() => {
    const shift = Math.ceil(items.length / 2);
    return items.map((_, i) => items[(i + shift) % items.length]);
  }, [items]);

  return (
    <div className="corr-hall">
      <Wall side="left" items={left} interactive={interactive} onOpen={onOpen} />
      <Wall side="right" items={right} interactive={interactive} onOpen={onOpen} />
    </div>
  );
}

export default function PortfolioCorridor({ items, onOpen }) {
  const [paused, setPaused] = useState(false);
  const resumeTimer = useRef(null);

  const screens = useMemo(
    () =>
      items.map((it) => ({
        img: it.img || (it.images && it.images[0]),
        title: it.title,
        item: it,
      })),
    [items]
  );

  if (!screens.length) return null;

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const pauseForTouch = () => {
    clearTimeout(resumeTimer.current);
    setPaused(true);
  };
  const resumeAfterTouch = () => {
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), 2200);
  };

  return (
    <div className="corr" id="portfolio-showcase">
      <div className="corr-copy">
        <p className="corr-label">Selected Works · 2026</p>
        <h2>포트폴리오</h2>
        <p className="corr-sub">
          화려한 디자인을 넘어서, 브랜드의 진짜 ‘이야기’가 사람들에게 닿도록 만든 작업물입니다.
        </p>
        <p className="corr-hint">흐르는 작업물을 누르면 자세히 볼 수 있습니다</p>
      </div>

      <div
        className={`corr-scene${paused ? " is-paused" : ""}`}
        style={{ "--corr-count": screens.length }}
        onTouchStart={pauseForTouch}
        onTouchEnd={resumeAfterTouch}
        onTouchCancel={resumeAfterTouch}
      >
        <div className="corr-stage">
          <Hall items={screens} interactive onOpen={onOpen} />
        </div>

        <div className="corr-floor">
          <div className="corr-stage mirror">
            <Hall items={screens} interactive={false} />
          </div>
        </div>

        <div className="corr-axis" />
        <div className="corr-glow" />
        <div className="corr-vignette" />
      </div>

      <div className="corr-cta">
        <a className="btn" href="#website-portfolio" onClick={(e) => scrollToSection(e, "website-portfolio")}>
          웹사이트 보기
        </a>
        <a className="btn ghost dark" href="#showroom-3d" onClick={(e) => scrollToSection(e, "showroom-3d")}>
          3D 가상쇼룸 둘러보기
        </a>
      </div>
    </div>
  );
}
