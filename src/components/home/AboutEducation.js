import React from "react"
import { MdPerson, MdSchool } from "react-icons/md"
import Reveal from "../ui/Reveal"
import Tile from "../ui/Tile"
import { PROFILE, EDUCATION } from "../../data/content"

export const AboutTile = () => (
  <Reveal delay={0}>
    <Tile id="about" icon={MdPerson} title="About Me" className="h-full">
      <p className="m-0 leading-relaxed text-white/85">{PROFILE.summary}</p>
    </Tile>
  </Reveal>
)

export const EducationTile = () => (
  <Reveal delay={80}>
    <Tile
      id="education"
      icon={MdSchool}
      title="Education"
      headerAccent="linear-gradient(135deg,#0284c7,#2563eb)"
      className="h-full"
    >
      <ul className="m-0 list-none space-y-4 p-0">
        {EDUCATION.map(entry => (
          <li key={entry.degree} className="border-l-2 border-sky-300/40 pl-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <h3 className="m-0 text-base font-semibold text-white">{entry.degree}</h3>
              <span className="text-sm font-medium tabular-nums text-sky-200">{entry.period}</span>
            </div>
            <p className="m-0 mt-0.5 text-sm text-white/75">{entry.school}</p>
            <p className="m-0 mt-0.5 text-sm font-medium text-white/85">{entry.detail}</p>
          </li>
        ))}
      </ul>
    </Tile>
  </Reveal>
)
