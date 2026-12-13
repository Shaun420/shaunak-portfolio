import React, { useEffect, useRef } from "react"

/** Scroll-reveal wrapper: fades/slides children in once when they enter the
 *  viewport. Transform + opacity only, stagger via `delay` (ms).
 *  Falls back to fully visible with no JS / prefers-reduced-motion (CSS). */
const Reveal = ({ children, delay = 0, className = "", as: Tag = "div", ...rest }) => {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    let done = false
    const reveal = () => {
      if (done) return
      done = true
      el.classList.add("is-visible")
      window.removeEventListener("scroll", checkPast)
    }
    // Fallback for instant jumps (anchor links / scrollbar drags): elements
    // scrolled past without ever intersecting still need to become visible.
    const checkPast = () => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) reveal()
    }
    if (typeof IntersectionObserver === "undefined") {
      reveal()
      return undefined
    }
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            reveal()
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    )
    observer.observe(el)
    window.addEventListener("scroll", checkPast, { passive: true })
    checkPast()
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", checkPast)
    }
  }, [])

  return (
    <Tag
      ref={ref}
      className={`home-reveal ${className}`}
      style={{ "--reveal-delay": `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export default Reveal
