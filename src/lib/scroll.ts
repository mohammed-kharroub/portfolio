import type Lenis from 'lenis'

let lenis: Lenis | null = null
export const setLenis = (l: Lenis | null) => (lenis = l)

export function scrollToId(id: string) {
  if (id === 'top') {
    lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.getElementById(id)
  if (!el) return
  lenis ? lenis.scrollTo(el, { offset: -20, duration: 1.6 }) : el.scrollIntoView({ behavior: 'smooth' })
}
