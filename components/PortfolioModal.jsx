"use client";

import { useEffect } from "react";
import { CATEGORY_LABEL, PORTFOLIO_SECTIONS } from "@/lib/portfolio-data";

const SECTION_BY_KEY = Object.fromEntries(PORTFOLIO_SECTIONS.map((s) => [s.key, s]));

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
          {section.title} 전체 <span className="pfm-count">{section.items.length}</span>개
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
            aria-label={`${it.title} 자세히 보기`}
          >
            <span className="pfm-card-thumb">
              <img src={it.img} alt="" loading="lazy" decoding="async" />
            </span>
            <span className="pfm-card-body">
              <strong>{it.title}</strong>
              <em>{it.tag}</em>
              <span className="pfm-card-go">
                {cat === "showroom" ? "쇼룸 보기" : "자세히 보기"} →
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
