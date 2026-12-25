"use client";

import { useCallback, useEffect, useState } from "react";
import { STATUS_LABEL, fmtDate, shortId } from "@/lib/inquiry-ui";

// 관리자 모드 — 관리자 비밀번호(환경변수 INQUIRY_ADMIN_PASSWORD)로 로그인한 뒤
// 문의 목록 확인 · 답변 작성/수정 · 상태 변경(답변 대기/답변 완료) · 삭제.
// 비밀번호는 서버에서만 대조하고, 로그인 성공 시 HttpOnly 세션 쿠키를 받는다.
export default function InquiryAdmin() {
  const [session, setSession] = useState({ loading: true, adminConfigured: null, authenticated: false });
  const [password, setPassword] = useState("");
  const [loginErr, setLoginErr] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [list, setList] = useState({ loading: false, items: [], error: null });
  const [drafts, setDrafts] = useState({}); // id -> { answer, status }
  const [busy, setBusy] = useState({}); // id -> "saving" | "deleting"
  const [msg, setMsg] = useState({}); // id -> { type, text }
  const [confirmDel, setConfirmDel] = useState(null);

  const loadList = useCallback(async () => {
    setList({ loading: true, items: [], error: null });
    try {
      const res = await fetch("/api/inquiries/admin", { cache: "no-store" });
      const j = await res.json().catch(() => ({}));
      if (res.status === 401) {
        setSession((s) => ({ ...s, authenticated: false }));
        return;
      }
      if (!res.ok) {
        setList({ loading: false, items: [], error: j.error || "문의 목록을 불러오지 못했습니다." });
        return;
      }
      const items = Array.isArray(j.items) ? j.items : [];
      setList({ loading: false, items, error: null });
      const next = {};
      for (const it of items) next[it.id] = { answer: it.answer || "", status: it.status === "answered" ? "answered" : "pending" };
      setDrafts(next);
    } catch {
      setList({ loading: false, items: [], error: "문의 목록을 불러오지 못했습니다." });
    }
  }, []);

  useEffect(() => {
    let alive = true;
    fetch("/api/inquiries/admin/session", { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => {
        if (!alive) return;
        const authenticated = Boolean(j.authenticated);
        setSession({ loading: false, adminConfigured: Boolean(j.adminConfigured), authenticated });
        if (authenticated) loadList();
      })
      .catch(() => {
        if (alive) setSession({ loading: false, adminConfigured: null, authenticated: false });
      });
    return () => {
      alive = false;
    };
  }, [loadList]);

  const login = async (e) => {
    e.preventDefault();
    setLoginErr("");
    if (!password) {
      setLoginErr("관리자 비밀번호를 입력해 주세요.");
      return;
    }
    setLoggingIn(true);
    try {
      const res = await fetch("/api/inquiries/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) {
        setLoginErr(j.error || "로그인하지 못했습니다.");
        return;
      }
      setPassword("");
      setSession((s) => ({ ...s, authenticated: true }));
      loadList();
    } catch {
      setLoginErr("네트워크 오류로 로그인하지 못했습니다.");
    } finally {
      setLoggingIn(false);
    }
  };

  const logout = async () => {
    try {
      await fetch("/api/inquiries/admin/session", { method: "DELETE" });
    } catch {
      /* 쿠키가 남아 있어도 서버가 다시 401 을 돌려준다 */
    }
    setSession((s) => ({ ...s, authenticated: false }));
    setList({ loading: false, items: [], error: null });
    setDrafts({});
  };

  const setDraft = (id, patch) => setDrafts((d) => ({ ...d, [id]: { ...d[id], ...patch } }));

  const save = async (id) => {
    const d = drafts[id] || { answer: "", status: "pending" };
    setBusy((b) => ({ ...b, [id]: "saving" }));
    setMsg((m) => ({ ...m, [id]: null }));
    try {
      const res = await fetch(`/api/inquiries/admin/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answer: d.answer, status: d.status }),
      });
      const j = await res.json().catch(() => ({}));
      if (res.status === 401) {
        setSession((s) => ({ ...s, authenticated: false }));
        return;
      }
      if (!res.ok || !j.item) {
        setMsg((m) => ({ ...m, [id]: { type: "err", text: j.error || "답변을 저장하지 못했습니다." } }));
        return;
      }
      setList((l) => ({ ...l, items: l.items.map((it) => (it.id === id ? { ...it, ...j.item } : it)) }));
      setDrafts((dr) => ({ ...dr, [id]: { answer: j.item.answer || "", status: j.item.status } }));
      setMsg((m) => ({ ...m, [id]: { type: "ok", text: j.item.status === "answered" ? "답변을 저장했습니다 (답변 완료)." : "저장했습니다 (답변 대기)." } }));
    } catch {
      setMsg((m) => ({ ...m, [id]: { type: "err", text: "네트워크 오류로 저장하지 못했습니다." } }));
    } finally {
      setBusy((b) => ({ ...b, [id]: null }));
    }
  };

  const remove = async (id) => {
    setBusy((b) => ({ ...b, [id]: "deleting" }));
    try {
      const res = await fetch(`/api/inquiries/admin/${id}`, { method: "DELETE" });
      const j = await res.json().catch(() => ({}));
      if (res.status === 401) {
        setSession((s) => ({ ...s, authenticated: false }));
        return;
      }
      if (!res.ok) {
        setMsg((m) => ({ ...m, [id]: { type: "err", text: j.error || "삭제하지 못했습니다." } }));
        setConfirmDel(null);
        return;
      }
      setList((l) => ({ ...l, items: l.items.filter((it) => it.id !== id) }));
      setConfirmDel(null);
    } catch {
      setMsg((m) => ({ ...m, [id]: { type: "err", text: "네트워크 오류로 삭제하지 못했습니다." } }));
    } finally {
      setBusy((b) => ({ ...b, [id]: null }));
    }
  };

  if (session.loading) {
    return (
      <div className="inq-card inq-admin">
        <p className="inq-empty">관리자 모드를 확인하는 중…</p>
      </div>
    );
  }

  if (!session.authenticated) {
    const notConfigured = session.adminConfigured === false;
    return (
      <div className="inq-card inq-admin">
        <div className="inq-panel-head">
          <div>
            <h3>관리자 모드</h3>
            <p>문의 목록 확인 · 답변 작성 · 상태 변경(답변 대기 / 답변 완료) · 삭제</p>
          </div>
        </div>

        {notConfigured ? (
          <div className="inq-notice" role="status">
            <strong>관리자 비밀번호가 아직 설정되지 않았습니다.</strong> 배포 환경(Vercel)의 환경변수{" "}
            <code>INQUIRY_ADMIN_PASSWORD</code> 에 관리자 비밀번호를 넣으면 관리자 로그인이 열립니다. 비밀번호는 공개
            저장소에 적지 않습니다.
          </div>
        ) : (
          <form className="inq-admin-login" onSubmit={login} noValidate>
            <label htmlFor="inq-admin-pw">관리자 비밀번호</label>
            <div className="inq-admin-login-row">
              <input
                id="inq-admin-pw"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (loginErr) setLoginErr("");
                }}
                placeholder="관리자 비밀번호"
                autoComplete="current-password"
                aria-invalid={Boolean(loginErr)}
              />
              <button type="submit" className="btn inq-submit" disabled={loggingIn}>
                {loggingIn ? "확인 중…" : "로그인"}
              </button>
            </div>
            {loginErr && (
              <p className="inq-error" role="alert">
                {loginErr}
              </p>
            )}
            <p className="inq-note">
              관리자 비밀번호는 서버에서 대조합니다. 로그인하면 8시간 동안 이 브라우저에서만 관리자 모드가 열립니다.
            </p>
          </form>
        )}
      </div>
    );
  }

  return (
    <div className="inq-card inq-admin">
      <div className="inq-panel-head">
        <div>
          <h3>
            관리자 모드 <span className="inq-admin-count">{list.items.length}건</span>
          </h3>
          <p>답변을 고치고 상태를 바꾼 뒤 [저장]을 누르면 바로 반영됩니다.</p>
        </div>
        <div className="inq-admin-tools">
          <button type="button" className="inq-mini-btn" onClick={loadList} disabled={list.loading}>
            {list.loading ? "불러오는 중…" : "새로고침"}
          </button>
          <button type="button" className="inq-mini-btn" onClick={logout}>
            로그아웃
          </button>
        </div>
      </div>

      {list.error && (
        <p className="inq-error inq-form-error" role="alert">
          {list.error}
        </p>
      )}
      {!list.loading && !list.error && list.items.length === 0 && (
        <p className="inq-empty">아직 등록된 문의가 없습니다.</p>
      )}

      {list.items.length > 0 && (
        <ul className="inq-list inq-admin-list">
          {list.items.map((it) => {
            const d = drafts[it.id] || { answer: it.answer || "", status: it.status === "answered" ? "answered" : "pending" };
            const m = msg[it.id];
            return (
              <li key={it.id} className={`inq-item inq-admin-item ${it.status}`}>
                <div className="inq-item-top">
                  <span className={`inq-badge ${it.status}`}>{STATUS_LABEL[it.status] || "답변 대기"}</span>
                  <strong className="inq-item-name">{it.name}</strong>
                  <span className="inq-item-contact">{it.contact}</span>
                  {it.secret && <span className="inq-item-tag secret">🔒 비밀글</span>}
                  {it.interests && <span className="inq-item-tag">{it.interests}</span>}
                  <span className="inq-item-meta">
                    No.{shortId(it.id)} · {fmtDate(it.created_at)}
                  </span>
                </div>

                <p className="inq-item-q">{it.detail}</p>

                <textarea
                  className="inq-admin-answer"
                  rows={2}
                  value={d.answer}
                  onChange={(e) => setDraft(it.id, { answer: e.target.value })}
                  placeholder="답변을 입력해 주세요. (저장하면 [문의·답변 현황]에 표시됩니다)"
                  aria-label={`문의 ${shortId(it.id)} 답변`}
                />

                <div className="inq-admin-row">
                  <select
                    className="inq-admin-status"
                    value={d.status}
                    onChange={(e) => setDraft(it.id, { status: e.target.value })}
                    aria-label={`문의 ${shortId(it.id)} 상태`}
                  >
                    <option value="pending">답변 대기</option>
                    <option value="answered">답변 완료</option>
                  </select>
                  <button type="button" className="btn inq-submit inq-admin-save" onClick={() => save(it.id)} disabled={busy[it.id] === "saving"}>
                    {busy[it.id] === "saving" ? "저장 중…" : "답변 저장"}
                  </button>
                  {confirmDel === it.id ? (
                    <>
                      <button type="button" className="inq-mini-btn danger" onClick={() => remove(it.id)} disabled={busy[it.id] === "deleting"}>
                        {busy[it.id] === "deleting" ? "삭제 중…" : "정말 삭제"}
                      </button>
                      <button type="button" className="inq-mini-btn" onClick={() => setConfirmDel(null)}>
                        취소
                      </button>
                    </>
                  ) : (
                    <button type="button" className="inq-mini-btn" onClick={() => setConfirmDel(it.id)}>
                      삭제
                    </button>
                  )}
                  {m && <span className={`inq-admin-msg ${m.type}`} role="status">{m.text}</span>}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
