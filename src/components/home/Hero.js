import React, { useState } from "react"
import {
  MdArrowForward,
  MdCheckCircle,
  MdCloud,
  MdDownload,
  MdEmail,
  MdLocationOn,
  MdRocketLaunch,
  MdStorage,
  MdTerminal,
  MdWork,
} from "react-icons/md"
import Reveal from "../ui/Reveal"
import {
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  SOCIALS,
} from "../../data/content"
import avatarImg from "../../images/avatar.webp"

const SNAPSHOT_TABS = [
  { id: "now", label: "Now", icon: MdWork },
  { id: "stack", label: "Stack", icon: MdCloud },
  { id: "featured", label: "Featured", icon: MdStorage },
]

const WORKFLOW_STEPS = ["Commit", "Test", "Build", "Deploy"]

const Hero = () => {
  const [activeTab, setActiveTab] = useState("now")

  const currentRole = EXPERIENCE[0]
  const featuredProject = PROJECTS[0]
  const FeaturedIcon = featuredProject.icon
  const cloudStack =
    SKILL_CATEGORIES.find(category => category.title === "Cloud Tools")?.tags || []
  const languageStack =
    SKILL_CATEGORIES.find(category => category.title === "Languages")?.tags || []
  const socialLinks = SOCIALS.filter(social =>
    ["GitHub", "LinkedIn"].includes(social.name)
  )

  return (
    <Reveal as="section" className="relative mb-10 overflow-hidden text-center lg:mb-14 lg:text-left">
      <span className="home-hero-glow home-hero-glow-left" aria-hidden="true" />
      <span className="home-hero-glow home-hero-glow-right" aria-hidden="true" />

      <div className="relative z-[1] grid items-center gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(370px,0.98fr)] xl:gap-10">
        <div>
          <div className="home-hero-ring home-float mx-auto mb-5 h-32 w-32 rounded-full p-1.5 shadow-2xl sm:h-36 sm:w-36 lg:mx-0">
      <img
        src={avatarImg}
        alt="Shaunak Hawaldar portrait"
        width="132"
        height="132"
        className="h-full w-full rounded-full object-cover"
      />
    </div>
    <h1 className="home-grad-text m-0 text-balance text-[clamp(2.15rem,7vw,3.4rem)] font-extrabold leading-[1.08]">
      {PROFILE.name}
    </h1>
    <p className="mt-2 text-lg font-medium text-violet-100 sm:text-xl">
      {PROFILE.title}
    </p>
    <p className="mt-1 inline-flex items-center gap-1 text-sm text-white/75">
      <MdLocationOn aria-hidden="true" size={16} /> {PROFILE.location}
    </p>
    <p className="mx-auto mt-5 max-w-xl leading-relaxed text-white/85 lg:mx-0 sm:text-lg">
      Computer Engineering student and DevOps trainee building cloud-backed services
      and data pipelines — with Docker, CI/CD, monitoring, and testing baked in.
    </p>

    <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
      <a
        href="/resume.pdf"
        download="Shaunak_Hawaldar_Cloud_DevOps_Engineer.pdf"
        className="home-pressable inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-2.5 font-semibold text-purple-900 shadow-lg"
      >
        <MdDownload aria-hidden="true" size={20} /> Download Resume
      </a>
      <a
        href="#contact"
        className="home-pressable inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-2.5 font-semibold text-white backdrop-blur-sm"
      >
        <MdEmail aria-hidden="true" size={20} /> Contact Me
      </a>
    </div>

    <dl className="mx-auto mt-8 grid max-w-xl grid-cols-3 gap-3 lg:mx-0" aria-label="Quick facts">
      {PROFILE.stats.map(stat => (
        <div
          key={stat.label}
          className="rounded-2xl border border-white/20 bg-black/25 px-3 py-3 backdrop-blur-md"
        >
          <dd className="m-0 text-xl font-extrabold tabular-nums text-white sm:text-2xl">{stat.value}</dd>
          <dt className="mt-0.5 text-xs font-medium uppercase tracking-wide text-white/70">
            {stat.label}
          </dt>
        </div>
      ))}
    </dl>
        </div>

        <aside
          aria-label="DevOps snapshot"
          className="home-hero-panel relative mt-2 hidden w-full overflow-hidden rounded-[1.75rem] border border-white/20 text-left shadow-2xl backdrop-blur-xl lg:mt-0 lg:block"
        >
          <span
            className="pointer-events-none absolute -right-20 -top-24 h-52 w-52 rounded-full bg-fuchsia-500/25 blur-3xl"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -bottom-24 -left-16 h-48 w-48 rounded-full bg-sky-400/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative border-b border-white/10 px-5 pb-4 pt-5 sm:px-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                <span className="inline-flex min-w-0 items-center gap-2 font-mono text-sm text-violet-100">
                  <MdTerminal aria-hidden="true" size={18} className="shrink-0" />
                  <span className="truncate">devops.snapshot</span>
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                {socialLinks.map(social => {
                  const SocialIcon = social.icon
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Shaunak on ${social.name}`}
                      className="home-pressable inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white"
                    >
                      <SocialIcon aria-hidden="true" size={19} />
                    </a>
                  )
                })}
              </div>
            </div>

            <div
              role="tablist"
              aria-label="DevOps snapshot views"
              className="mt-4 grid grid-cols-3 gap-1 rounded-full border border-white/10 bg-black/25 p-1"
            >
              {SNAPSHOT_TABS.map(tab => {
                const TabIcon = tab.icon
                const selected = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`hero-snapshot-tab-${tab.id}`}
                    aria-selected={selected}
                    aria-controls={`hero-snapshot-panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-3 text-sm font-semibold transition-colors ${
                      selected
                        ? "bg-white text-purple-950 shadow"
                        : "text-white/75 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <TabIcon aria-hidden="true" size={17} />
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div
            key={activeTab}
            role="tabpanel"
            id={`hero-snapshot-panel-${activeTab}`}
            aria-labelledby={`hero-snapshot-tab-${activeTab}`}
            className="home-panel-swap relative min-h-[242px] px-5 py-5 sm:px-6"
          >
            {activeTab === "now" && (
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-400/20 text-violet-100">
                      <MdWork aria-hidden="true" size={22} />
                    </span>
                    <div>
                      <h2 className="m-0 text-lg font-bold leading-snug text-white">
                        {currentRole.role}
                      </h2>
                      <p className="m-0 text-sm text-violet-100/85">{currentRole.org}</p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-200/25 bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-100">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
                    </span>
                    In role
                  </span>
                </div>

                <p className="mb-0 mt-4 inline-flex items-center gap-1.5 text-sm text-white/70">
                  <MdLocationOn aria-hidden="true" size={16} />{" "}
                  {currentRole.locationHref ? (
                    <a
                      href={currentRole.locationHref}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${currentRole.org} on Google Maps`}
                      className="underline decoration-dotted underline-offset-2 transition-colors hover:text-white"
                    >
                      {currentRole.location}
                    </a>
                  ) : (
                    currentRole.location
                  )}{" "}
                  · {currentRole.period}
                </p>
                <ul className="mb-0 mt-3 space-y-2 pl-0 text-sm leading-relaxed text-white/85">
                  {currentRole.bullets.slice(0, 2).map(bullet => (
                    <li key={bullet} className="flex gap-2">
                      <MdCheckCircle
                        aria-hidden="true"
                        size={17}
                        className="mt-0.5 shrink-0 text-violet-200"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#experience"
                  className="home-pressable mt-4 inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-violet-100 hover:text-white"
                >
                  View experience <MdArrowForward aria-hidden="true" size={18} />
                </a>
              </div>
            )}

            {activeTab === "stack" && (
              <div>
                <h2 className="m-0 text-lg font-bold text-white">Cloud & DevOps stack</h2>
                <p className="mb-0 mt-1 text-sm text-white/65">
                  The tools behind the deployments, services, and automation below.
                </p>
                <div className="mt-4 flex flex-wrap gap-2" aria-label="Cloud and DevOps tools">
                  {cloudStack.map(tool => (
                    <span
                      key={tool}
                      className="rounded-full border border-violet-200/25 bg-violet-300/15 px-3 py-1.5 text-sm font-medium text-white"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2" aria-label="Programming languages">
                  {languageStack.map(tool => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm text-white/85"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <a
                  href="#skills"
                  className="home-pressable mt-4 inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-violet-100 hover:text-white"
                >
                  Explore all skills <MdArrowForward aria-hidden="true" size={18} />
                </a>
              </div>
            )}

            {activeTab === "featured" && (
              <div>
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-fuchsia-300/20 text-fuchsia-100">
                    <FeaturedIcon aria-hidden="true" size={22} />
                  </span>
                  <div className="min-w-0">
                    <h2 className="m-0 text-lg font-bold leading-snug text-white">
                      {featuredProject.title}
                    </h2>
                    <p className="mb-0 mt-1 text-sm text-violet-100/85">
                      {featuredProject.period}
                    </p>
                  </div>
                </div>
                <p className="mb-0 mt-4 line-clamp-3 text-sm leading-relaxed text-white/85">
                  {featuredProject.bullets[0]}
                </p>
                <div className="mt-3 flex flex-wrap gap-2" aria-label="Featured project technologies">
                  {featuredProject.tech.slice(0, 5).map(tool => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/85"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <a
                  href="#projects"
                  className="home-pressable mt-3 inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-violet-100 hover:text-white"
                >
                  View featured work <MdArrowForward aria-hidden="true" size={18} />
                </a>
              </div>
            )}
          </div>

          <div className="relative border-t border-white/10 px-5 py-4 sm:px-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-violet-100/85">
                <MdRocketLaunch aria-hidden="true" size={16} /> Deployment workflow
              </span>
              <span className="font-mono text-xs text-white/50">CI/CD</span>
            </div>
            <div className="relative grid grid-cols-4 text-center">
              <span
                className="home-workflow-line absolute left-[12%] right-[12%] top-3 h-px bg-gradient-to-r from-violet-300 via-fuchsia-300 to-sky-300"
                aria-hidden="true"
              />
              {WORKFLOW_STEPS.map((step, index) => (
                <div key={step} className="relative">
                  <span className="relative z-[1] mx-auto flex h-6 w-6 items-center justify-center rounded-full border border-violet-200/40 bg-[#2b1052] text-[11px] font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="mt-1.5 block text-[11px] font-semibold uppercase tracking-wide text-white/70">
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </Reveal>
  )
}

export default Hero
