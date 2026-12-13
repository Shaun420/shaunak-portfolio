import React from "react"
import { MdBuild } from "react-icons/md"
import Reveal from "../ui/Reveal"
import Tile from "../ui/Tile"
import { SKILL_CATEGORIES } from "../../data/content"

const ACCENTS = [
  "linear-gradient(135deg,#8b5cf6,#d946ef)",
  "linear-gradient(135deg,#059669,#0d9488)",
  "linear-gradient(135deg,#0284c7,#2563eb)",
  "linear-gradient(135deg,#d97706,#ea580c)",
  "linear-gradient(135deg,#db2777,#9333ea)",
]

const SkillsTiles = () => (
  <section id="skills" aria-label="Skills" className="mb-10 scroll-mt-28">
    <Reveal>
      <div className="mb-5 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-md"
          style={{ background: "linear-gradient(135deg,#8b5cf6,#d946ef)" }}
        >
          <MdBuild size={22} />
        </span>
        <h2 className="m-0 text-2xl font-bold text-white">Technical Skills</h2>
      </div>
    </Reveal>
    <div className="grid gap-5 sm:grid-cols-2">
      {SKILL_CATEGORIES.map((cat, i) => {
        const Icon = cat.icon
        return (
          <Reveal
            key={cat.title}
            delay={(i % 2) * 60}
            className={cat.wide ? "sm:col-span-2" : ""}
          >
            <Tile icon={Icon} title={cat.title} headerAccent={ACCENTS[i]} className="h-full">
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0" aria-label={`${cat.title} skills`}>
                {cat.tags.map(tag => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium text-white/90"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </Tile>
          </Reveal>
        )
      })}
    </div>
  </section>
)

export default SkillsTiles
