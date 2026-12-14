import * as React from "react"
import { Link } from "gatsby"
import { MdClose, MdMenu, MdTerminal } from "react-icons/md"
import "../components/home/home.css"

const LINKS = [
  { label: "Home", href: "/", id: null },
  { label: "About Me", href: "/#about", id: "about" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Contact Me", href: "/#contact", id: "contact" },
]

const SECTION_IDS = ["about", "skills", "experience", "projects", "contact"]

/**
 * Floating glass pill header (modern portfolio-template pattern):
 * sticky with backdrop blur, shrinks on scroll, scrollspy highlights the
 * section in view, links collapse to a hamburger panel below md.
 */
const Header = () => {
  const [open, setOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const [active, setActive] = React.useState(null)

  // Scroll listener drives both the shrink-on-scroll state and the
  // scrollspy. Position math (not IntersectionObserver) so smooth
  // anchor jumps and instant jumps resolve identically. Runs
  // synchronously on scroll/hashchange — no rAF throttle, which can
  // stall indefinitely in background/occluded tabs. SECTION_IDS must
  // be in document order (about -> skills -> experience -> ...) or a
  // later-checked section overwrites the correct active state.
  React.useEffect(() => {
    const update = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      if (y < 180) {
        setActive(null)
        return
      }
      const probe = y + window.innerHeight * 0.4
      let current = null
      SECTION_IDS.forEach(id => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top + y <= probe) current = id
      })
      setActive(current)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("hashchange", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("hashchange", update)
    }
  }, [])

  React.useEffect(() => {
    const onKey = event => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const linkClass = id =>
    `rounded-full whitespace-nowrap px-3.5 py-2 text-[15px] font-medium no-underline transition-colors duration-200 lg:px-4 ${
      active === id
        ? "bg-white/25 text-white"
        : "text-white/85 hover:bg-white/15 hover:text-white"
    }`

  const renderLink = (link, onNavigate) => {
    const current =
      link.id === null ? (active === null ? "page" : undefined) : active === link.id ? "location" : undefined
    if (link.id === null) {
      return (
        <Link key={link.label} to="/" className={linkClass(null)} aria-current={current} onClick={onNavigate}>
          {link.label}
        </Link>
      )
    }
    return (
      <a
        key={link.label}
        href={link.href}
        rel="external"
        className={linkClass(link.id)}
        aria-current={current}
        onClick={onNavigate}
      >
        {link.label}
      </a>
    )
  }

  return (
    <header
      className="site-header sticky top-0 z-50 px-3 sm:px-5"
      style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
    >
      <div
        className={`relative mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-2xl border border-white/25 bg-[#1d0b33]/90 shadow-xl backdrop-blur-md transition-[padding,background-color] duration-300 lg:bg-black/35 ${
          scrolled ? "px-3 py-2 sm:px-4 lg:py-1.5" : "px-3 py-2 sm:px-4 lg:py-2.5"
        }`}
      >
        <Link
          to="/"
          className="home-pressable flex min-h-[44px] min-w-0 items-center gap-2.5 no-underline"
          aria-label="Shaunak Hawaldar — home"
          onClick={() => setOpen(false)}
        >
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg ring-1 ring-white/30"
            aria-hidden="true"
          >
            <MdTerminal size={18} />
          </span>
          <span className="hidden leading-none min-[360px]:block" aria-hidden="true">
            <span className="block whitespace-nowrap text-[15px] font-bold tracking-tight text-white">
              shaunak<span className="text-fuchsia-300">.devops</span>
            </span>
            <span className="mt-1.5 block whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.24em] text-white/55">
              Cloud • DevOps
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {LINKS.map(link => renderLink(link))}
        </nav>

        <button
          type="button"
          className="home-pressable inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(value => !value)}
        >
          {open ? <MdClose size={24} /> : <MdMenu size={24} />}
        </button>

        {open && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="absolute inset-x-0 top-full z-50 mt-2 rounded-2xl border border-white/25 bg-[#2a1245]/95 p-2 shadow-2xl backdrop-blur-md lg:hidden"
          >
            <ul className="m-0 list-none space-y-1 p-0">
              {LINKS.map(link => (
                <li key={link.label}>
                  <span className="block [&>*]:flex [&>*]:min-h-[48px] [&>*]:items-center [&>*]:rounded-xl [&>*]:px-4">
                    {renderLink(link, () => setOpen(false))}
                  </span>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header
