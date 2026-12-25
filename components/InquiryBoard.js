"use client";

import { useCallback, useEffect, useState } from "react";
import { KAKAO_CHANNEL_URL } from "@/lib/links";
import { STATUS_LABEL, fmtDate, shortId } from "@/lib/inquiry-ui";

// 문의·답변 현황 — 공개 문의와 관리자 답변을 보여 주고, 비밀글은 비밀번호로 열람한다.
export default function InquiryBoard() {
  const [state, setState] = useState({ loading: true, items: [], configured: null, tableReady: null, error: null });
  const [unlocked, setUnlocked] = useState({}); // id -> 문의 상세(서버에서 비밀번호 확인 후 받은 것)
  const [pw, setPw] = useState({}); // id -> 입력한 비밀번호
  const [busy, setBusy] = useState({}); // id -> true
  const [unlockErr, setUnlockErr] = useState({}); // id -> 메시지

  const load = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const res = await fetch("/api/inquiries", { cache: "no-store" });
      const j = await res.json().catch(() => ({}));
      setState({
        loading: false,
        items: Array.isArray(j.items) ? j.items : [],
        configured: typeof j.configured === "boolean" ? j.configured : null,
        tableReady: typeof j.tableReady === "boolean" ? j.tableReady : null,
        error: res.ok ? null : j.error || "문의 목록을 불러오지 못했습니다.",
      });
    } catch {
      setState({ loading: false, items: [], configured: null, tableReady: null, error: "문의 목록을 불러오지 못했습니다." });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const unlock = async (id) => {
    setBusy((b) => ({ ...b, [id]: true }));
    setUnlockErr((e) => ({ ...e, [id]: "" }));
    try {
      const res = await fetch(`/api/inquiries/${id}/unlock`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pw[id] || "" }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || !j.item) {
        setUnlockErr((e) => ({ ...e, [id]: j.error || "비밀번호를 확인하지 못했습니다." }));
        return;
      }
      setUnlocked((u) => ({ ...u, [id]: j.item }));
    } catch {
      setUnlockErr((e) => ({ ...e, [id]: "네트워크 오류로 확인하지 못했습니다." }));
    } finally {
      setBusy((b) => ({ ...b, [id]: false }));
    }
  };

  const dbOff = state.configured === false;
  const tableOff = state.configured === true && state.tableReady === false;

  return (
    <div className="inq-card inq-board">
      <div className="inq-panel-head">
        <div>
          <h3>문의·답변 현황</h3>
          <p>공개 문의와 AAM 답변입니다. 비밀글은 비밀번호를 입력하면 열람할 수 있습니다.</p>
        </div>
        <button type="button" className="inq-mini-btn" onClick={load} disabled={state.loading}>
          {state.loading ? "불러오는 중…" : "새로고침"}
        </button>
      </div>

      {dbOff && (
        <div className="inq-notice" role="status">
          <strong>웹 문의 저장소 연결 전입니다.</strong> 관리자 설정(DB)이 끝나면 이곳에 문의와 답변이 표시됩니다. 급한
          상담은{" "}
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
      {state.error && !dbOff && (
        <p className="inq-error inq-form-error" role="alert">
          {state.error}
        </p>
      )}

      {!state.loading && !state.error && !dbOff && !tableOff && state.items.length === 0 && (
        <p className="inq-empty">
          아직 등록된 문의가 없습니다. <strong>문의 작성</strong>에서 첫 문의를 남겨 보세요.
        </p>
      )}

      {state.items.length > 0 && (
        <ul className="inq-list">
          {state.items.map((it) => {
            const opened = it.secret ? unlocked[it.id] : it;
            return (
              <li key={it.id} className={`inq-item ${it.status}`}>
                <div className="inq-item-top">
                  <span className={`inq-badge ${it.status}`}>{STATUS_LABEL[it.status] || "답변 대기"}</span>
                  <strong className="inq-item-name">{it.name}</strong>
                  {it.interests && <span className="inq-item-tag">{it.interests}</span>}
                  <span className="inq-item-meta">
                    No.{shortId(it.id)} · {fmtDate(it.created_at)}
                  </span>
                </div>

                {it.secret && !opened ? (
                  <div className="inq-locked">
                    <span className="inq-lock-mark" aria-hidden="true">
                      🔒
                    </span>
                    <span>비밀글입니다.</span>
                    <input
                      type="password"
                      value={pw[it.id] || ""}
                      onChange={(e) => setPw((p) => ({ ...p, [it.id]: e.target.value }))}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") unlock(it.id);
                      }}
                      placeholder="비밀번호"
                      aria-label={`문의 ${shortId(it.id)} 비밀번호`}
                    />
                    <button type="button" className="inq-mini-btn solid" onClick={() => unlock(it.id)} disabled={busy[it.id]}>
                      {busy[it.id] ? "확인 중…" : "열람"}
                    </button>
                    {unlockErr[it.id] && <p className="inq-error">{unlockErr[it.id]}</p>}
                  </div>
                ) : (
                  <>
                    <p className="inq-item-q">{opened.detail}</p>
                    {opened.answer ? (
                      <div className="inq-answer">
                        <span>AAM 답변</span>
                        <p>{opened.answer}</p>
                      </div>
                    ) : (
                      <p className="inq-wait">답변을 준비하고 있습니다. 답변이 등록되면 이곳에 표시됩니다.</p>
                    )}
                  </>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
