"use client";

import { useRef, useState } from "react";
import { KAKAO_CHANNEL_URL } from "@/lib/links";
import { INQUIRY_INTERESTS, shortId } from "@/lib/inquiry-ui";

// 문의 작성 — 서버(/api/inquiries)에 저장하고, 답변은 [문의·답변 현황]에서 확인한다.
export default function InquiryForm({ meta, onGoBoard }) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [interests, setInterests] = useState([]);
  const [detail, setDetail] = useState("");
  const [secret, setSecret] = useState(false);
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(null);

  const nameRef = useRef(null);
  const contactRef = useRef(null);
  const detailRef = useRef(null);
  const pwRef = useRef(null);

  const dbOff = Boolean(meta && meta.configured === false);
  const tableOff = Boolean(meta && meta.configured === true && meta.tableReady === false);

  const toggleInterest = (item) => {
    setInterests((prev) => (prev.includes(item) ? prev.filter((v) => v !== item) : [...prev, item]));
  };

  const reset = () => {
    setName("");
    setContact("");
    setInterests([]);
    setDetail("");
    setSecret(false);
    setPassword("");
    setErrors({});
    setDone(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!name.trim()) next.name = "이름 또는 업체명을 입력해 주세요.";
    if (!contact.trim()) next.contact = "연락처(전화 또는 이메일)를 입력해 주세요.";
    if (!detail.trim()) next.detail = "문의 내용을 입력해 주세요.";
    if (secret && password.trim().length < 4) next.password = "비밀글 비밀번호는 4자 이상 정해 주세요.";
    setErrors(next);
    if (Object.keys(next).length) {
      if (next.name) nameRef.current?.focus();
      else if (next.contact) contactRef.current?.focus();
      else if (next.detail) detailRef.current?.focus();
      else if (next.password) pwRef.current?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          contact,
          detail,
          interests,
          secret,
          password: secret ? password : "",
        }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (j.fields && Object.keys(j.fields).length) {
          setErrors({ ...j.fields, form: j.fields.password || undefined });
        } else {
          setErrors({ form: j.error || "문의를 접수하지 못했습니다. 잠시 후 다시 시도해 주세요." });
        }
        return;
      }
      setDone({ id: j.id, secret });
    } catch {
      setErrors({ form: "네트워크 오류로 접수하지 못했습니다. 잠시 후 다시 시도해 주세요." });
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="inq-card">
        <div className="inq-done" role="status" aria-live="polite">
          <div className="inq-check" aria-hidden="true">
            ✓
          </div>
          <h3>문의가 접수되었습니다</h3>
          <p className="inq-lead">
            접수번호 <strong>{shortId(done.id)}</strong> · 답변이 등록되면 <strong>문의·답변 현황</strong>에서 확인하실 수
            있습니다.
            {done.secret ? " 비밀글은 접수번호와 비밀번호로 열람합니다." : ""}
          </p>
          <div className="inq-actions">
            <button type="button" className="btn" onClick={onGoBoard}>
              문의·답변 현황 보기
            </button>
            <button type="button" className="btn ghost inq-kakao" onClick={reset}>
              새 문의 작성
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="inq-card">
      {dbOff && (
        <div className="inq-notice" role="status">
          <strong>웹 문의 저장소 연결 전입니다.</strong> 관리자 설정(DB)이 끝나면 이 화면에서 문의를 접수하고 답변을 받아
          볼 수 있습니다. 지금은{" "}
          <a href={KAKAO_CHANNEL_URL} target="_blank" rel="noopener noreferrer">
            카카오톡 상담
          </a>
          을 이용해 주세요.
        </div>
      )}
      {tableOff && (
        <div className="inq-notice" role="status">
          <strong>문의 테이블 준비 전입니다.</strong> Supabase에 <code>supabase/schema.sql</code>의 inquiries 테이블을
          만들어 주세요.
        </div>
      )}

      <form className="inq-form" onSubmit={handleSubmit} noValidate>
        <div className="inq-field inq-half">
          <label htmlFor="inq-name">
            이름 / 업체명 <span className="req">*</span>
          </label>
          <input
            id="inq-name"
            ref={nameRef}
            type="text"
            value={name}
            maxLength={60}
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

        <div className="inq-field inq-half">
          <label htmlFor="inq-contact">
            연락처 (전화 또는 이메일) <span className="req">*</span>
          </label>
          <input
            id="inq-contact"
            ref={contactRef}
            type="text"
            value={contact}
            maxLength={100}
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
            {INQUIRY_INTERESTS.map((item) => {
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
            문의 내용 <span className="req">*</span>
          </label>
          <textarea
            id="inq-detail"
            ref={detailRef}
            rows={4}
            value={detail}
            maxLength={2000}
            onChange={(e) => {
              setDetail(e.target.value);
              if (errors.detail) setErrors((p) => ({ ...p, detail: "" }));
            }}
            placeholder="원하시는 내용, 예산, 일정 등을 편하게 적어 주세요."
            aria-invalid={Boolean(errors.detail)}
          />
          {errors.detail && <p className="inq-error">{errors.detail}</p>}
        </div>

        <div className="inq-field inq-secret">
          <label className="inq-secret-toggle">
            <input
              type="checkbox"
              checked={secret}
              onChange={(e) => {
                setSecret(e.target.checked);
                if (!e.target.checked) setErrors((p) => ({ ...p, password: "" }));
              }}
            />
            <span>
              비밀글로 남기기 <em>작성자와 관리자만 볼 수 있습니다</em>
            </span>
          </label>
          {secret && (
            <div className="inq-secret-pw">
              <input
                ref={pwRef}
                type="password"
                value={password}
                maxLength={60}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((p) => ({ ...p, password: "" }));
                }}
                placeholder="조회용 비밀번호 (4자 이상)"
                autoComplete="new-password"
                aria-label="비밀글 조회용 비밀번호"
                aria-invalid={Boolean(errors.password)}
              />
              {errors.password && <p className="inq-error">{errors.password}</p>}
            </div>
          )}
        </div>

        {errors.form && (
          <p className="inq-error inq-form-error" role="alert">
            {errors.form}
          </p>
        )}

        <div className="inq-actions">
          <button type="submit" className="btn inq-submit" disabled={submitting || dbOff || tableOff}>
            {submitting ? "접수 중…" : "문의 보내기"}
          </button>
          <a className="btn ghost inq-kakao" href={KAKAO_CHANNEL_URL} target="_blank" rel="noopener noreferrer">
            카카오톡 상담
          </a>
        </div>
        <p className="inq-note">
          입력하신 연락처는 답변을 위해서만 사용됩니다. 문의 내용은 서버에 저장되며, 비밀글은 비밀번호를 아는 작성자와
          관리자만 열람할 수 있습니다.
        </p>
      </form>
    </div>
  );
}
