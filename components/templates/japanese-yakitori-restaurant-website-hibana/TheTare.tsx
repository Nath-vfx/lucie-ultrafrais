/**
 * The tare — bottled house tare (maroon bottle panel + sand copy panel)
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 * Interactions: the bottle floats, follows the mouse with a soft 3D tilt (SMOKY / SWEET drift the other way);
 * "Shop the tare" adds a bottle to the bag (window event `hibana:cart`, read by the navbar).
 */
import { useState, useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
const FONT_URL = 'https://use.typekit.net/ron0bxd.css'
const FONT_URL_TEXT = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700&family=Poppins:wght@400;600;700&display=swap'
const BOTTLE_IMAGE = '/media/lucie-frais-bordeaux.webp'
const FLAME_ICON = '/media/icons/icon-flame.svg'

const HEADLINE = ['100 %', 'autonome']
const DESCRIPTION = 'La nouvelle solution de restauration en libre-service.'
const PRICE_NOTE = 'iOS et Android'

export default function TheTare() {
  return (
    <div id="tare">
      <Responsive desktop={<Desktop />} mobile={<Mobile />} />
    </div>
  )
}

function useAddToBag() {
  const [added, setAdded] = useState(false)
  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(false), 1800)
    return () => clearTimeout(t)
  }, [added])
  const add = () => {
    window.dispatchEvent(new CustomEvent('hibana:cart', { detail: { qty: 1, item: 'Application' } }))
    setAdded(true)
  }
  return [added, add] as const
}

/** The 620 × 780 maroon panel with the bottle, in design coordinates. */
function BottlePanel() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const floatRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!floatRef.current || reduced) return
    const a = floatRef.current.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-14px)' }, { transform: 'translateY(0)' }], { duration: 4200, iterations: Infinity, easing: 'ease-in-out' })
    return () => a.cancel()
  }, [reduced])
  const onMove = (e: { currentTarget: HTMLDivElement; clientX: number; clientY: number }) => {
    const r = e.currentTarget.getBoundingClientRect()
    setTilt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 })
  }
  const ease = 'transform 700ms cubic-bezier(0.16,1,0.3,1)'
  return (
    <div className="relative h-[780px] w-[620px] overflow-hidden bg-[#21492C]" onMouseMove={onMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })}>
      <div className="flex items-center justify-center" style={{ ...at(10, 63, 225, 654), transform: `translateY(${tilt.y * -40}px)`, transition: ease }}>
        <p className="-rotate-90 whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[250px] uppercase leading-[0.9] text-[#516A3C]">Libre</p>
      </div>
      <div className="flex items-center justify-center" style={{ ...at(385, 90.5, 225, 599), transform: `translateY(${tilt.y * 40}px)`, transition: ease }}>
        <p className="rotate-90 whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[250px] uppercase leading-[0.9] text-[#516A3C]">Auto</p>
      </div>
      <div style={{ ...at(160, 50, 300, 680), perspective: 900 }}>
        <div ref={floatRef} className="size-full">
          <div
            className="relative flex size-full flex-col items-center justify-end pb-[120px]"
            style={{ transform: `rotateY(${tilt.x * 18}deg) rotateX(${tilt.y * -10}deg) rotate(${tilt.x * 4}deg)`, transition: ease }}
          >
            <img src={BOTTLE_IMAGE} alt="Cabane Lucie, place de Tourny à Bordeaux" className="pointer-events-none absolute inset-0 size-full object-contain [filter:drop-shadow(0px_24px_40px_rgba(0,0,0,0.35))]" />
            <div className="relative flex w-[230px] flex-col items-center gap-[4px] rounded-[10px] bg-[#F6F1E6] px-[14px] py-[16px]">
              <img src={FLAME_ICON} alt="" className="size-[33.6px]" />
              <span className="whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[40px] uppercase leading-[1.1] text-[#5E7D4F]">Lucie</span>
              <span className="whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[13px] uppercase leading-[1.2] tracking-[0.78px] text-[#21492C]">Application</span>
              <span className="h-[2px] w-[150px] bg-[#5E7D4F]" />
              <span className="whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[26px] uppercase leading-[1.15] tracking-[0.13px] text-[#5E7D4F]">100 % autonome</span>
              <span className="whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[13px] uppercase leading-[1.2] tracking-[0.78px] text-[#21492C]">iOS · Android</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Desktop() {
  const [added, add] = useAddToBag()
  return (
    <Artboard height={780} className="bg-[#EFE6D4]">
      <div style={at(0, 0)}>
        <BottlePanel />
      </div>
      <div style={at(708, 195.5, 520)}>
        <SplitHeading lines={HEADLINE} className="whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[92px] uppercase leading-none text-[#5E7D4F]" />
      </div>
      <Reveal delay={250} style={at(708, 409.5, 644)}>
        <p className="text-[19px] leading-[1.5] text-[#333333]">{DESCRIPTION}</p>
      </Reveal>
      <Reveal delay={380} style={at(708, 526.5, 500)}>
        <div className="flex items-center gap-[20px] pb-[6px]">
          <Button label={added ? 'Ajouté' : 'Ajouter'} variant="tomato" onClick={add} />
          <p className="whitespace-nowrap font-['Poppins',sans-serif] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.72px] text-[#5C665C]">{PRICE_NOTE}</p>
        </div>
      </Reveal>
    </Artboard>
  )
}

function Mobile() {
  const [added, add] = useAddToBag()
  const vw = useViewportWidth()
  const k = vw / 620
  return (
    <section className="bg-[#EFE6D4]">
      <div className="px-[20px] pb-[48px] pt-[64px]">
        <SplitHeading lines={HEADLINE} className="font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[clamp(44px,12.5vw,72px)] uppercase leading-none text-[#5E7D4F]" />
        <Reveal delay={200} className="mt-[20px]">
          <p className="text-[17px] leading-[1.5] text-[#333333]">{DESCRIPTION}</p>
        </Reveal>
        <Reveal delay={300} className="mt-[24px]">
          <div className="flex flex-wrap items-center gap-x-[16px] gap-y-[12px] pb-[6px]">
            <Button label={added ? 'Ajouté' : 'Ajouter'} variant="tomato" onClick={add} size="sm" />
            <p className="font-['Poppins',sans-serif] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.72px] text-[#5C665C]">{PRICE_NOTE}</p>
          </div>
        </Reveal>
      </div>
      <div className="relative w-full overflow-hidden" style={{ height: 780 * k }}>
        <div className="absolute left-0 top-0" style={{ transform: `scale(${k})`, transformOrigin: 'top left' }}>
          <BottlePanel />
        </div>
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
