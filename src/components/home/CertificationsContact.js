import React from "react"
import { MdEmojiEvents, MdPeople } from "react-icons/md"
import Reveal from "../ui/Reveal"
import Tile from "../ui/Tile"
import { CERTIFICATIONS, SOCIALS } from "../../data/content"

export const CertificationsTile = () => (
  <Reveal delay={0}>
    <Tile
      icon={MdEmojiEvents}
      title="Certifications"
      headerAccent="linear-gradient(135deg,#d97706,#d946ef)"
      className="h-full"
    >
      <ul className="m-0 list-none space-y-4 p-0">
        {CERTIFICATIONS.map(cert => {
          const Icon = cert.icon
          return (
            <li key={cert.text} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-400/20 text-amber-200"
              >
                <Icon size={18} />
              </span>
              <p className="m-0 leading-relaxed text-white/85">{cert.text}</p>
            </li>
          )
        })}
      </ul>
    </Tile>
  </Reveal>
)

export const ContactTile = () => (
  <Reveal delay={80}>
    <Tile
      id="contact"
      icon={MdPeople}
      title="Find Me Here"
      subtitle="Reach out — or browse the code behind these projects"
      headerAccent="linear-gradient(135deg,#059669,#65a30d)"
      className="h-full"
    >
      <ul className="m-0 list-none space-y-2 p-0">
        {SOCIALS.map(social => {
          const Icon = social.icon
          const external = social.href.startsWith("http")
          return (
            <li key={social.name}>
              <a
                href={social.href}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="home-pressable flex min-h-[48px] items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-3 py-2"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white"
                >
                  <Icon size={20} />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-white">{social.name}</span>
                  <span className="block truncate text-sm text-white/70">
                    {social.description}
                  </span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </Tile>
  </Reveal>
)
