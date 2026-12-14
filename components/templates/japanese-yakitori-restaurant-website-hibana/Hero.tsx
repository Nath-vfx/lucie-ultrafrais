"use client"

/**
 * Hero — Hibana Yakitori (fixed navbar + hero)
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 *
 * Desktop (≥768px): 1440px Figma artboard scaled to the viewport width. The hero always fits the
 * viewport height (the hero body is centred in the space under the navbar).
 * Navbar: fixed over every section; hides while scrolling down, comes back when scrolling up
 * (flip NAV_HIDE_ON to 'up' for the opposite).
 * Cart count listens for `hibana:cart` window events (sent by the Skewer list and The tare sections).
 */
import { useState, useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
const FONT_URL = 'https://use.typekit.net/ron0bxd.css'
const FONT_URL_TEXT = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700&family=Poppins:wght@400;600;700&display=swap'

/* Images + icons (CDN) */
const HERO_IMAGE = '/media/hero-repas.webp'
const HERO_IMAGE_HOVER = '/media/hero-repas-hover.webp'
const BAG_ICON = '/media/icons/icon-bag.svg'
const AWARD_ICON = '/media/icons/icon-award.svg'

/* Content */
const NAV_LINKS = [
  { label: 'Les familles', href: '/#menu' },
  { label: "L'application", href: '/#tare' },
  { label: "L'enseigne", href: '/#roots' },
  { label: 'Où nous trouver', href: '/#visit' },
  { label: 'Les villes', href: '/#press' },
]
const HEADLINE = ['Votre', 'nouveau', 'commerce']
const DESCRIPTION = 'de proximité, repas ultrafrais de qualité'
const BOOK_HREF = '/#visit'
const MENU_HREF = '/#menu'
const TARE_HREF = '/#tare'
const NAV_HIDE_ON: 'down' | 'up' = 'down'

export default function Hero() {
  return (
    <>
      <span id="top" className="absolute left-0 top-0" />
      <Nav />
      <Responsive desktop={<HeroDesktop />} mobile={<HeroMobile />} />
    </>
  )
}

/* ─────────────────────────────── Desktop ─────────────────────────────── */

const NAV_H = 114 // nav block height in the design (20px top padding + 94px logo)
const BODY_W = 1328
const BODY_H = 520

function HeroDesktop() {
  const s = useDesignScale()
  const vw = useViewportWidth()
  const vh = useViewportHeight()
  // Fit the hero body into the viewport under the navbar (keeps Figma ratios; only shrinks on very short screens).
  const k = Math.max(s * 0.6, Math.min(s, (vh - NAV_H * s - 56 * s) / BODY_H))
  // Fill the viewport, but on tall/portrait screens don't stretch past 1.3× the Figma frame height.
  const H = Math.max(NAV_H * s + BODY_H * k + 56 * s, Math.min(vh, 770 * s * 1.3))
  const extra = H - NAV_H * s - BODY_H * k
  const top = NAV_H * s + (extra * 40) / 136 // Figma: 40px above, 96px below the hero body
  const left = (vw - BODY_W * k) / 2

  return (
    <section className="relative w-full overflow-hidden bg-[#5E7D4F]" style={{ height: H }}>
      <div className="absolute" style={{ left, top, width: BODY_W, height: BODY_H, transform: `scale(${k})`, transformOrigin: 'top left' }}>
        {/* Copy */}
        <div style={at(0, 12, 688)}>
          <SplitHeading as="h1" lines={HEADLINE} stagger={80} className="whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[118px] uppercase leading-[0.98] text-[#F6F1E6]" />
        </div>
        <Reveal delay={450} style={at(0, 390, 688)}>
          <p className="whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[26px] uppercase leading-[1.15] tracking-[0.13px] text-[#F6F1E6]">{DESCRIPTION}</p>
        </Reveal>
        <Reveal delay={600} style={at(0, 450)}>
          <div className="flex gap-[16px] pb-[6px]">
            <Button label="Où nous trouver" variant="cream" href={BOOK_HREF} />
            <Button label="Les familles" variant="maroon" href={MENU_HREF} />
          </div>
        </Reveal>

        {/* Photo + sticker */}
        <div style={at(728, 0, 600, 520)}>
          <Reveal delay={200} y={80} style={at(30, 24.33, 569.38, 476.6)}>
            <HeroPhoto />
          </Reveal>
          <div style={at(-49.11, 330, 166.05, 166.05)} className="flex items-center justify-center">
            <Sticker />
          </div>
        </div>
      </div>
    </section>
  )
}

function HeroPhoto({ mobile = false }: { mobile?: boolean }) {
  const [hover, setHover] = useState(false)
  return (
    <div className="flex size-full items-center justify-center" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div
        className={`relative overflow-hidden ${mobile ? 'aspect-[540/440] w-[92%]' : 'h-[440px] w-[540px]'}`}
        style={{
          transform: hover ? 'rotate(-1.5deg) scale(1.03)' : 'rotate(-4deg)',
          transition: 'transform 700ms cubic-bezier(0.34,1.56,0.64,1), box-shadow 500ms ease',
          boxShadow: hover ? '0 14px 0 #21492C' : '0 0 0 #21492C',
        }}
      >
        <img src={HERO_IMAGE} alt="Repas ultrafrais Lucie" className="absolute inset-0 size-full object-cover" />
        <img
          src={HERO_IMAGE_HOVER}
          alt=""
          className="absolute inset-0 size-full object-cover"
          style={{ opacity: hover ? 1 : 0, transform: hover ? 'scale(1)' : 'scale(1.08)', transition: 'opacity 600ms ease, transform 900ms cubic-bezier(0.16,1,0.3,1)' }}
        />
      </div>
    </div>
  )
}

function Sticker() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!ref.current || reduced) return
    const a = ref.current.animate([{ transform: 'rotate(12deg)' }, { transform: 'rotate(4deg)' }, { transform: 'rotate(12deg)' }], { duration: 4200, iterations: Infinity, easing: 'ease-in-out' })
    return () => a.cancel()
  }, [reduced])
  return (
    <div ref={ref} style={{ transform: 'rotate(12deg)' }}>
      <div
        className="group flex cursor-default flex-col items-center justify-center gap-[2px] overflow-hidden rounded-[999px] bg-[#F6F1E6] shadow-[0px_5px_0px_0px_#21492C] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110"
        style={{ width: 140, height: 140 }}
      >
        <img src={AWARD_ICON} alt="" className="size-[26.4px] transition-transform duration-700 group-hover:rotate-[360deg]" />
        <span className="whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[13px] uppercase leading-[1.2] tracking-[0.78px] text-[#5E7D4F]">Prêt à</span>
        <span className="whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[26px] uppercase leading-[1.15] tracking-[0.13px] text-[#5E7D4F]">manger</span>
        <span className="whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[13px] uppercase leading-[1.2] tracking-[0.78px] text-[#5E7D4F]">en cabane</span>
      </div>
    </div>
  )
}

/* ─────────────────────────────── Navbar ─────────────────────────────── */

function useNavState() {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    let last = window.scrollY
    const on = () => {
      const y = window.scrollY
      setScrolled(y > 8)
      if (y < 120) setHidden(false)
      else if (Math.abs(y - last) > 4) setHidden(NAV_HIDE_ON === 'down' ? y > last : y < last)
      last = y
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return { hidden, scrolled }
}

function useCartCount() {
  const [count, setCount] = useState(0)
  const [bump, setBump] = useState(0)
  useEffect(() => {
    const on = (e: Event) => {
      const qty = (e as CustomEvent<{ qty?: number }>).detail?.qty ?? 1
      setCount((c) => c + qty)
      setBump((b) => b + 1)
    }
    window.addEventListener('hibana:cart', on)
    return () => window.removeEventListener('hibana:cart', on)
  }, [])
  return [count, bump] as const
}

function CartBadge({ count, bump }: { count: number; bump: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (bump && ref.current) ref.current.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.7) rotate(-8deg)' }, { transform: 'scale(1)' }], { duration: 500, easing: 'cubic-bezier(0.34,1.56,0.64,1)' })
  }, [bump])
  return (
    <a href={MENU_HREF} aria-label={`Panier, ${count}`} className="group flex items-center gap-[8px]">
      <img src={BAG_ICON} alt="" className="size-[24px] transition-transform duration-300 group-hover:-translate-y-[2px] group-hover:-rotate-6" />
      <span ref={ref} className="inline-block font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[15px] uppercase leading-[1.2] tracking-[0.6px] text-[#F6F1E6]">
        {count}
      </span>
    </a>
  )
}

export function Nav() {
  useGoogleFonts()
  const isDesktop = useIsDesktop()
  const s = useDesignScale()
  const { hidden, scrolled } = useNavState()
  const [count, bump] = useCartCount()
  const [open, setOpen] = useState(false)
  const show = !hidden || open

  if (isDesktop)
    return (
      <header
        className="fixed left-0 top-0 z-50 w-full"
        style={{ height: 124 * s, transform: show ? 'none' : 'translateY(-110%)', transition: 'transform 500ms cubic-bezier(0.16,1,0.3,1)' }}
      >
        <div
          className="absolute inset-0 bg-[#5E7D4F]"
          style={{ opacity: scrolled ? 1 : 0, boxShadow: scrolled ? '0 4px 0 #21492C' : 'none', transition: 'opacity 300ms ease' }}
        />
        <div className="absolute left-0 top-0" style={{ width: W, height: 124, transform: `scale(${s})`, transformOrigin: 'top left' }}>
          <div style={at(56, 20)}>
            <Logo />
          </div>
          <nav className="flex gap-[34px]" style={at(300, 58)}>
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="whitespace-nowrap bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-[2px] font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[15px] uppercase leading-[1.2] tracking-[0.6px] text-[#F6F1E6] transition-[background-size] duration-300 hover:bg-[length:100%_2px]"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-[26px]" style={at(1173, 41)}>
            <CartBadge count={count} bump={bump} />
            <Button label="L'application" variant="cream" href={TARE_HREF} />
          </div>
        </div>
      </header>
    )

  return (
    <header
      className="fixed left-0 top-0 z-50 w-full font-['Poppins',sans-serif]"
      style={{ transform: show ? 'none' : 'translateY(-110%)', transition: 'transform 500ms cubic-bezier(0.16,1,0.3,1)' }}
    >
      <div
        className="flex h-[72px] items-center justify-between bg-[#5E7D4F] px-[20px]"
        style={{ boxShadow: scrolled || open ? '0 4px 0 #21492C' : 'none', transition: 'box-shadow 300ms ease' }}
      >
        <div className="h-[58px] w-[93px]">
          <div className="origin-top-left scale-[0.62]">
            <Logo />
          </div>
        </div>
        <div className="flex items-center gap-[18px]">
          <CartBadge count={count} bump={bump} />
          <button
            type="button"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="relative size-[44px] rounded-full bg-[#F6F1E6] shadow-[0_4px_0_#21492C] transition-transform active:scale-95"
          >
            <span className="absolute left-[13px] top-[16px] h-[2px] w-[18px] bg-[#5E7D4F] transition-transform duration-300" style={{ transform: open ? 'translateY(5px) rotate(45deg)' : 'none' }} />
            <span className="absolute left-[13px] top-[26px] h-[2px] w-[18px] bg-[#5E7D4F] transition-transform duration-300" style={{ transform: open ? 'translateY(-5px) rotate(-45deg)' : 'none' }} />
          </button>
        </div>
      </div>
      <div
        className="overflow-hidden bg-[#5E7D4F] shadow-[0_4px_0_#21492C]"
        style={{ maxHeight: open ? 420 : 0, transition: 'max-height 500ms cubic-bezier(0.16,1,0.3,1)', boxShadow: open ? '0 4px 0 #21492C' : 'none' }}
      >
        <nav className="flex flex-col px-[20px] pb-[24px] pt-[4px]">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-[#F6F1E6]/30 py-[12px] font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[30px] uppercase leading-[1.1] text-[#F6F1E6]"
              style={{ opacity: open ? 1 : 0, transform: open ? 'none' : 'translateY(16px)', transition: `opacity 400ms ease ${open ? 80 + i * 50 : 0}ms, transform 500ms cubic-bezier(0.16,1,0.3,1) ${open ? 80 + i * 50 : 0}ms` }}
            >
              {l.label}
            </a>
          ))}
          <div className="pt-[20px]" onClick={() => setOpen(false)}>
            <Button label="Où nous trouver" variant="cream" href={BOOK_HREF} />
          </div>
        </nav>
      </div>
    </header>
  )
}

/* ─────────────────────────────── Mobile ─────────────────────────────── */

function HeroMobile() {
  return (
    <section className="relative overflow-hidden bg-[#5E7D4F] px-[20px] pb-[64px] pt-[104px]">
      <SplitHeading as="h1" lines={HEADLINE} stagger={80} className="font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[clamp(52px,15vw,84px)] uppercase leading-[0.98] text-[#F6F1E6]" />
      <Reveal delay={300} className="mt-[20px]">
        <p className="font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[20px] uppercase leading-[1.15] tracking-[0.1px] text-[#F6F1E6]">{DESCRIPTION}</p>
      </Reveal>
      <Reveal delay={420} className="mt-[24px]">
        <div className="flex flex-wrap gap-[12px] pb-[6px]">
          <Button label="Où nous trouver" variant="cream" href={BOOK_HREF} size="sm" />
          <Button label="Les familles" variant="maroon" href={MENU_HREF} size="sm" />
        </div>
      </Reveal>
      <Reveal delay={200} className="relative mt-[44px]">
        <HeroPhoto mobile />
        <div className="absolute -bottom-[34px] left-[-6px] origin-bottom-left scale-[0.8]">
          <Sticker />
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

function useViewportHeight() {
  const read = () => (typeof window === 'undefined' ? 900 : window.innerHeight)
  const [h, setH] = useState(900)
  useEffect(() => {
    const on = () => setH(read())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return h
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

/** Logo Lucie : SVG du pied de page et baseline. */
function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="/#top" aria-label="Lucie Ultrafrais — accueil" className={`group relative block h-[94px] w-[150px] ${className}`}>
      <img src="/media/logo-footer.svg" alt="" style={{ filter: 'brightness(0) invert(1)', height: 62, width: 148, objectFit: 'contain' }} className="absolute left-0 top-0 h-[87.3px] w-[119px] origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-[1.06] group-hover:-rotate-2" />
      <span className="absolute left-[4px] top-[76px] whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[13px] uppercase leading-[1.2] tracking-[0.78px] text-[#F6F1E6]">Prêt à manger</span>
    </a>
  )
}
