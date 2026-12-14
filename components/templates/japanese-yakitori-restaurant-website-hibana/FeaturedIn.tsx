/**
 * Featured in — press strip
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useState, useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
const FONT_URL = 'https://use.typekit.net/ron0bxd.css'
const FONT_URL_TEXT = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700&family=Poppins:wght@400;600;700&display=swap'

type Pub = { name: string; style: 'xl' | 'md' | 'body' }
const PUBLICATIONS: Pub[] = [
  { name: 'Bordeaux', style: 'xl' },
  { name: 'Toulouse', style: 'body' },
  { name: 'Paris', style: 'md' },
  { name: 'Lille', style: 'xl' },
  { name: 'Pau', style: 'body' },
  { name: 'Anglet', style: 'md' },
]
const PUB_CLASS = {
  xl: "font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[40px] uppercase leading-[1.1]",
  md: "font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[26px] uppercase leading-[1.15] tracking-[0.13px]",
  body: "font-['Poppins',sans-serif] text-[19px] leading-[1.5]",
}
const PUB_CLASS_MOBILE = {
  xl: "font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[28px] uppercase leading-[1.1]",
  md: "font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[19px] uppercase leading-[1.15] tracking-[0.1px]",
  body: "font-['Poppins',sans-serif] text-[16px] leading-[1.5]",
}

export default function FeaturedIn() {
  return (
    <div id="press">
      <Responsive desktop={<Desktop />} mobile={<Mobile />} />
    </div>
  )
}

function PubName({ p, mobile = false }: { p: Pub; mobile?: boolean }) {
  return (
    <span
      className={`inline-block cursor-default whitespace-nowrap text-[#5E7D4F] transition-[transform,color] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-[4px] hover:-rotate-2 hover:text-[#21492C] ${(mobile ? PUB_CLASS_MOBILE : PUB_CLASS)[p.style]}`}
    >
      {p.name}
    </span>
  )
}

function Desktop() {
  return (
    <Artboard height={226} className="bg-white">
      <div className="flex justify-center" style={at(0, 56, W)}>
        <SplitHeading lines={['Les villes']} as="p" className="whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[26px] uppercase leading-[1.15] tracking-[0.13px] text-[#5E7D4F]" />
      </div>
      <div className="flex items-center justify-between" style={at(80, 118, 1280, 44)}>
        {PUBLICATIONS.map((p, i) => (
          <Reveal key={p.name} delay={150 + i * 90} y={32}>
            <PubName p={p} />
          </Reveal>
        ))}
      </div>
    </Artboard>
  )
}

function Mobile() {
  return (
    <section className="bg-white px-[20px] pb-[48px] pt-[44px] text-center">
      <SplitHeading lines={['Les villes']} as="p" className="font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[22px] uppercase leading-[1.15] tracking-[0.13px] text-[#5E7D4F]" />
      <div className="mt-[24px] flex flex-wrap items-center justify-center gap-x-[28px] gap-y-[14px]">
        {PUBLICATIONS.map((p, i) => (
          <Reveal key={p.name} delay={100 + i * 80} y={24}>
            <PubName p={p} mobile />
          </Reveal>
        ))}
      </div>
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

function useInView<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, inView] as const
}

const EASE = 'cubic-bezier(0.16,1,0.3,1)'

/** Fades + rises in when scrolled into view, and resets when it leaves so it replays every time. */
function Reveal({ children, delay = 0, y = 64, className = '', style }: { children: ReactNode; delay?: number; y?: number; className?: string; style?: CSSProperties }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.15)
  const reduced = useReducedMotion()
  const show = inView || reduced
  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: show ? 1 : 0,
        transform: show ? 'none' : `translateY(${y}px) scale(0.96)`,
        filter: show ? 'none' : 'blur(12px)',
        transition: reduced ? 'none' : `opacity 1100ms ${EASE} ${show ? delay : 0}ms, transform 1100ms ${EASE} ${show ? delay : 0}ms, filter 1100ms ${EASE} ${show ? delay : 0}ms`,
      }}
    >
      {children}
    </div>
  )
}

/**
 * Heading motion modelled on fc-tree.webflow.io: the heading is split into words, each word
 * rises from 0.88em below while fading in (≈900ms, strong ease-out), staggered ~90ms per word.
 * Replays every time the heading re-enters the viewport.
 */
function SplitHeading({ lines, className = '', style, delay = 0, stagger = 90, as: Tag = 'h2' }: { lines: string[]; className?: string; style?: CSSProperties; delay?: number; stagger?: number; as?: 'h1' | 'h2' | 'h3' | 'p' | 'div' }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.2)
  const reduced = useReducedMotion()
  const show = inView || reduced
  let n = 0
  return (
    <div ref={ref}>
      <Tag className={className} style={style}>
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line.split(' ').map((word, wi) => {
              const d = delay + n++ * stagger
              return (
                <span key={wi}>
                  {wi > 0 && ' '}
                  <span
                    className="inline-block will-change-transform"
                    style={{
                      opacity: show ? 1 : 0,
                      transform: show ? 'none' : 'translateY(0.88em)',
                      transition: reduced ? 'none' : `opacity 900ms cubic-bezier(0.22,1,0.36,1) ${show ? d : 0}ms, transform 900ms cubic-bezier(0.22,1,0.36,1) ${show ? d : 0}ms`,
                    }}
                  >
                    {word}
                  </span>
                </span>
              )
            })}
          </span>
        ))}
      </Tag>
    </div>
  )
}
