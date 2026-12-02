import type { ReactNode } from 'react'

/** The Pixel MK symbol: 9 × 7 cells, M and K sharing the middle stem. */
const CELLS: [number, number][] = [
  ...[0, 1, 2, 3, 4, 5, 6].flatMap((r) => [[0, r], [4, r]] as [number, number][]),
  [1, 1], [2, 2], [3, 1], [5, 3], [6, 2], [7, 1], [8, 0], [6, 4], [7, 5], [8, 6],
]

export function Logo({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 9 7" width={size * (9 / 7)} height={size} className={className} shapeRendering="crispEdges" aria-hidden>
      {CELLS.map(([c, r]) => (
        <rect key={`${c}-${r}`} x={c} y={r} width="1" height="1" fill="currentColor" />
      ))}
    </svg>
  )
}

export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-24 md:px-8 md:py-32">
      <div className="mb-12 max-w-2xl md:mb-16">
        <h2 className="text-[32px] font-medium leading-[1.15] tracking-[-0.02em] md:text-[36px]">{title}</h2>
        {intro && <p className="mt-4 text-[17px] leading-7 text-fg-2">{intro}</p>}
      </div>
      {children}
    </section>
  )
}

/** Simple Icons brand mark tinted to a text role via CSS mask. */
export function TechIcon({ icon, size = 16, className = 'bg-fg-3' }: { icon: string; size?: number; className?: string }) {
  const url = `./icons/${icon}.svg`
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 ${className}`}
      style={{ width: size, height: size, WebkitMask: `url(${url}) center / contain no-repeat`, mask: `url(${url}) center / contain no-repeat` }}
    />
  )
}
