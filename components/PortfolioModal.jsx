"use client";

import { useEffect } from "react";
import { CATEGORY_LABEL, PORTFOLIO_SECTIONS } from "@/lib/portfolio-data";

const SECTION_BY_KEY = Object.fromEntries(PORTFOLIO_SECTIONS.map((s) => [s.key, s]));

function FilmWork({ item, onBack }) {
  const embedSrc = item.youtubeId
    ? `https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=1&rel=0&playsinline=1`
    : item.driveId
      ? `https://drive.google.com/file/d/${item.driveId}/preview`
      : null;
  const watchUrl = item.youtubeId
    ? `https://www.youtube.com/watch?v=${item.youtubeId}`
    : item.driveUrl || null;
  const watchLabel = item.youtubeId ? "유튜브에서 바로 보기 ↗" : "구글 드라이브에서 바로 보기 ↗";

  return (
    <>
      {embedSrc && (
        <div className="pfm-player">
          <iframe
            key={embedSrc}
            src={embedSrc}
            title={item.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      )}
      <p className="pfm-label">영상 · {item.tag}</p>
      <h3>{item.title}</h3>
      <p className="pfm-meta">{item.meta}</p>
      {item.desc && <p className="pfm-desc">{item.desc}</p>}
      {item.youCanBuild && <p className="pfm-build">{item.youCanBuild}</p>}
      <div className="pfm-actions">
        {watchUrl && (
          <a
            className="btn small"
            href={watchUrl}
            target="_blank"
            rel="noreferrer"
          >
            {watchLabel}
          </a>
        )}
        {onBack && (
          <button type="button" className="btn small ghost" onClick={onBack}>
            ← 영상 전체 목록
          </button>
        )}
      </div>
    </>
  );
}

function WebWork({ item, onBack }) {
  return (
    <>
      <div className="pfm-shots">
        {item.images.map((src) => (
          <img key={src} src={src} alt={`${item.title} 화면`} loading="lazy" />
        ))}
      </div>
      <span className="pfm-badge">{item.tag}</span>
      <h3>{item.title}</h3>

      <div className="pfm-info">
        <div>
          <p className="pfm-label">누가 쓰고 있나요</p>
          <p>{item.who}</p>
        </div>
        <div>
          <p className="pfm-label">어떤 기능이 들어갔나요</p>
          <ul>
            {item.features.filter(Boolean).map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>
      </div>

      {item.youCanBuild && <p className="pfm-build">{item.youCanBuild}</p>}

      <div className="pfm-actions">
        {item.liveUrl && (
          <a className="btn small" href={item.liveUrl} target="_blank" rel="noreferrer">
            사이트 열기 ↗
          </a>
        )}
        {onBack && (
          <button type="button" className="btn small ghost" onClick={onBack}>
            ← 웹사이트 전체 목록
          </button>
        )}
      </div>
    </>
  );
}

function ShowroomWork({ item, onBack }) {
  return (
    <>
      <img className="pfm-hero" src={item.img} alt={`${item.title} 3D 쇼룸 화면`} loading="lazy" />
      <span className="pfm-badge">{item.tag}</span>
      <h3>{item.title}</h3>
      {item.en && <p className="pfm-meta">{item.en}</p>}
      <p className="pfm-desc">{item.desc}</p>
      <div className="pfm-actions">
        {item.liveUrl && (
          <a className="btn small" href={item.liveUrl} target="_blank" rel="noreferrer">
            쇼룸 열기 ↗
          </a>
        )}
        {onBack && (
          <button type="button" className="btn small ghost" onClick={onBack}>
            ← 3D 쇼룸 전체 목록
          </button>
        )}
      </div>
    </>
  );
}

function WorkContent({ item, onBack }) {
  if (item.cat === "film") return <FilmWork item={item} onBack={onBack} />;
  if (item.cat === "showroom") return <ShowroomWork item={item} onBack={onBack} />;
  return <WebWork item={item} onBack={onBack} />;
}

function ListContent({ cat, onOpenWork }) {
  const section = SECTION_BY_KEY[cat];
  if (!section) return null;

  return (
    <>
      <header className="pfm-head">
        <p className="pfm-label">{section.label}</p>
        <h3>
          {section.title} 전체 <span className="pfm-count">{section.items.length}</span>
          {cat === "film" ? "편" : "개"}
        </h3>
        <p className="pfm-desc">{section.desc}</p>
      </header>

      <div className={`pfm-grid ${cat}`}>
        {section.items.map((it) => (
          <button
            type="button"
            key={it.key}
            className="pfm-card"
            onClick={() => onOpenWork(it, cat)}
            aria-label={`${it.title} ${cat === "film" ? "재생" : "자세히 보기"}`}
          >
            <span className="pfm-card-thumb">
              <img src={it.img} alt="" loading="lazy" decoding="async" />
              {cat === "film" && (
                <span className="pfm-card-play" aria-hidden="true">
                  ▶
                </span>
              )}
            </span>
            <span className="pfm-card-body">
              <strong>{it.title}</strong>
              <em>{cat === "film" ? it.meta : it.tag}</em>
              <span className="pfm-card-go">
                {cat === "film" ? "영상 재생" : cat === "showroom" ? "쇼룸 보기" : "자세히 보기"} →
              </span>
            </span>
          </button>
        ))}
      </div>

      {section.note && <p className="pfm-note">{section.note}</p>}

      {section.moreHref && (
        <div className="pfm-more-row">
          <a className="btn small ghost" href={section.moreHref} target="_blank" rel="noreferrer">
            {section.moreText}
          </a>
        </div>
      )}
    </>
  );
}

export default function PortfolioModal({ modal, onClose, onOpenList, onOpenWork }) {
  const open = Boolean(modal);

  useEffect(() => {
    if (!open) return undefined;

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!modal) return null;

  const isList = modal.kind === "list";
  const label = isList
    ? `${SECTION_BY_KEY[modal.cat]?.title || ""} 전체 보기`
    : `${CATEGORY_LABEL[modal.item.cat] || ""} · ${modal.item.title}`;

  return (
    <div
      className="pfm-bg"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={label}
    >
      <div className="pfm" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="pfm-close" onClick={onClose} aria-label="닫기">
          ×
        </button>
        {isList ? (
          <ListContent cat={modal.cat} onOpenWork={onOpenWork} />
        ) : (
          <WorkContent
            item={modal.item}
            onBack={modal.backTo ? () => onOpenList(modal.backTo) : null}
          />
        )}
      </div>
    </div>
  );
}
