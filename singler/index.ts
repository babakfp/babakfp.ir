import fs from "node:fs"
import path from "node:path"

const buildDir = path.join(process.cwd(), "../build")
const entryFile = path.join(buildDir, "index.html")
const outputFile = path.join(buildDir, "single-index.html")

const MIME_TYPES = {
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    gif: "image/gif",
    webp: "image/webp",
    svg: "image/svg+xml",
    ico: "image/x-icon",
    woff2: "font/woff2",
    woff: "font/woff",
    ttf: "font/ttf",
    mp3: "audio/mpeg",
    mp4: "video/mp4",
} as const

const extensions = Object.keys(MIME_TYPES).join(",")
const globQuery = `**/*.{${extensions}}`

let html = fs.readFileSync(entryFile, "utf8")

fs.globSync(globQuery, { cwd: buildDir }).map((relativeAssetPath) => {
    relativeAssetPath = relativeAssetPath.split("\\").join("/") // unix style path
    const absoluteAssetPath = path.join(buildDir, relativeAssetPath)
    const dataUri = getBase64DataUri(absoluteAssetPath)
    html = html.replaceAll(`/${relativeAssetPath}`, dataUri)
})

fs.writeFileSync(outputFile, html, "utf-8")
console.log(`\n🎉 Success! Standalone app built at: ${outputFile}`)

function getBase64DataUri(resolvedPath: string) {
    const ext = path.extname(resolvedPath).slice(1).toLowerCase()
    // @ts-expect-error
    const mime = MIME_TYPES[ext] || "application/octet-stream"
    const data = fs.readFileSync(resolvedPath).toString("base64")
    return `data:${mime};base64,${data}`
}
