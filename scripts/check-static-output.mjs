// Fails the build if it could deploy as anything other than a static site.
// Cloudflare Pages treats a functions/ directory or _worker.js as a Worker,
// which this project is not allowed to have.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const outputDir = process.argv[2] ?? 'dist'
const problems = []

const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    const stat = statSync(path)
    if (name === '_worker.js' || (stat.isDirectory() && name === 'functions')) {
      problems.push(path)
    }
    if (stat.isDirectory() && name !== 'functions') walk(path)
  }
}

if (!existsSync(outputDir)) {
  problems.push(`${outputDir} is missing`)
} else {
  walk(outputDir)
}

for (const path of ['functions', '_worker.js']) {
  if (existsSync(path)) problems.push(path)
}

for (const file of ['next.config.js', 'next.config.ts', 'next.config.mjs', 'next.config.cjs']) {
  if (!existsSync(file)) continue
  const text = readFileSync(file, 'utf8')
  if (!/output\s*:\s*['"]export['"]/.test(text)) {
    problems.push(`${file} must keep output: 'export'`)
  }
}

if (problems.length > 0) {
  console.error('Static hosting guard failed:')
  for (const problem of problems) console.error(`- ${problem}`)
  process.exit(1)
}

console.log(`Static hosting guard passed (${outputDir}).`)
