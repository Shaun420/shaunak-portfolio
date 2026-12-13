import { readFileSync, existsSync } from "node:fs"
import { createHash } from "node:crypto"

// Canonical resume lives at static/resume.pdf (Gatsby copies static/ ->
// public/ on build). This script verifies the built copy matches.
const SRC = "static/resume.pdf"
const OUT = "public/resume.pdf"

const md5 = buf => createHash("md5").update(buf).digest("hex")

const srcBuf = readFileSync(SRC)
console.log(`canonical ${SRC} md5: ${md5(srcBuf)}`)

if (!existsSync(OUT)) {
  console.log(`${OUT} not built yet — run: npm run build`)
  process.exit(0)
}

const outBuf = readFileSync(OUT)
console.log(`built      ${OUT} md5: ${md5(outBuf)}`)
if (md5(srcBuf) !== md5(outBuf)) {
  console.error("MISMATCH: built resume differs from static/resume.pdf — rebuild")
  process.exit(1)
}
console.log("OK: built resume matches static/resume.pdf")
