/**
 * Our roots — story, numbers and a stack of polaroids
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 * Interactions: numbers count up in view; polaroids straighten + lift on hover, can be dragged around,
 * and the one you touch comes to the front.
 */
import { useState, useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import stores from '@/content-import/stores.json'
const FONT_URL = 'https://use.typekit.net/ron0bxd.css'
const FONT_URL_TEXT = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700&family=Poppins:wght@400;600;700&display=swap'

const POLAROIDS = [
  { src: '/media/lucie-frais-bordeaux.webp', caption: 'Tourny Bordeaux', alt: 'Cabane Lucie, place de Tourny à Bordeaux', box: [10, 11.41, 353.25, 331.43], photo: [300, 230], rotate: -5 },
  { src: '/media/lucie-frais-boe.webp', caption: 'Boé', alt: 'Cabane Lucie à Boé', box: [323.91, 10, 313.39, 393.18], photo: [260, 300], rotate: 4 },
  { src: '/media/lucie-passage.webp', caption: 'Le Passage', alt: 'Cabane Lucie au Passage', box: [9.74, 372, 338.06, 305.27], photo: [300, 220], rotate: 2 },
]
const LABEL = "L'enseigne"
const HEADLINE = ['Lucie, un', 'lieu unique']
const DESCRIPTION =
  "Zones d'activités, bureaux, quartiers résidentiels, zones commerciales… Lucie s'adapte à tous les environnements en faisant rimer praticité, qualité et pouvoir d'achat."
const STATS = [
  { from: 0, to: stores.length, suffix: '', label: 'cabanes' },
  { from: 0, to: 8, suffix: '', label: 'familles' },
  { from: 0, to: 2, suffix: '', label: 'applications' },
]

export default function OurRoots() {
  return (
    <div id="roots">
      <Responsive desktop={<Desktop />} mobile={<Mobile />} />
    </div>
  )
}

function Stat({ stat, mobile = false }: { stat: (typeof STATS)[number]; mobile?: boolean }) {
  const [ref, v] = useCountUp(stat.to - stat.from)
  return (
    <div ref={ref} className="group flex cursor-default flex-col gap-[4px]">
      <p className={`whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] leading-none text-[#5E7D4F] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-[6px] group-hover:text-[#EE7438] ${mobile ? 'text-[44px]' : 'text-[80px]'}`}>
        {stat.from + v}
        {stat.suffix}
      </p>
      <p className={`leading-[1.5] text-[#F6F1E6] ${mobile ? 'text-[13px]' : 'whitespace-nowrap text-[14px]'}`}>{stat.label}</p>
    </div>
  )
}

/** The 640 × 620 polaroid stack, in design coordinates. */
function Polaroids() {
  const [order, setOrder] = useState([0, 1, 2])
  const [offset, setOffset] = useState([{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }])
  const [hover, setHover] = useState(-1)
  const [drag, setDrag] = useState(-1)
  const start = useRef({ x: 0, y: 0, ox: 0, oy: 0, k: 1 })
  const front = (i: number) => setOrder((o) => [...o.filter((n) => n !== i), i])

  return (
    <div className="relative h-[620px] w-[640px] select-none">
      {POLAROIDS.map((p, i) => {
        const [l, t, w, h] = p.box
        const active = hover === i || drag === i
        return (
          <div
            key={p.caption}
            className="absolute flex touch-none items-center justify-center"
            style={{ left: l, top: t, width: w, height: h, zIndex: order.indexOf(i) + 1, transform: `translate(${offset[i].x}px, ${offset[i].y}px)`, cursor: drag === i ? 'grabbing' : 'grab' }}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(-1)}
            onPointerDown={(e) => {
              const el = e.currentTarget
              el.setPointerCapture(e.pointerId)
              const k = el.getBoundingClientRect().width / w
              start.current = { x: e.clientX, y: e.clientY, ox: offset[i].x, oy: offset[i].y, k }
              setDrag(i)
              front(i)
            }}
            onPointerMove={(e) => {
              if (drag !== i) return
              const s = start.current
              setOffset((o) => o.map((v, n) => (n === i ? { x: s.ox + (e.clientX - s.x) / s.k, y: s.oy + (e.clientY - s.y) / s.k } : v)))
            }}
            onPointerUp={() => setDrag(-1)}
            onPointerCancel={() => setDrag(-1)}
          >
            <div
              className="flex flex-col items-start gap-[14px] bg-[#F6F1E6] px-[14px] pb-[20px] pt-[14px]"
              style={{
                transform: active ? `rotate(${p.rotate * 0.2}deg) scale(1.05)` : `rotate(${p.rotate}deg)`,
                boxShadow: active ? '0px 26px 44px 0px rgba(0,0,0,0.38)' : '0px 14px 30px 0px rgba(0,0,0,0.3)',
                transition: 'transform 600ms cubic-bezier(0.34,1.56,0.64,1), box-shadow 400ms ease',
              }}
            >
              <div className="relative overflow-hidden" style={{ width: p.photo[0], height: p.photo[1] }}>
                <img src={p.src} alt={p.alt} draggable={false} className="pointer-events-none absolute inset-0 size-full object-cover" style={{ transform: active ? 'scale(1.06)' : 'scale(1)', transition: 'transform 900ms cubic-bezier(0.16,1,0.3,1)' }} />
              </div>
              <p className="whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[22px] uppercase leading-[1.2] tracking-[0.22px] text-[#5E7D4F]">{p.caption}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function Desktop() {
  return (
    <Artboard height={860} className="bg-[#21492C]">
      <Reveal style={at(64, 163.5)}>
        <p className="whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[26px] uppercase leading-[1.15] tracking-[0.13px] text-[#EE7438]">{LABEL}</p>
      </Reveal>
      <div style={at(64, 223.5, 640)}>
        <SplitHeading lines={HEADLINE} delay={150} className="whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[92px] uppercase leading-none text-[#F6F1E6]" />
      </div>
      <Reveal delay={300} style={at(64, 437.5, 640)}>
        <p className="text-[19px] leading-[1.5] text-[#F6F1E6]">{DESCRIPTION}</p>
      </Reveal>
      <div className="flex gap-[48px]" style={at(64, 591.5)}>
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={400 + i * 110} y={40}>
            <Stat stat={s} />
          </Reveal>
        ))}
      </div>
      <Reveal delay={150} y={80} style={at(760, 120, 640, 620)}>
        <Polaroids />
      </Reveal>
    </Artboard>
  )
}

function Mobile() {
  const vw = useViewportWidth()
  const k = Math.min(1, (vw - 24) / 650)
  return (
    <section className="overflow-hidden bg-[#21492C] px-[20px] pb-[72px] pt-[64px]">
      <Reveal>
        <p className="font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[22px] uppercase leading-[1.15] tracking-[0.13px] text-[#EE7438]">{LABEL}</p>
      </Reveal>
      <div className="mt-[16px]">
        <SplitHeading lines={HEADLINE} delay={120} className="font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[clamp(44px,12.5vw,76px)] uppercase leading-none text-[#F6F1E6]" />
      </div>
      <Reveal delay={200} className="mt-[20px]">
        <p className="text-[17px] leading-[1.5] text-[#F6F1E6]">{DESCRIPTION}</p>
      </Reveal>
      <div className="mt-[28px] grid grid-cols-3 gap-[16px]">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={250 + i * 100} y={32}>
            <Stat stat={s} mobile />
          </Reveal>
        ))}
      </div>
      <Reveal delay={100} className="relative mx-[-8px] mt-[44px]" style={{ height: 690 * k }}>
        <div className="absolute left-1/2 top-0" style={{ width: 640, transform: `translateX(-50%) scale(${k})`, transformOrigin: 'top center' }}>
          <Polaroids />
        </div>
      </Reveal>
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

function useCountUp(target: number, duration = 1600) {
  const [ref, inView] = useInView<HTMLDivElement>(0.4)
  const reduced = useReducedMotion()
  const [v, setV] = useState(reduced ? target : 0)
  useEffect(() => {
    if (reduced) return setV(target)
    if (!inView) return setV(0)
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration)
      setV(Math.round(target * (1 - Math.pow(1 - p, 4))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduced, target, duration])
  return [ref, v] as const
}
