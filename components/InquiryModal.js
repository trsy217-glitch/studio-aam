"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import useModalHistory from "@/lib/useModalHistory";

// 카카오톡 채널 「주식회사 얼어바웃마케팅」 1:1 채팅 (https 200 확인)
export const KAKAO_CHANNEL_URL = "https://pf.kakao.com/_axaUrX/chat";

const INTERESTS = ["웹·앱", "3D 쇼룸", "영상", "AI 직원", "대만 마케팅", "기타"];

function buildMessage({ name, contact, interests, detail }) {
  const lines = [
    "[제작 문의상담]",
    `· 이름/업체명: ${name.trim()}`,
    `· 연락처: ${contact.trim()}`,
  ];
  if (interests.length) lines.push(`· 관심 분야: ${interests.join(", ")}`);
  if (detail.trim()) lines.push(`· 문의 내용: ${detail.trim()}`);
  return lines.join("\n");
}

// 클립보드 복사: 최신 API 우선, 막히면 textarea + execCommand 로 대체
async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // 아래 대체 경로로
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.left = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export default function InquiryModal({ className = "btn", children = "제작 문의상담" }) {
  const [open, setOpen] = useState(false);
  const closeModal = useModalHistory(open, setOpen);

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [interests, setInterests] = useState([]);
  const [detail, setDetail] = useState("");
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [message, setMessage] = useState("");
  const [copyState, setCopyState] = useState(""); // "" | "copied" | "failed"

  const nameRef = useRef(null);
  const contactRef = useRef(null);
  const dialogRef = useRef(null);

  const openModal = () => {
    setSent(false);
    setCopyState("");
    setErrors({});
    setOpen(true);
  };

  // Esc 로 닫기 + 모달 열려 있는 동안 배경 스크롤 잠금
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, closeModal]);

  // 열리면 첫 입력칸으로 포커스
  useEffect(() => {
    if (open && !sent && nameRef.current) nameRef.current.focus();
  }, [open, sent]);

  const toggleInterest = (item) => {
    setInterests((prev) => (prev.includes(item) ? prev.filter((v) => v !== item) : [...prev, item]));
  };

  const validate = () => {
    const next = {};
    if (!name.trim()) next.name = "이름 또는 업체명을 입력해 주세요.";
    if (!contact.trim()) next.contact = "연락처(전화 또는 이메일)를 입력해 주세요.";
    setErrors(next);
    if (next.name) {
      nameRef.current?.focus();
    } else if (next.contact) {
      contactRef.current?.focus();
    }
    return Object.keys(next).length === 0;
  };

  // 보내기: <a href=카카오채팅 target=_blank> 기본 동작으로 새 탭을 열고(팝업 차단 회피)
  // 동시에 작성 내용을 클립보드에 복사한다.
  const handleSend = (e) => {
    if (!validate()) {
      e.preventDefault();
      return;
    }
    const text = buildMessage({ name, contact, interests, detail });
    setMessage(text);
    setSent(true);
    setCopyState("");
    copyToClipboard(text).then((ok) => setCopyState(ok ? "copied" : "failed"));
  };

  const handleCopyAgain = useCallback(() => {
    copyToClipboard(message).then((ok) => setCopyState(ok ? "copied" : "failed"));
  }, [message]);

  const copyFailed = copyState === "failed";

  return (
    <>
      <button type="button" className={className} onClick={openModal}>
        {children}
      </button>

      {open && (
        <div
          className="modal-bg"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="inq-title"
        >
          <div className="modal inq-modal" onClick={(e) => e.stopPropagation()} ref={dialogRef}>
            <button type="button" className="close" onClick={closeModal} aria-label="닫기">
              ×
            </button>

            {!sent ? (
              <>
                <span className="tag-badge">AAM STUDIO · 제작 문의상담</span>
                <h3 id="inq-title">제작 문의상담</h3>
                <p className="inq-lead">
                  아래 내용을 적고 <strong>보내기</strong>를 누르면, 작성 내용이 복사되며 카카오톡
                  채널 채팅창이 새 창으로 열립니다. 열린 채팅창에 붙여넣기 후 전송해 주세요.
                </p>

                <div className="inq-field">
                  <label htmlFor="inq-name">
                    이름 / 업체명 <span className="req">*</span>
                  </label>
                  <input
                    id="inq-name"
                    ref={nameRef}
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: "" }));
                    }}
                    placeholder="예) 홍길동 / 오륜미네랄"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <p className="inq-error">{errors.name}</p>}
                </div>

                <div className="inq-field">
                  <label htmlFor="inq-contact">
                    연락처 (전화 또는 이메일) <span className="req">*</span>
                  </label>
                  <input
                    id="inq-contact"
                    ref={contactRef}
                    type="text"
                    value={contact}
                    onChange={(e) => {
                      setContact(e.target.value);
                      if (errors.contact) setErrors((p) => ({ ...p, contact: "" }));
                    }}
                    placeholder="예) 010-1234-5678 또는 name@email.com"
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.contact)}
                  />
                  {errors.contact && <p className="inq-error">{errors.contact}</p>}
                </div>

                <div className="inq-field">
                  <span className="inq-label" id="inq-interest-label">
                    관심 분야 <span className="opt">복수 선택 가능</span>
                  </span>
                  <div className="inq-chips" role="group" aria-labelledby="inq-interest-label">
                    {INTERESTS.map((item) => {
                      const on = interests.includes(item);
                      return (
                        <button
                          type="button"
                          key={item}
                          className={`inq-chip${on ? " on" : ""}`}
                          aria-pressed={on}
                          onClick={() => toggleInterest(item)}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="inq-field">
                  <label htmlFor="inq-detail">
                    문의 내용 <span className="opt">선택</span>
                  </label>
                  <textarea
                    id="inq-detail"
                    rows={4}
                    value={detail}
                    onChange={(e) => setDetail(e.target.value)}
                    placeholder="원하시는 내용, 예산, 일정 등을 편하게 적어 주세요."
                  />
                </div>

                <div className="inq-actions">
                  <a
                    className="btn inq-submit"
                    href={KAKAO_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleSend}
                  >
                    보내기
                  </a>
                  <button type="button" className="btn ghost inq-cancel" onClick={closeModal}>
                    닫기
                  </button>
                </div>
                <p className="inq-note">
                  입력한 내용은 서버에 저장되지 않습니다. 보내기 후 열리는 카카오톡 채널 채팅창에
                  붙여넣어 전송해 주세요.
                </p>
              </>
            ) : (
              <div className="inq-done" role="status" aria-live="polite">
                <div className="inq-check" aria-hidden="true">
                  ✓
                </div>
                <h3 id="inq-title">
                  {copyFailed ? "문의 내용을 직접 복사해 주세요" : "문의 내용이 복사되었습니다"}
                </h3>
                <p className="inq-lead">
                  {copyFailed
                    ? "브라우저에서 자동 복사가 막혔습니다. 아래 내용을 길게 눌러 전체 선택한 뒤 복사해서, 카카오 채널 채팅창에 붙여넣어 주세요."
                    : "열리는 카카오 채널 채팅창에 붙여넣기 후 전송해 주세요."}
                </p>

                {copyFailed ? (
                  <textarea
                    className="inq-fallback"
                    readOnly
                    rows={7}
                    value={message}
                    onFocus={(e) => e.target.select()}
                    aria-label="복사할 문의 내용"
                  />
                ) : (
                  <pre className="inq-preview">{message}</pre>
                )}

                <div className="inq-actions">
                  <button type="button" className="btn" onClick={handleCopyAgain}>
                    문의 내용 다시 복사
                  </button>
                  <a
                    className="btn ghost inq-kakao"
                    href={KAKAO_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    카카오 채널 열기
                  </a>
                </div>

                <button
                  type="button"
                  className="inq-back"
                  onClick={() => {
                    setSent(false);
                    setCopyState("");
                  }}
                >
                  ← 내용 수정하기
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
