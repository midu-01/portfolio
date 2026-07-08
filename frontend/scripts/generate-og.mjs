// Generates public/og.png (1200×630) from scripts/og-image.html using headless
// Chrome. Run: `node scripts/generate-og.mjs`. Committed output is served as the
// Open Graph / Twitter share image (see index.html). Regenerate after editing
// the HTML source.
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const source = resolve(here, 'og-image.html')
const out = resolve(here, '..', 'public', 'og.png')

// Common Chrome/Chromium locations across platforms.
const candidates = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium-browser',
  '/usr/bin/chromium',
].filter(Boolean)

const chrome = candidates.find((p) => existsSync(p))
if (!chrome) {
  console.error(
    'Could not find Chrome. Set CHROME_PATH to your Chrome/Chromium binary.'
  )
  process.exit(1)
}

execFileSync(
  chrome,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--window-size=1200,630',
    `--screenshot=${out}`,
    `file://${source}`,
  ],
  { stdio: 'inherit' }
)

console.log(`Wrote ${out}`)
