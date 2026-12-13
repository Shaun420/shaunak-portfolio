import { readFileSync, writeFileSync } from "node:fs"
import { createHash } from "node:crypto"

const SRC = "Shaunak_Hawaldar_Cloud_Analytics_Smart_Analytica.pdf"
const DST = "static/resume.pdf"

const md5 = buf => createHash("md5").update(buf).digest("hex")

const srcBuf = readFileSync(SRC)
writeFileSync(DST, srcBuf)
const dstBuf = readFileSync(DST)

console.log(`synced ${SRC} -> ${DST}`)
console.log(`src md5: ${md5(srcBuf)}`)
console.log(`dst md5: ${md5(dstBuf)}`)
if (md5(srcBuf) !== md5(dstBuf)) {
  console.error("MISMATCH: copied file differs from source")
  process.exit(1)
}
console.log("OK: hashes match")
