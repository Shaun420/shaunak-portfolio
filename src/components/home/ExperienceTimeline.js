import React from "react"
import { MdWorkHistory, MdLocationOn } from "react-icons/md"
import Reveal from "../ui/Reveal"
import Tile from "../ui/Tile"
import { EXPERIENCE } from "../../data/content"

const ExperienceTimeline = () => (
  <Reveal className="mb-10">
    <Tile
      id="experience"
      icon={MdWorkHistory}
      title="Experience"
      subtitle="Internships across DevOps, backend, full-stack, and software development"
      headerAccent="linear-gradient(135deg,#059669,#0284c7)"
    >
      <ol className="relative m-0 list-none space-y-8 p-0 pl-2">
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-[7px] top-2 w-px bg-white/20"
        />
        {EXPERIENCE.map((job, i) => {
          const Icon = job.icon
          return (
            <li key={job.role + job.org} className="home-timeline-item relative pl-8">
              <span
                aria-hidden="true"
                className="home-timeline-dot absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-violet-200 bg-purple-500"
              />
              <Reveal delay={i * 60}>
                <article>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h3 className="m-0 inline-flex items-center gap-2 text-lg font-semibold text-white">
                      <Icon aria-hidden="true" size={20} className="shrink-0 text-violet-200" />
                      {job.role}
                    </h3>
                    <span className="text-sm font-medium tabular-nums text-violet-200">
                      {job.period}
                    </span>
                  </div>
                  <p className="m-0 mt-0.5 text-sm font-medium text-white/80">
                    {job.org}
                    {job.location && job.locationHref ? (
                      <a
                        href={job.locationHref}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${job.org} on Google Maps`}
                        className="inline-flex items-center gap-0.5 text-white/65 underline decoration-dotted underline-offset-2 transition-colors hover:text-white"
                      >
                        {" · "}
                        <MdLocationOn aria-hidden="true" size={14} /> {job.location}
                      </a>
                    ) : job.location ? (
                      <span className="inline-flex items-center gap-0.5 text-white/65">
                        {" · "}
                        <MdLocationOn aria-hidden="true" size={14} /> {job.location}
                      </span>
                    ) : null}
                  </p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed text-white/85 marker:text-violet-300">
                    {job.bullets.map(bullet => (
                      <li key={bullet.slice(0, 32)}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Tile>
  </Reveal>
)

export default ExperienceTimeline
