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

const routes = fs.readFileSync('src/App.tsx','utf8')
for (const route of ['/join/:state','/members','/members/:state','/members/:state/:code','/explore','/explore/:state','/explore/:state/:town','/explore/:state/:town/:place']) {
  if (!manifest.routes.some(r=>r.path===route) || !routes.includes('path="'+route+'"')) throw new Error('Missing route: '+route)
}
const community = fs.readFileSync('src/communityData.ts','utf8')
for (const match of source.slice(start,end).matchAll(/\['([^']+)',/g)) {
  const slug = match[1]
  if (!new RegExp("(?:^|[,\\n])\\s*['\"]?"+slug+"['\"]?\\s*:",'m').test(community)) throw new Error('No town seed for '+slug)
}
for (const label of ['Private Vacation Account','Group Trip Account','VIP Love Trip Account','VIP Event Trip Account']) if(!community.includes(label)) throw new Error('Missing savings interest '+label)
console.log('Revised routes, 37 town seeds and four savings interest categories passed.')
