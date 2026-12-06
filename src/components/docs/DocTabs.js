'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

// Left column of a question document: one link per tab (topic). The open topic lists its sub-topics (the questions of
// the document) underneath, and the one you are reading is highlighted.
export default function DocTabs({ category, tabs, activeSlug, outline = [] }) {
  const items = outline; // sub-topics of the open topic
  const [current, setCurrent] = useState(null); // id of the sub-topic being read

  // Highlight the sub-topic that is at the top of the screen while scrolling
  useEffect(() => {
    if (!activeSlug || !items.length) {
      setCurrent(null);
      return undefined;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      let cur = null;
      for (const q of items) {
        const el = document.getElementById(q.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 140) cur = q.id;
        else break;
      }
      setCurrent((prev) => (prev === cur ? prev : cur));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [items, activeSlug]);

  // Keep the highlighted sub-topic visible inside the (scrollable) left column
  useEffect(() => {
    const el = document.querySelector('[data-sub-active="true"]');
    const box = el?.closest('aside');
    if (!el || !box) return;
    const a = box.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (r.top < a.top + 8) box.scrollTop -= a.top + 8 - r.top;
    else if (r.bottom > a.bottom - 8) box.scrollTop += r.bottom - a.bottom + 8;
  }, [current]);

  return (
    <nav aria-label="Topics" className="text-sm">
      <ul className="space-y-0.5">
        {tabs.map((t) => {
          const active = t.slug === activeSlug;
          return (
            <li key={t.slug}>
              <div className={`group flex items-center rounded-lg ${active ? 'bg-surface-2 font-medium' : 'hover:bg-surface-2/60'}`}>
                {/* No prefetch: one link per tab. */}
                <Link href={`/docs/${category}/${t.slug}`} prefetch={false} className="min-w-0 flex-1 truncate px-3 py-2">
                  {t.name}
                </Link>
              </div>

              {/* Sub-topics of the open topic */}
              {active && items.length > 0 && (
                <div className="mb-1.5 ml-4 mt-1 border-l border-line">
                  <p className="px-3 pb-1 pt-0.5 text-[11px] font-medium uppercase tracking-wide text-muted">
                    {items.length} topic{items.length === 1 ? '' : 's'}
                  </p>
                  <ul className="max-h-72 overflow-y-auto md:max-h-none">
                    {items.map((q) => {
                      const on = q.id === current;
                      return (
                        <li key={q.id}>
                          <a
                            href={`#${q.id}`}
                            data-sub-active={on ? 'true' : undefined}
                            aria-current={on ? 'location' : undefined}
                            title={q.title}
                            onClick={() => setCurrent(q.id)}
                            className={`-ml-px flex items-start gap-1.5 border-l-2 py-1 pl-3 pr-2 text-[13px] leading-snug transition-colors ${
                              on ? 'border-accent font-medium text-ink' : 'border-transparent text-muted hover:border-line hover:text-ink'
                            }`}
                          >
                            <span className="line-clamp-2 min-w-0 flex-1">{q.title}</span>
                            {q.pro && <span className="mt-px shrink-0 rounded bg-amber-400/90 px-1 text-[9px] font-extrabold uppercase leading-4 text-amber-950">Pro</span>}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}