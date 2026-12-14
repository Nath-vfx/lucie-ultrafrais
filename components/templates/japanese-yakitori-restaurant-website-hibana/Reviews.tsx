/**
 * Reviews — "Loud reviews, full mouths"
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 * Interactions: the hovered card straightens and lifts (the others step back), its stars pop one by one.
 * Mobile: swipeable card row with scroll-snap and dots.
 */
import { useState, useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
const FONT_URL = 'https://use.typekit.net/ron0bxd.css'
const FONT_URL_TEXT = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700&family=Poppins:wght@400;600;700&display=swap'
const STAR_ICON = '/media/icons/icon-star.svg'

const HEADLINE = ['Prêt à', 'manger']
const SUMMARY = 'partout et à tout moment'
const REVIEWS = [
  { quote: 'Votre nouveau commerce de proximité, pour des solutions repas ultrafrais de qualité accessibles à tous, partout et à tout moment.', name: 'Lucie', box: [112.91, 427.75, 389.69, 246.76], h: 320, rotate: 2.5 },
  { quote: "Zones d'activités, bureaux, quartiers résidentiels, zones commerciales… Lucie s'adapte à tous les environnements.", name: 'Lucie', box: [528.55, 440.94, 385.9, 240.27], h: 300, rotate: -1.5 },
  { quote: "Lucie, un lieu unique, une nouvelle expérience d'achat pour se faire plaisir, sans aucune contrainte.", name: 'Lucie', box: [957.27, 416, 386.69, 270.26], h: 300, rotate: 1.5 },
]

export default function Reviews() {
  return <Responsive desktop={<Desktop />} mobile={<Mobile />} />
}

function Stars({ pop }: { pop: boolean }) {
  return (
    <div className="flex gap-[4px]">
      {[0, 1, 2, 3, 4].map((i) => (
        <img
          key={i}
          src={STAR_ICON}
          alt=""
          className="size-[20.4px]"
          style={{ transform: pop ? 'scale(1.25) rotate(-12deg)' : 'none', transition: `transform 450ms cubic-bezier(0.34,1.56,0.64,1) ${pop ? i * 60 : 0}ms` }}
        />
      ))}
    </div>
  )
}

function ReviewCard({ r, state, width = 380 }: { r: (typeof REVIEWS)[number]; state: 'active' | 'dim' | 'idle'; width?: number | string }) {
  const active = state === 'active'
  return (
    <figure
      className="flex flex-col items-start gap-[20px] rounded-[20px] bg-[#F6F1E6] p-[32px]"
      style={{
        width,
        minHeight: typeof width === 'number' ? r.h : undefined,
        transform: active ? 'rotate(0deg) translateY(-12px) scale(1.03)' : state === 'dim' ? `rotate(${r.rotate}deg) scale(0.97)` : `rotate(${r.rotate}deg)`,
        boxShadow: active ? '0 14px 0 #21492C' : '0 8px 0 #21492C',
        opacity: state === 'dim' ? 0.85 : 1,
        transition: 'transform 600ms cubic-bezier(0.34,1.56,0.64,1), box-shadow 400ms ease, opacity 400ms ease',
      }}
    >
      <Stars pop={active} />
      <blockquote className="w-full font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[26px] uppercase leading-[1.15] tracking-[0.13px] text-[#5E7D4F]">{r.quote}</blockquote>
      <figcaption className="whitespace-nowrap font-['Poppins',sans-serif] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.72px] text-[#5C665C]">{r.name}</figcaption>
    </figure>
  )
}

function Desktop() {
  const [hover, setHover] = useState(-1)
  return (
    <Artboard height={818.26} className="bg-[#5E7D4F]">
      <div className="flex justify-center" style={at(0, 110, W)}>
        <SplitHeading lines={HEADLINE} className="whitespace-nowrap text-center font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[92px] uppercase leading-none text-[#F6F1E6]" />
      </div>
      <Reveal delay={300} className="flex justify-center" style={at(0, 310, W)}>
        <p className="whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[26px] uppercase leading-[1.15] tracking-[0.13px] text-[#F6F1E6]">{SUMMARY}</p>
      </Reveal>
      {REVIEWS.map((r, i) => {
        const [l, t, w, h] = r.box
        return (
          <Reveal key={i} delay={200 + i * 110} y={60} style={{ ...at(l, t, w, h), zIndex: hover === i ? 2 : 1 }}>
            <div className="flex size-full cursor-default items-center justify-center" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(-1)}>
              <ReviewCard r={r} state={hover === i ? 'active' : hover === -1 ? 'idle' : 'dim'} />
            </div>
          </Reveal>
        )
      })}
    </Artboard>
  )
}

function Mobile() {
  const [active, setActive] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const onScroll = () => {
    const el = ref.current
    if (!el) return
    const card = el.firstElementChild as HTMLElement | null
    if (!card) return
    setActive(Math.round(el.scrollLeft / (card.offsetWidth + 16)))
  }
  const go = (i: number) => {
    const el = ref.current
    const card = el?.children[i] as HTMLElement | undefined
    if (el && card) el.scrollTo({ left: card.offsetLeft - 20, behavior: 'smooth' })
  }
  return (
    <section className="overflow-hidden bg-[#5E7D4F] pb-[64px] pt-[64px]">
      <div className="px-[20px] text-center">
        <SplitHeading lines={HEADLINE} className="font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[clamp(44px,12.5vw,76px)] uppercase leading-none text-[#F6F1E6]" />
        <Reveal delay={200} className="mt-[14px]">
          <p className="font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[19px] uppercase leading-[1.15] text-[#F6F1E6]">{SUMMARY}</p>
        </Reveal>
      </div>
      <Reveal delay={250} className="mt-[36px]">
        <div ref={ref} onScroll={onScroll} className="flex snap-x snap-mandatory gap-[16px] overflow-x-auto px-[20px] pb-[24px] pt-[16px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {REVIEWS.map((r, i) => (
            <div key={i} className="w-[82%] max-w-[360px] shrink-0 snap-center">
              <ReviewCard r={r} state={i === active ? 'active' : 'idle'} width="100%" />
            </div>
          ))}
        </div>
      </Reveal>
      <div className="mt-[8px] flex justify-center gap-[8px]">
        {REVIEWS.map((r, i) => (
          <button key={i} type="button" aria-label={`Phrase ${i + 1}`} onClick={() => go(i)} className="h-[10px] rounded-full bg-[#F6F1E6] transition-all duration-300" style={{ width: i === active ? 28 : 10, opacity: i === active ? 1 : 0.5 }} />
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
