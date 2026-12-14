/**
 * Marquee two — "Come hungry" ticker (cream strip under the reviews)
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 * Infinite left-to-right loop (reverse of the first marquee) (Web Animations API), pauses on hover.
 */
import { useState, useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
const FONT_URL = 'https://use.typekit.net/ron0bxd.css'
const FONT_URL_TEXT = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700&family=Poppins:wght@400;600;700&display=swap'
const FLAME_ICON = '/media/icons/icon-flame.svg'
const ITEMS = ['Prêt à manger', 'Partout et à tout moment', '100 % autonome', 'Salades', 'Pokebowls', 'Sushis', 'Plats chauds', 'Encas salés', 'Encas sucrés', 'Plats familiaux', 'Boissons']

export default function MarqueeTwo() {
  return <Responsive desktop={<Desktop />} mobile={<Mobile />} />
}

function Row({ size }: { size: 'lg' | 'sm' }) {
  return (
    <>
      {ITEMS.map((t) => (
        <span key={t} className="flex items-center" style={{ gap: size === 'lg' ? 18 : 14 }}>
          <span
            className={`whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] uppercase leading-[1.2] text-[#21492C] transition-colors duration-300 hover:text-[#5E7D4F] ${size === 'lg' ? 'text-[22px] tracking-[0.22px]' : 'text-[18px] tracking-[0.18px]'}`}
          >
            {t}
          </span>
          <img src={FLAME_ICON} alt="" className={size === 'lg' ? 'size-[21.6px]' : 'size-[18px]'} />
        </span>
      ))}
    </>
  )
}

function Desktop() {
  return (
    <Artboard height={58} className="bg-[#F6F1E6]">
      <div style={at(-60, 16)}>
        <Marquee copies={4} duration={34} gap={18} reverse>
          <Row size="lg" />
        </Marquee>
      </div>
    </Artboard>
  )
}

function Mobile() {
  return (
    <section className="overflow-hidden bg-[#F6F1E6] py-[13px]">
      <Marquee copies={4} duration={26} gap={14} reverse>
        <Row size="sm" />
      </Marquee>
    </section>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   Section-local helpers — kept in this file so the section is 100% self-contained
   ────────────────────────────────────────────────────────────────────────── */

const W = 1440

function useViewportWidth() {
  const read = () => (typeof document === 'undefined' ? W : document.documentElement.clientWidth)
  const [w, setW] = useState(W)
  useEffect(() => {
    const on = () => setW(read())
    on()
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return w
}

function useDesignScale() {
  return useViewportWidth() / W
}

function useIsDesktop() {
  return useViewportWidth() >= 768
}

function at(left: number, top: number, width?: number, height?: number): CSSProperties {
  return { position: 'absolute', left, top, width, height }
}

function Artboard({ height, id, className = '', children }: { height: number; id?: string; className?: string; children: ReactNode }) {
  const s = useDesignScale()
  return (
    <section id={id} className={`relative w-full overflow-hidden ${className}`} style={{ height: height * s }}>
      <div className="absolute left-0 top-0" style={{ width: W, height, transform: `scale(${s})`, transformOrigin: 'top left' }}>
        {children}
      </div>
    </section>
  )
}

function useGoogleFonts() {
  useEffect(() => {
    for (const href of [FONT_URL, FONT_URL_TEXT]) {
      if (document.querySelector(`link[href="${href}"]`)) continue
      const l = document.createElement('link')
      l.rel = 'stylesheet'
      l.href = href
      document.head.appendChild(l)
    }
  }, [])
}

function Responsive({ desktop, mobile }: { desktop: ReactNode; mobile: ReactNode }) {
  useGoogleFonts()
  const isDesktop = useIsDesktop()
  return <div className="font-['Poppins',sans-serif] text-[#333333] antialiased">{isDesktop ? desktop : mobile}</div>
}

function useReducedMotion() {
  const [r, setR] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setR(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return r
}

/** Infinite marquee (Web Animations API). Children are repeated `copies` times; pauses on hover. */
function Marquee({ children, copies = 4, duration = 40, reverse = false, gap = 18 }: { children: ReactNode; copies?: number; duration?: number; reverse?: boolean; gap?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const el = ref.current
    if (!el || reduced) return
    const to = `translateX(${-100 / copies}%)`
    const a = el.animate([{ transform: reverse ? to : 'translateX(0)' }, { transform: reverse ? 'translateX(0)' : to }], { duration: duration * 1000, iterations: Infinity, easing: 'linear' })
    const pause = () => a.pause()
    const play = () => a.play()
    el.addEventListener('mouseenter', pause)
    el.addEventListener('mouseleave', play)
    return () => {
      a.cancel()
      el.removeEventListener('mouseenter', pause)
      el.removeEventListener('mouseleave', play)
    }
  }, [copies, duration, reverse, reduced])
  return (
    <div ref={ref} className="flex w-max will-change-transform">
      {Array.from({ length: copies }, (_, i) => (
        <div key={i} className="flex shrink-0 items-center" style={{ gap, paddingRight: gap }} aria-hidden={i > 0}>
          {children}
        </div>
      ))}
    </div>
  )
}
