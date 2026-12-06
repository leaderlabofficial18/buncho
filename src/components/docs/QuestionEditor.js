'use client';

import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { saveQuestions } from '@/app/docs-actions';
import { newId } from '@/lib/docs/tree';
import ConfirmDialog from './ConfirmDialog';

// The admin editor of one topic: a plain list of questions. No answers are written here.
// Each question has its level, a Pro switch, how often it is asked (%) and the companies that asked it.

const field = 'rounded-lg border border-line bg-surface px-2.5 py-1.5 text-sm outline-none focus:border-accent';
const iconBtn = 'grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm text-muted hover:bg-surface-2 hover:text-ink disabled:opacity-30';

const blank = (title = '') => ({ id: newId(), kind: 'question', title, pro: false, company: '', asked: '', difficulty: '', hasAnswer: false, keepAnswer: true });

// "1. What is X?", "- What is X?" -> "What is X?"
const cleanLine = (line) => line.replace(/^\s*(?:\d+[.)]|[-*•])\s+/, '').trim();

export default function QuestionEditor({ slug, title, initialUnits }) {
  const router = useRouter();
  const [units, setUnits] = useState(initialUnits);
  const [base, setBase] = useState(() => JSON.stringify(initialUnits)); // what is saved right now
  const [savedIds, setSavedIds] = useState(() => new Set(initialUnits.map((u) => u.id)));
  const [draft, setDraft] = useState('');
  const [bulk, setBulk] = useState(false);
  const [bulkText, setBulkText] = useState('');
  const [message, setMessage] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [pending, start] = useTransition();
  const focusId = useRef(null);

  const dirty = useMemo(() => JSON.stringify(units) !== base, [units, base]);
  const count = units.filter((u) => u.kind === 'question').length;

  const patch = (id, change) => setUnits((list) => list.map((u) => (u.id === id ? { ...u, ...change } : u)));
  const move = (i, dir) =>
    setUnits((list) => {
      const j = i + dir;
      if (j < 0 || j >= list.length) return list;
      const next = [...list];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  const remove = (id) => setUnits((list) => list.filter((u) => u.id !== id));

  const add = (text) => {
    const t = cleanLine(text);
    if (!t) return;
    const q = blank(t);
    focusId.current = q.id;
    setUnits((list) => [...list, q]);
  };

  const addMany = () => {
    const lines = bulkText.split(/\r?\n/).map(cleanLine).filter(Boolean);
    if (!lines.length) return;
    setUnits((list) => [...list, ...lines.map((l) => blank(l))]);
    setBulkText('');
    setBulk(false);
    setMessage({ type: 'ok', text: `${lines.length} question${lines.length === 1 ? '' : 's'} added. Press Save to publish ${lines.length === 1 ? 'it' : 'them'}.` });
  };

  // Scroll to a question that was just added
  useEffect(() => {
    if (!focusId.current) return;
    const el = document.getElementById(focusId.current);
    focusId.current = null;
    el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [units]);

  const save = useCallback(() => {
    if (!dirty || pending) return;
    start(async () => {
      setMessage(null);
      const res = await saveQuestions(slug, units);
      if (!res.ok) return setMessage({ type: 'error', text: res.error });
      setUnits(res.units);
      setBase(JSON.stringify(res.units));
      setSavedIds(new Set(res.units.map((u) => u.id)));
      setMessage({ type: 'ok', text: `Saved. ${res.questions} question${res.questions === 1 ? '' : 's'} in this tab.` });
      router.refresh();
    });
  }, [dirty, pending, slug, units, router]);

  // Ctrl/Cmd + S saves, and leaving with unsaved changes asks first
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        save();
      }
    };
    const onLeave = (e) => {
      if (!dirty) return;
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('beforeunload', onLeave);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('beforeunload', onLeave);
    };
  }, [save, dirty]);

  let number = 0;

  return (
    <div className="min-w-0">
      <div className="sticky top-16 z-20 -mx-1 mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface/95 px-3 py-2 backdrop-blur">
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-sm font-medium text-muted">{title}</h1>
          <p className="text-xs text-muted">
            {count} question{count === 1 ? '' : 's'} · questions only, no answers
          </p>
        </div>
        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">Admin editing</span>
        <span role="status" className={`text-xs ${message?.type === 'error' ? 'text-hard' : 'text-muted'}`}>
          {pending ? 'Saving…' : message ? message.text : dirty ? 'Unsaved changes' : 'All changes saved'}
        </span>
        <button type="button" onClick={save} disabled={!dirty || pending} className="rounded-lg bg-accent px-4 py-1.5 text-sm font-semibold text-accent-ink disabled:opacity-40">
          {pending ? 'Saving…' : 'Save'}
        </button>
      </div>

      {units.length === 0 && (
        <div className="rounded-2xl border border-dashed border-line bg-surface p-8 text-center">
          <p className="font-medium">No questions in this tab yet.</p>
          <p className="mt-1 text-sm text-muted">Type a question below and press Enter.</p>
        </div>
      )}

      <ol className="space-y-3">
        {units.map((u, i) => {
          if (u.kind === 'section') {
            return (
              <li key={u.id} id={u.id} className="flex items-center gap-2 scroll-mt-28 rounded-xl bg-surface-2 px-3 py-2">
                <span className="min-w-0 flex-1 truncate text-xs font-semibold uppercase tracking-wide text-muted">Section · {u.title}</span>
                <button type="button" className={iconBtn} disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move section up">↑</button>
                <button type="button" className={iconBtn} disabled={i === units.length - 1} onClick={() => move(i, 1)} aria-label="Move section down">↓</button>
              </li>
            );
          }
          number += 1;
          const isNew = !savedIds.has(u.id);
          return (
            <li key={u.id} id={u.id} className="scroll-mt-28 rounded-xl border border-line bg-surface p-3">
              <div className="flex items-start gap-2">
                <span className="mt-1.5 w-7 shrink-0 text-right text-xs tabular-nums text-muted">{number}</span>
                <textarea
                  value={u.title}
                  onChange={(e) => patch(u.id, { title: e.target.value.replace(/\n/g, ' ') })}
                  rows={1}
                  maxLength={300}
                  placeholder="Write the question"
                  aria-label={`Question ${number}`}
                  className={`${field} min-h-[2.25rem] flex-1 resize-y`}
                />
                <button type="button" className={iconBtn} disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up">↑</button>
                <button type="button" className={iconBtn} disabled={i === units.length - 1} onClick={() => move(i, 1)} aria-label="Move down">↓</button>
                <button
                  type="button"
                  className={`${iconBtn} hover:!text-hard`}
                  aria-label="Delete question"
                  onClick={() => (isNew ? remove(u.id) : setToDelete(u))}
                >
                  🗑
                </button>
              </div>

              <div className="mt-2 grid grid-cols-2 gap-2 pl-9 sm:grid-cols-[7.5rem_5.5rem_6.5rem_minmax(0,1fr)]">
                <label className="text-xs text-muted">
                  Level
                  <select value={u.difficulty} onChange={(e) => patch(u.id, { difficulty: e.target.value })} className={`${field} mt-1 w-full`}>
                    <option value="">Not set</option>
                    <option value="EASY">Easy</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HARD">Hard</option>
                  </select>
                </label>
                <label className="text-xs text-muted">
                  Pro question
                  <span className={`${field} mt-1 flex h-[2.125rem] items-center gap-2`}>
                    <input type="checkbox" checked={u.pro} onChange={(e) => patch(u.id, { pro: e.target.checked })} className="h-4 w-4 accent-[var(--accent,currentColor)]" />
                    <span className="text-sm text-ink">{u.pro ? 'Pro' : 'Free'}</span>
                  </span>
                </label>
                <label className="text-xs text-muted">
                  Asked (%)
                  <input
                    type="number"
                    min={0}
                    max={100}
                    inputMode="numeric"
                    value={u.asked}
                    onChange={(e) => patch(u.id, { asked: e.target.value === '' ? '' : Math.min(100, Math.max(0, Math.round(Number(e.target.value)))) })}
                    placeholder="e.g. 35"
                    className={`${field} mt-1 w-full`}
                  />
                </label>
                <label className="col-span-2 text-xs text-muted sm:col-span-1">
                  Companies (comma separated)
                  <input
                    value={u.company}
                    onChange={(e) => patch(u.id, { company: e.target.value })}
                    placeholder="Google, Amazon"
                    className={`${field} mt-1 w-full`}
                  />
                </label>
              </div>

              {u.hasAnswer && (
                <p className="mt-2 pl-9 text-xs text-muted">
                  {u.keepAnswer ? 'An answer written earlier is still saved for this question.' : 'The saved answer will be removed when you press Save.'}{' '}
                  <button type="button" onClick={() => patch(u.id, { keepAnswer: !u.keepAnswer })} className="font-medium text-accent hover:underline">
                    {u.keepAnswer ? 'Remove it' : 'Undo'}
                  </button>
                </p>
              )}
            </li>
          );
        })}
      </ol>

      {/* Add questions */}
      <div className="mt-4 rounded-xl border border-dashed border-line bg-surface p-3">
        {bulk ? (
          <>
            <label className="text-xs text-muted" htmlFor="bulk-questions">One question per line</label>
            <textarea
              id="bulk-questions"
              value={bulkText}
              onChange={(e) => setBulkText(e.target.value)}
              rows={8}
              autoFocus
              placeholder={'What is a process?\nWhat is a thread?\nWhat is a deadlock?'}
              className={`${field} mt-1 w-full`}
            />
            <div className="mt-2 flex gap-2">
              <button type="button" onClick={addMany} disabled={!bulkText.trim()} className="rounded-lg bg-accent px-4 py-1.5 text-sm font-semibold text-accent-ink disabled:opacity-40">Add these questions</button>
              <button type="button" onClick={() => setBulk(false)} className="rounded-lg px-3 py-1.5 text-sm text-muted hover:bg-surface-2">Cancel</button>
            </div>
          </>
        ) : (
          <form
            className="flex flex-wrap gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              add(draft);
              setDraft('');
            }}
          >
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={300}
              placeholder="Add a question and press Enter"
              aria-label="New question"
              className={`${field} min-w-0 flex-1`}
            />
            <button type="submit" disabled={!draft.trim()} className="rounded-lg bg-accent px-4 py-1.5 text-sm font-semibold text-accent-ink disabled:opacity-40">Add</button>
            <button type="button" onClick={() => setBulk(true)} className="rounded-lg border border-line px-3 py-1.5 text-sm text-muted hover:bg-surface-2 hover:text-ink">Add many…</button>
          </form>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(toDelete)}
        busy={false}
        title={toDelete ? 'Delete this question?' : ''}
        message={toDelete ? `“${toDelete.title}” is removed when you press Save, together with users' progress on it. This cannot be undone.` : ''}
        confirmLabel="Delete question"
        onCancel={() => setToDelete(null)}
        onConfirm={() => {
          remove(toDelete.id);
          setToDelete(null);
        }}
      />
    </div>
  );
}