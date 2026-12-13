import * as React from "react"
import Layout from "../components/layout"
import Seo from "../components/seo"
import Hero from "../components/home/Hero"
import { AboutTile, EducationTile } from "../components/home/AboutEducation"
import SkillsTiles from "../components/home/SkillsTiles"
import ExperienceTimeline from "../components/home/ExperienceTimeline"
import ProjectsTiles from "../components/home/ProjectsTiles"
import {
  CertificationsTile,
  ContactTile,
} from "../components/home/CertificationsContact"
import GamesSection from "../components/games/GamesSection"
import "../components/home/home.css"
import "../components/index.module.css"

/**
 * Homepage — modular composition. All copy, skills, experience, projects and
 * certifications live in src/data/content.js (aligned to the updated resume
 * PDF); tiles are data-driven and rendered by src/components/home/*.
 */
const IndexPage = () => (
  <Layout>
    <Hero />
    <div className="mb-10 grid gap-5 md:grid-cols-2">
      <AboutTile />
      <EducationTile />
    </div>
    <SkillsTiles />
    <ExperienceTimeline />
    <ProjectsTiles />
    <div className="mb-10 grid gap-5 md:grid-cols-2">
      <CertificationsTile />
      <ContactTile />
    </div>
    <GamesSection />
  </Layout>
)

export const Head = () => <Seo title="Home" />

export default IndexPage
