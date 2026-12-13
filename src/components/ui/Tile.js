import React from "react"

/** Glass tile primitive: dark translucent surface over the site gradient,
 *  optional icon + title header, hover lift. Compose with Reveal for entry. */
const Tile = ({ id, icon: Icon, title, subtitle, children, className = "", headerAccent }) => (
  <section
    id={id}
    aria-label={title}
    className={`home-tile scroll-mt-28 rounded-2xl border border-white/20 bg-black/25 p-5 shadow-lg sm:p-6 backdrop-blur-md ${className}`}
  >
    {(title || Icon) && (
      <header className="mb-4 flex items-start gap-3">
        {Icon && (
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-md"
            style={{ background: headerAccent || "linear-gradient(135deg,#8b5cf6,#d946ef)" }}
          >
            <Icon size={22} />
          </span>
        )}
        <div className="min-w-0">
          {title && <h2 className="m-0 text-xl font-bold leading-tight text-white">{title}</h2>}
          {subtitle && <p className="m-0 mt-1 text-sm text-white/70">{subtitle}</p>}
        </div>
      </header>
    )}
    {children}
  </section>
)

export default Tile
