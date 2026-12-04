import Link from 'next/link';
import { ChevronLeft } from '@/components/icons';

// Shared UI building blocks (server and client safe: no hooks).

export const card = 'rounded-2xl border border-line bg-surface';
export const ctaBtn =
  'inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:opacity-95 disabled:cursor-wait disabled:opacity-50 disabled:hover:translate-y-0';

export function BackLink({ href, children }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-1 rounded-full py-1 pr-3 text-sm font-medium text-muted transition-colors hover:text-ink">
      <ChevronLeft width={16} height={16} className="transition-transform group-hover:-translate-x-0.5" /> {children}
    </Link>
  );
}

export function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-surface/70 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent backdrop-blur">
      <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {children}
    </span>
  );
}

export function Gradient({ children }) {
  return (
    <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(90deg, var(--accent), var(--easy))' }}>
      {children}
    </span>
  );
}

// Gradient banner with a dot grid and soft glows, used at the top of pages
export function Hero({ children, className = '', ...rest }) {
  return (
    <section
      {...rest}
      className={`relative overflow-hidden rounded-3xl border border-line ${className}`}
      style={{ background: 'linear-gradient(135deg, var(--accent-soft) 0%, var(--surface) 62%)' }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom_left,black,transparent_70%)]"
        style={{ backgroundImage: 'radial-gradient(var(--line) 1px, transparent 1px)', backgroundSize: '18px 18px' }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 right-1/3 h-56 w-56 rounded-full bg-easy/15 blur-3xl" />
      <div className="relative">{children}</div>
    </section>
  );
}