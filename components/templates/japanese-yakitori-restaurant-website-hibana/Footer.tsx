"use client"

/**
 * Footer — links, newsletter and the giant HIBANA wordmark
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 * Interactions: link underlines grow from the left; the newsletter form validates the email and confirms
 * (no backend yet — see NEWSLETTER_ACTION); wordmark letters rise one by one in view and jump on hover.
 */
import { useState, useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
const FONT_URL = 'https://use.typekit.net/ron0bxd.css'
const FONT_URL_TEXT = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700&family=Poppins:wght@400;600;700&display=swap'
const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/lucie-la-cabane-autonome', icon: '/media/icons/linkedin.svg' },
  { label: 'Instagram', href: 'https://www.instagram.com/lucieultrafrais/', icon: '/media/icons/instagram.svg' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@lucie.ultra.frais', icon: '/media/icons/tiktok.svg' },
]
const DESCRIPTION = 'une enseigne distribuée par AGRO DIGITAL SAS'
const COLUMNS = [
  { title: 'Familles', links: [{ label: 'Les familles', href: '/#menu' }] },
  {
    title: 'Application',
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/fr/app/lucie/id6499310857' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.gozokiorg.gozokiapp&pli=1' },
    ],
  },
  {
    title: 'Lucie',
    links: [
      { label: 'Recrutement', href: 'https://www.hellowork.com/fr-fr/entreprises/agro-digital-184246.html' },
      { label: 'Contact', href: 'mailto:allo@lucie-ultrafrais.fr' },
      { label: 'Mentions légales', href: '/mentions-legales/' },
      { label: 'Confidentialité', href: '/politique-de-confidentialite/' },
    ],
  },
]
const NEWSLETTER_TITLE = 'Votre e-mail'
/** Set to your form endpoint (e.g. a Mailchimp/Formspree URL) to send sign-ups somewhere. Empty = confirm only. */
const NEWSLETTER_ACTION = ''
const LEGAL = 'Mentions légales'
const TAGLINE = 'Pour votre santé, mangez au moins 5 fruits et légumes par jour'
const WORDMARK = 'Lucie'

export default function Footer() {
  return <Responsive desktop={<Desktop />} mobile={<Mobile />} />
}

function FooterLogo() {
  return (
    <a href="/#top" aria-label="Lucie Ultrafrais — accueil" className="group relative block h-[94px] w-[150px]">
      <img src="/media/logo-footer.svg" alt="" style={{ filter: 'brightness(0) invert(1)', height: 62, width: 148, objectFit: 'contain' }} className="absolute left-0 top-0 h-[87.3px] w-[119px] origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-[1.06] group-hover:-rotate-2" />
      <span className="absolute left-[4px] top-[76px] whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[13px] uppercase leading-[1.2] tracking-[0.78px] text-[#F6F1E6]">Prêt à manger</span>
    </a>
  )
}

function LinkColumns({ mobile = false }: { mobile?: boolean }) {
  return (
    <>
      {COLUMNS.map((c, ci) => (
        <Reveal key={c.title} delay={100 + ci * 90} y={30}>
          <div className="flex flex-col items-start gap-[14px]">
            <p className={`whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] uppercase leading-[1.15] tracking-[0.13px] text-[#5E7D4F] ${mobile ? 'text-[22px]' : 'text-[26px]'}`}>{c.title}</p>
            {c.links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="whitespace-nowrap bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat text-[15px] font-semibold leading-[1.2] text-[#F6F1E6] transition-[background-size,color] duration-300 hover:bg-[length:100%_1px] hover:text-[#EE7438]"
              >
                {l.label}
              </a>
            ))}
          </div>
        </Reveal>
      ))}
    </>
  )
}

function Newsletter({ mobile = false }: { mobile?: boolean }) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle')
  const submit = (e: { preventDefault: () => void }) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setState('error')
    if (NEWSLETTER_ACTION) fetch(NEWSLETTER_ACTION, { method: 'POST', body: new URLSearchParams({ email }), mode: 'no-cors' }).catch(() => {})
    setState('done')
    setEmail('')
  }
  return (
    <div className="flex flex-col items-start gap-[18px]">
      <p className={`font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] uppercase leading-[1.15] tracking-[0.13px] text-[#F6F1E6] ${mobile ? 'text-[22px]' : 'whitespace-nowrap text-[26px]'}`}>{NEWSLETTER_TITLE}</p>
      <form
        onSubmit={submit}
        noValidate
        className={`flex items-center gap-[12px] rounded-[999px] bg-[#F6F1E6] py-[6px] pl-[22px] pr-[6px] transition-shadow duration-300 focus-within:shadow-[0_0_0_3px_#EE7438] ${mobile ? 'w-full' : 'w-[400px]'} ${state === 'error' ? 'shadow-[0_0_0_3px_#5E7D4F]' : ''}`}
      >
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (state !== 'idle') setState('idle')
          }}
          placeholder={state === 'done' ? 'Noté ici, aucun envoi.' : 'vous@email.fr'}
          aria-label="Adresse e-mail"
          className="min-w-0 flex-1 bg-transparent text-[16px] leading-[1.55] text-[#333333] outline-none placeholder:text-[#5C665C]"
        />
        <Button label={state === 'done' ? 'Noté' : 'Valider'} variant="tomato" type="submit" />
      </form>
      {state === 'error' && <p className="-mt-[8px] text-[14px] font-semibold text-[#EE7438]">Indiquez une adresse e-mail valide.</p>}
      <div className="flex gap-[16px]">
        {SOCIALS.map((s) => (
          <a key={s.label} href={s.href} aria-label={s.label} className="transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-[4px] hover:scale-110">
            <img src={s.icon} alt="" style={{ filter: 'brightness(0) invert(1)' }} className="size-[24px]" />
          </a>
        ))}
      </div>
    </div>
  )
}

/** Giant wordmark: letters rise one by one when in view (replays), hovered letter jumps. */
function Wordmark({ fontSize }: { fontSize: number }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.2)
  const reduced = useReducedMotion()
  const show = inView || reduced
  return (
    <div ref={ref} className="whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] uppercase leading-[0.86] text-[#5E7D4F]" style={{ fontSize }} aria-label={WORDMARK}>
      {WORDMARK.split('').map((ch, i) => (
        <span key={i} className="inline-block" aria-hidden>
          <span
            className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-[8%]"
            style={{
              transform: show ? undefined : 'translateY(70%)',
              opacity: show ? 1 : 0,
              transition: reduced ? 'none' : `transform 1000ms cubic-bezier(0.16,1,0.3,1) ${show ? i * 90 : 0}ms, opacity 700ms ease ${show ? i * 90 : 0}ms`,
            }}
          >
            <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-[10%] hover:-rotate-3">{ch}</span>
          </span>
        </span>
      ))}
    </div>
  )
}

function BottomBar({ mobile = false }: { mobile?: boolean }) {
  const year = new Date().getFullYear()
  return (
    <div className={`flex border-t border-[#F6F1E6] pt-[26px] font-['Poppins',sans-serif] text-[12px] font-medium uppercase leading-[1.3] tracking-[0.72px] text-[#F6F1E6] ${mobile ? 'flex-col gap-[10px]' : 'items-start justify-between whitespace-nowrap'}`}>
      <p>© {year} Lucie</p>
      <a href="/mentions-legales/" className="transition-colors hover:text-[#EE7438]">
        {LEGAL}
      </a>
      <a href="https://www.mangerbouger.fr/" className="transition-colors hover:text-[#EE7438]">
        {TAGLINE}
      </a>
    </div>
  )
}

function Desktop() {
  return (
    <Artboard height={737} className="bg-[#1A2F22]">
      <Reveal style={at(64, 88)}>
        <FooterLogo />
      </Reveal>
      <Reveal delay={100} style={at(64, 202, 280)}>
        <p className="text-[16px] leading-[1.55] text-[#F6F1E6]">{DESCRIPTION}</p>
      </Reveal>
      <div className="flex gap-[72px]" style={at(481, 88)}>
        <LinkColumns />
      </div>
      <Reveal delay={200} style={at(1024, 88, 400)}>
        <Newsletter />
      </Reveal>
      <div style={at(64, 308, 1312)}>
        <BottomBar />
      </div>
      <div className="overflow-hidden" style={at(64, 407, 1312, 330)}>
        <div style={at(1, 4)}>
          <Wordmark fontSize={490} />
        </div>
      </div>
    </Artboard>
  )
}

function Mobile() {
  const vw = useViewportWidth()
  const fs = ((vw - 40) * 490) / 1310
  return (
    <footer className="overflow-hidden bg-[#1A2F22] px-[20px] pt-[56px]">
      <Reveal>
        <div className="origin-top-left scale-[0.85]">
          <FooterLogo />
        </div>
      </Reveal>
      <Reveal delay={100} className="-mt-[8px]">
        <p className="max-w-[300px] text-[16px] leading-[1.55] text-[#F6F1E6]">{DESCRIPTION}</p>
      </Reveal>
      <div className="mt-[36px] grid grid-cols-3 gap-[12px]">
        <LinkColumns mobile />
      </div>
      <Reveal delay={150} className="mt-[40px]">
        <Newsletter mobile />
      </Reveal>
      <div className="mt-[40px]">
        <BottomBar mobile />
      </div>
      <div className="mt-[28px] overflow-hidden" style={{ height: fs * 0.7 }}>
        <Wordmark fontSize={fs} />
      </div>
    </footer>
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
