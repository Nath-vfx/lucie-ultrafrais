/**
 * Skewer list — menu section
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 * Interactions: hovering a skewer shows it on the photo tag; the price pill rolls to "Add" and a click
 * adds two sticks to the bag (window event `hibana:cart`, read by the navbar); "See the full menu" opens
 * the full menu sheet.
 */
import { useState, useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import stores from '@/content-import/stores.json'
const FONT_URL = 'https://use.typekit.net/ron0bxd.css'
const FONT_URL_TEXT = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700&family=Poppins:wght@400;600;700&display=swap'
const MENU_IMAGE = '/media/menu-repas.webp'
const FLAME_ICON = '/media/icons/icon-flame-light.svg'

type Item = { name: string; price: string; description: string }
const SKEWERS: Item[] = [
  { name: 'Salades', price: 'En cabane', description: 'Prêt à manger.' },
  { name: 'Pokebowls', price: 'En cabane', description: 'Prêt à manger.' },
  { name: 'Sushis', price: 'En cabane', description: 'Prêt à manger.' },
  { name: 'Plats chauds', price: 'En cabane', description: 'Prêt à manger.' },
  { name: 'Encas salés', price: 'En cabane', description: 'Prêt à manger.' },
  { name: 'Encas sucrés', price: 'En cabane', description: 'Prêt à manger.' },
  { name: 'Plats familiaux', price: 'En cabane', description: 'Prêt à manger.' },
  { name: 'Boissons', price: 'En cabane', description: 'Prêt à manger.' },
]
const FULL_MENU: { title: string; items: Item[] }[] = [
  {
    title: 'Nos cabanes',
    items: stores.map((s) => ({ name: s.title, price: 'En cabane', description: s.address.replace(/<br\s*\/?>/gi, ', ') })),
  },
]
const HEADLINE = ['Les', 'familles']
const DESCRIPTION = 'Prêt à manger, partout et à tout moment.'
const DEFAULT_TAG = 'En cabane'

export default function SkewerList() {
  return (
    <div id="menu">
      <Responsive desktop={<Desktop />} mobile={<Mobile />} />
    </div>
  )
}

function addToBag(item: Item) {
  window.dispatchEvent(new CustomEvent('hibana:cart', { detail: { qty: 1, item: item.name } }))
}

function MenuRow({ item, onHover, mobile = false }: { item: Item; onHover?: (i: Item | null) => void; mobile?: boolean }) {
  const [added, setAdded] = useState(false)
  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(false), 1400)
    return () => clearTimeout(t)
  }, [added])
  return (
    <div
      className="group relative flex w-full flex-col gap-[8px] border-b-2 border-[#5E7D4F] pb-[22px]"
      onMouseEnter={() => onHover?.(item)}
      onMouseLeave={() => onHover?.(null)}
    >
      <span className="pointer-events-none absolute bottom-[-2px] left-0 h-[2px] w-full origin-left scale-x-0 bg-[#21492C] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
      <div className="flex w-full items-center justify-between gap-[12px]">
        <p className={`font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] uppercase leading-[1.15] tracking-[0.13px] text-[#5E7D4F] transition-[transform,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[8px] group-hover:text-[#21492C] ${mobile ? 'text-[22px]' : 'whitespace-nowrap text-[26px]'}`}>
          {item.name}
        </p>
        <button
          type="button"
          onClick={() => {
            addToBag(item)
            setAdded(true)
          }}
          aria-label={`Ajouter ${item.name}`}
          className="relative shrink-0 overflow-hidden rounded-[8px] bg-[#5E7D4F] px-[12px] py-[6px] transition-[background-color,transform] duration-300 group-hover:bg-[#21492C] active:scale-90"
        >
          <span className={`grid font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] uppercase leading-[1.15] tracking-[0.13px] text-white ${mobile ? 'text-[22px]' : 'text-[26px]'}`}>
            <span className="col-start-1 row-start-1 text-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[130%]">{item.price}</span>
            <span className="col-start-1 row-start-1 translate-y-[130%] text-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0">{added ? '✓' : 'Ajouter'}</span>
          </span>
        </button>
      </div>
      <p className={`leading-[1.55] text-[#5C665C] ${mobile ? 'text-[15px]' : 'text-[16px]'}`}>{item.description}</p>
    </div>
  )
}

function MenuPhoto({ tag, className = '', style }: { tag: string; className?: string; style?: CSSProperties }) {
  const [hover, setHover] = useState(false)
  return (
    <div
      className={`relative overflow-hidden shadow-[0px_10px_0px_0px_#5E7D4F] ${className}`}
      style={{ ...style, transform: hover ? 'rotate(0deg) scale(1.02)' : 'rotate(3deg)', transition: 'transform 700ms cubic-bezier(0.34,1.56,0.64,1)' }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img
        src={MENU_IMAGE}
        alt="Repas ultrafrais Lucie"
        className="absolute inset-0 size-full object-cover"
        style={{ transform: hover ? 'scale(1.08)' : 'scale(1)', transition: 'transform 1200ms cubic-bezier(0.16,1,0.3,1)' }}
      />
      <div className="relative pl-[20px] pt-[20px]">
        <TagPop label={tag} />
      </div>
    </div>
  )
}

/** Flame tag that pops every time its label changes (follows the hovered skewer). */
function TagPop({ label }: { label: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    ref.current?.animate([{ transform: 'translateY(8px) scale(0.9)', opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(0.34,1.56,0.64,1)' })
  }, [label])
  return (
    <span ref={ref} className="inline-block">
      <FlameTag label={label} />
    </span>
  )
}

function FullMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', k)
      document.body.style.overflow = prev
    }
  }, [open, onClose])
  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-[#333333]/60 md:items-center"
      style={{ opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none', transition: 'opacity 300ms ease' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Nos cabanes"
    >
      <div
        className="max-h-[88vh] w-full max-w-[880px] overflow-y-auto rounded-t-[24px] bg-[#F6F1E6] p-[24px] shadow-[0_8px_0_#21492C] md:rounded-[24px] md:p-[40px]"
        style={{ transform: open ? 'none' : 'translateY(40px) scale(0.97)', transition: 'transform 500ms cubic-bezier(0.16,1,0.3,1)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-[16px]">
          <p className="font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[44px] uppercase leading-none text-[#5E7D4F] md:text-[64px]">Nos cabanes</p>
          <button type="button" onClick={onClose} aria-label="Fermer" className="size-[44px] shrink-0 rounded-full bg-[#5E7D4F] font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[20px] text-white shadow-[0_4px_0_#21492C] transition-transform hover:rotate-90">
            ✕
          </button>
        </div>
        <p className="mt-[8px] text-[15px] leading-[1.5] text-[#5C665C]">Toutes les cabanes Lucie, avec leur adresse.</p>
        {FULL_MENU.map((g) => (
          <div key={g.title} className="mt-[28px]">
            <div className="mb-[14px]">
              <FlameTag label={g.title} />
            </div>
            <div className="grid gap-x-[40px] gap-y-[20px] md:grid-cols-2">
              {g.items.map((it) => (
                <MenuRow key={`${it.name}-${it.description}`} item={it} mobile />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Desktop() {
  const [hovered, setHovered] = useState<Item | null>(null)
  const [open, setOpen] = useState(false)
  const tag = hovered ? `${hovered.name} · ${hovered.price}` : DEFAULT_TAG
  return (
    <>
      <Artboard height={1028} className="bg-[#F6F1E6]">
        <div style={at(64, 110, 600)}>
          <SplitHeading lines={HEADLINE} className="whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[92px] uppercase leading-none text-[#5E7D4F]" />
        </div>
        <Reveal delay={200} style={at(936, 127, 440)}>
          <p className="text-[19px] leading-[1.5] text-[#333333]">{DESCRIPTION}</p>
        </Reveal>
        <Reveal delay={320} style={at(936, 234)}>
          <div className="pb-[6px]">
            <Button label="Nos cabanes" variant="maroon" onClick={() => setOpen(true)} />
          </div>
        </Reveal>
        <Reveal delay={100} y={80} className="flex items-center justify-center" style={at(40.79, 388, 426.67, 540.22)}>
          <MenuPhoto tag={tag} className="h-[520px] w-[400px]" />
        </Reveal>
        <div className="flex gap-[48px]" style={at(556, 358, 820)}>
          {[SKEWERS.slice(0, 4), SKEWERS.slice(4)].map((col, ci) => (
            <div key={ci} className="flex w-[386px] flex-col gap-[26px]">
              {col.map((it, i) => (
                <Reveal key={it.name} delay={ci * 120 + i * 100} y={40}>
                  <MenuRow item={it} onHover={setHovered} />
                </Reveal>
              ))}
            </div>
          ))}
        </div>
      </Artboard>
      <FullMenu open={open} onClose={() => setOpen(false)} />
    </>
  )
}

function Mobile() {
  const [hovered, setHovered] = useState<Item | null>(null)
  const [open, setOpen] = useState(false)
  const tag = hovered ? `${hovered.name} · ${hovered.price}` : DEFAULT_TAG
  return (
    <section className="bg-[#F6F1E6] px-[20px] pb-[72px] pt-[64px]">
      <SplitHeading lines={HEADLINE} className="font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[clamp(48px,14vw,80px)] uppercase leading-none text-[#5E7D4F]" />
      <Reveal delay={150} className="mt-[18px]">
        <p className="text-[17px] leading-[1.5] text-[#333333]">{DESCRIPTION}</p>
      </Reveal>
      <Reveal delay={250} className="mt-[22px]">
        <div className="pb-[6px]">
          <Button label="Nos cabanes" variant="maroon" size="sm" onClick={() => setOpen(true)} />
        </div>
      </Reveal>
      <Reveal delay={100} className="mt-[40px] px-[6px]">
        <MenuPhoto tag={tag} className="aspect-[400/520] w-full" />
      </Reveal>
      <div className="mt-[48px] flex flex-col gap-[22px]">
        {SKEWERS.map((it, i) => (
          <Reveal key={it.name} delay={(i % 2) * 80} y={32}>
            <MenuRow item={it} onHover={setHovered} mobile />
          </Reveal>
        ))}
      </div>
      <FullMenu open={open} onClose={() => setOpen(false)} />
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

/** Small tomato pill with a flame icon. */
function FlameTag({ label, className = '' }: { label: string; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-[8px] rounded-[999px] bg-[#5E7D4F] px-[14px] py-[8px] ${className}`}>
      <img src={FLAME_ICON} alt="" className="size-[14.88px]" />
      <span className="whitespace-nowrap font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[13px] uppercase leading-[1.2] tracking-[0.78px] text-white">{label}</span>
    </span>
  )
}
