import React from "react"
import { MdDownload, MdEmail, MdLocationOn } from "react-icons/md"
import Reveal from "../ui/Reveal"
import { PROFILE } from "../../data/content"
import avatarImg from "../../images/avatar.webp"

const Hero = () => (
  <Reveal as="section" className="mb-10 text-center">
    <div className="home-hero-ring home-float mx-auto mb-5 h-32 w-32 rounded-full p-1.5 shadow-2xl sm:h-36 sm:w-36">
      <img
        src={avatarImg}
        alt="Shaunak Hawaldar portrait"
        width="132"
        height="132"
        className="h-full w-full rounded-full object-cover"
      />
    </div>
    <h1 className="home-grad-text m-0 text-[clamp(2.15rem,7vw,3.4rem)] font-extrabold leading-[1.08]">
      {PROFILE.name}
    </h1>
    <p className="mx-auto mt-2 max-w-2xl text-lg font-medium text-violet-100">
      {PROFILE.title}
    </p>
    <p className="mt-1 inline-flex items-center gap-1 text-sm text-white/75">
      <MdLocationOn aria-hidden="true" size={16} /> {PROFILE.location}
    </p>
    <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-white/85">
      Computer Engineering student building cloud-backed analytics, data pipelines, and
      production-style backend services — with Docker, CI/CD, and testing baked in.
    </p>

    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
      <a
        href="/resume.pdf"
        download="Shaunak_Hawaldar_Cloud_Analytics_Smart_Analytica.pdf"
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

    <dl className="mx-auto mt-8 grid max-w-lg grid-cols-3 gap-3" aria-label="Quick facts">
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
  </Reveal>
)

export default Hero
