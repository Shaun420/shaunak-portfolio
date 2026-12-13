import React from "react"
import { MdFolderOpen } from "react-icons/md"
import Reveal from "../ui/Reveal"
import { PROJECTS } from "../../data/content"

const ProjectsTiles = () => (
  <section id="projects" aria-label="Projects" className="mb-10 scroll-mt-28">
    <Reveal>
      <div className="mb-5 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-md"
          style={{ background: "linear-gradient(135deg,#d97706,#db2777)" }}
        >
          <MdFolderOpen size={22} />
        </span>
        <h2 className="m-0 text-2xl font-bold text-white">Projects</h2>
      </div>
    </Reveal>

    <div className="grid gap-5 md:grid-cols-2">
      {PROJECTS.map((project, i) => {
        const Icon = project.icon
        return (
          <Reveal key={project.id} delay={(i % 2) * 60} className={project.wide ? "md:col-span-2" : ""}>
            <article className="home-tile h-full overflow-hidden rounded-2xl border border-white/20 bg-black/25 shadow-lg backdrop-blur-md">
              <div
                className="home-project-header flex h-28 items-end justify-between p-5"
                style={{ background: project.gradient }}
                aria-hidden="true"
              >
                <Icon size={52} className="text-white/90 drop-shadow-lg" />
                <span className="rounded-full bg-black/35 px-3 py-1 text-xs font-semibold tabular-nums text-white backdrop-blur-sm">
                  {project.period}
                </span>
              </div>
              <div className="p-6">
                <h3 className="m-0 text-lg font-bold leading-snug text-white">{project.title}</h3>
                <ul
                  className="m-0 mt-2 flex list-none flex-wrap gap-1.5 p-0"
                  aria-label="Technologies used"
                >
                  {project.tech.map(tag => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white/85"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-white/85 marker:text-violet-300">
                  {project.bullets.map(bullet => (
                    <li key={bullet.slice(0, 32)}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        )
      })}
    </div>
  </section>
)

export default ProjectsTiles
