import fs from 'node:fs'

const manifest = JSON.parse(fs.readFileSync('public/manus-routes.json', 'utf8'))
if (!Array.isArray(manifest.routes) || manifest.routes.length < 1) {
  throw new Error('Route manifest must contain at least one route')
}

const source = fs.readFileSync('src/data.ts', 'utf8')
const start = source.indexOf('const stateNames = [')
const end = source.indexOf('] as const', start)
if (start < 0 || end < 0) throw new Error('Could not locate stateNames fixture')
const count = (source.slice(start, end).match(/^\s*\[/gm) ?? []).length
if (count !== 37) throw new Error(`Expected 37 state/FCT entries, found ${count}`)

for (const route of manifest.routes) {
  if (!route.path || !route.title) throw new Error('Every route must have a path and title')
}

if (!source.includes("['katsina', 'Katsina'")) throw new Error('Katsina slug is not canonical')
if (source.includes("['kastina', 'Katsina'")) throw new Error('Misspelled Katsina slug remains')

console.log(`Frontend fixture checks passed: ${count} state/FCT entries, ${manifest.routes.length} routes.`)
