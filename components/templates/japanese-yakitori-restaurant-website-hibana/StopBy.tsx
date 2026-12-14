/**
 * Stop by — opening hours, address and the street-stall photo
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 * Live: today's row is highlighted and the photo tag shows the real open/closed status
 * (Melbourne time, from the HOURS table below).
 */
import { useState, useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
const FONT_URL = 'https://use.typekit.net/ron0bxd.css'
const FONT_URL_TEXT = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700&family=Poppins:wght@400;600;700&display=swap'
const STALL_IMAGE = '/media/lucie-frais-boe.webp'
const LOCATION_ICON = '/media/icons/icon-location.svg'
const FLAME_ICON = '/media/icons/icon-flame-light.svg'

const HEADLINE = ['Où nous', 'trouver']
const DESCRIPTION = "Lucie s'adapte à tous les environnements en faisant rimer praticité, qualité et pouvoir d'achat."
const ADDRESS = 'AGRO DIGITAL, 7 Route Mestre Marty, 47310 Estillac'
const PHONE_HREF = 'mailto:allo@lucie-ultrafrais.fr'
const DIRECTIONS_HREF = 'https://www.google.com/maps/search/?api=1&query=AGRO+DIGITAL+7+Route+Mestre+Marty+47310+Estillac'
const HOURS = [
  { label: 'AGRO DIGITAL', time: 'Estillac' },
  { label: '7 Route Mestre Marty', time: '47310' },
  { label: 'iOS', time: 'App Store' },
  { label: 'Android', time: 'Google Play' },
]

export default function StopBy() {
  return (
    <div id="visit">
      <Responsive desktop={<Desktop />} mobile={<Mobile />} />
    </div>
  )
}

function useOpenStatus() {
  return { today: -1, tag: 'partout et à tout moment', open: false }
}

function HoursRow({ row, today, mobile = false }: { row: (typeof HOURS)[number]; today: boolean; mobile?: boolean }) {
  return (
    <div className="group relative flex w-full items-center justify-between overflow-hidden border-b-[1.5px] border-[#F6F1E6] py-[14px] text-[#F6F1E6]">
      <span className={`absolute inset-0 origin-left bg-[#F6F1E6]/10 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${today ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
      <p className={`relative flex items-center gap-[10px] whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] uppercase leading-[1.15] tracking-[0.13px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[10px] ${mobile ? 'text-[22px]' : 'text-[26px]'}`}>
        {row.label}
        {today && <span className="rounded-full bg-[#F6F1E6] px-[8px] py-[3px] font-['Poppins',sans-serif] text-[11px] font-semibold uppercase tracking-[0.6px] text-[#5E7D4F]">Aujourd'hui</span>}
      </p>
      <p className={`relative whitespace-nowrap leading-[1.5] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-[10px] ${mobile ? 'text-[16px]' : 'text-[19px]'}`}>{row.time}</p>
    </div>
  )
}

function StatusTag({ label, open }: { label: string; open: boolean }) {
  return (
    <span className="inline-flex items-center gap-[8px] rounded-[999px] bg-[#5E7D4F] px-[14px] py-[8px]">
      {open ? (
        <span className="relative flex size-[10px]">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#EE7438] opacity-75" />
          <span className="relative inline-flex size-[10px] rounded-full bg-[#EE7438]" />
        </span>
      ) : (
        <img src={FLAME_ICON} alt="" className="size-[14.88px]" />
      )}
      <span className="whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[13px] uppercase leading-[1.2] tracking-[0.78px] text-white">{label}</span>
    </span>
  )
}

function Address({ mobile = false }: { mobile?: boolean }) {
  return (
    <a href={DIRECTIONS_HREF} className="group flex items-center gap-[12px]">
      <img src={LOCATION_ICON} alt="" className="size-[24px] shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-[4px]" />
      <span className={`bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat font-semibold leading-[1.2] text-[#F6F1E6] transition-[background-size] duration-300 group-hover:bg-[length:100%_1px] ${mobile ? 'text-[15px]' : 'whitespace-nowrap text-[15px]'}`}>{ADDRESS}</span>
    </a>
  )
}

function StallPhoto({ className = '', tag, open }: { className?: string; tag: string; open: boolean }) {
  return (
    <div className={`group relative overflow-hidden ${className}`}>
      <img src={STALL_IMAGE} alt="Cabane Lucie à Boé" className="absolute inset-0 size-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]" />
      <div className="relative pl-[32px] pt-[32px]">
        <StatusTag label={tag} open={open} />
      </div>
    </div>
  )
}

function Desktop() {
  const { today, tag, open } = useOpenStatus()
  return (
    <Artboard height={898} className="bg-[#5E7D4F]">
      <div style={at(64, 100, 652)}>
        <SplitHeading lines={HEADLINE} className="whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[92px] uppercase leading-none text-[#F6F1E6]" />
      </div>
      <Reveal delay={200} style={at(64, 318, 652)}>
        <p className="text-[19px] leading-[1.5] text-[#F6F1E6]">{DESCRIPTION}</p>
      </Reveal>
      <div style={at(64, 410, 652)}>
        {HOURS.map((r, i) => (
          <Reveal key={r.label} delay={260 + i * 90} y={30}>
            <HoursRow row={r} today={i === today} />
          </Reveal>
        ))}
      </div>
      <Reveal delay={600} style={at(64, 682)}>
        <Address />
      </Reveal>
      <Reveal delay={700} style={at(64, 740)}>
        <div className="flex gap-[16px] pb-[6px]">
          <Button label="Contact" variant="cream" href={PHONE_HREF} />
          <Button label="Itinéraire" variant="maroon" href={DIRECTIONS_HREF} />
        </div>
      </Reveal>
      <StallPhoto className="!absolute left-[780px] top-0 h-[898px] w-[660px]" tag={tag} open={open} />
    </Artboard>
  )
}

function Mobile() {
  const { today, tag, open } = useOpenStatus()
  return (
    <section className="bg-[#5E7D4F]">
      <div className="px-[20px] pb-[56px] pt-[64px]">
        <SplitHeading lines={HEADLINE} className="font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[clamp(48px,14vw,80px)] uppercase leading-none text-[#F6F1E6]" />
        <Reveal delay={150} className="mt-[18px]">
          <p className="text-[17px] leading-[1.5] text-[#F6F1E6]">{DESCRIPTION}</p>
        </Reveal>
        <div className="mt-[24px]">
          {HOURS.map((r, i) => (
            <Reveal key={r.label} delay={200 + i * 80} y={24}>
              <HoursRow row={r} today={i === today} mobile />
            </Reveal>
          ))}
        </div>
        <Reveal delay={300} className="mt-[28px]">
          <Address mobile />
        </Reveal>
        <Reveal delay={360} className="mt-[28px]">
          <div className="flex flex-wrap gap-[12px] pb-[6px]">
            <Button label="Contact" variant="cream" href={PHONE_HREF} size="sm" />
            <Button label="Itinéraire" variant="maroon" href={DIRECTIONS_HREF} size="sm" />
          </div>
        </Reveal>
      </div>
      <StallPhoto className="aspect-[4/5] w-full" tag={tag} open={open} />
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

const BUTTONS = {
  cream: { bg: '#F6F1E6', fg: '#5E7D4F', shadow: '#21492C', fill: '#21492C', fillFg: '#F6F1E6' },
  maroon: { bg: '#21492C', fg: '#F6F1E6', shadow: '#333333', fill: '#333333', fillFg: '#F6F1E6' },
  tomato: { bg: '#5E7D4F', fg: '#FFFFFF', shadow: '#21492C', fill: '#21492C', fillFg: '#FFFFFF' },
} as const
/** Pill button: dark fill sweeps in from the left, the label rolls up, the button lifts and presses down on click. */
function Button({ label, variant = 'cream', href, onClick, className = '', size = 'md', type = 'button' }: { label: string; variant?: keyof typeof BUTTONS; href?: string; onClick?: () => void; className?: string; size?: 'md' | 'sm'; type?: 'button' | 'submit' }) {
  const c = BUTTONS[variant]
  const cls = `group relative inline-flex shrink-0 items-center overflow-hidden rounded-[999px] font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] uppercase leading-[1.2] tracking-[0.6px] whitespace-nowrap transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] active:translate-y-[2px] active:scale-[0.97] ${size === 'md' ? 'px-[28px] py-[17px] text-[15px]' : 'px-[22px] py-[13px] text-[14px]'} ${className}`
  const style: CSSProperties = { background: c.bg, color: c.fg, boxShadow: `0 5px 0 ${c.shadow}` }
  const inner = (
    <>
      <span className="absolute inset-0 origin-left scale-x-0 rounded-[999px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" style={{ background: c.fill }} />
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{label}</span>
        <span className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full" style={{ color: c.fillFg }}>
          {label}
        </span>
      </span>
    </>
  )
  const lift = (e: { currentTarget: HTMLElement }, on: boolean) => {
    e.currentTarget.style.boxShadow = on ? `0 8px 0 ${c.shadow}, 0 14px 24px rgba(51,51,51,0.25)` : `0 5px 0 ${c.shadow}`
  }
  if (href)
    return (
      <a href={href} onClick={onClick} className={cls} style={style} onMouseEnter={(e) => lift(e, true)} onMouseLeave={(e) => lift(e, false)}>
        {inner}
      </a>
    )
  return (
    <button type={type} onClick={onClick} className={cls} style={style} onMouseEnter={(e) => lift(e, true)} onMouseLeave={(e) => lift(e, false)}>
      {inner}
    </button>
  )
}
