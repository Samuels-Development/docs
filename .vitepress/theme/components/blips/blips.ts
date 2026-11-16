/**
 * Blip library data, search and snippet helpers.
 *
 * The sprite list and the 86 blip colours come from the FiveM game references
 * (game build 3258). The labels, descriptions, categories and search tags are
 * ours: every sprite was looked at and tagged with the words a server owner
 * would type, because the game's own names (`radar_crim_holdups` for a shopping
 * basket) are what make blips hard to find in the first place.
 */
import rawBlips from '../../data/blips.json'
import rawColours from '../../data/blip-colours.json'

export interface Blip {
  /** Sprite ID passed to SetBlipSprite. */
  id: number
  /** The game's internal texture name, e.g. radar_crim_holdups. */
  name: string
  /** What the blip means, in plain words. */
  label: string
  /** What the picture shows. Null when there is no artwork. */
  looks: string | null
  /** Category key, see CATEGORIES. */
  cat: CategoryKey
  tags: string[]
  /** Cell index in the sprite sheet (30 cells per row, 64px each). */
  cell: number
  /** No artwork exists for this ID in the reference images. */
  blank?: boolean
  /** Animated in game; the sheet holds the first frame. */
  anim?: boolean
  /** Carries its own colours rather than plain white. */
  multi?: boolean
}

export interface BlipColour {
  id: number
  hex: string
  name: string
  /** Drawn see-through in game. */
  transparent: boolean
  /** Friendly / enemy variants set through SetBlipAsFriendly. */
  variants: { kind: 'friendly' | 'enemy'; hex: string; name: string }[]
}

export type CategoryKey =
  | 'shops' | 'property' | 'vehicles' | 'weapons' | 'emergency' | 'crime'
  | 'missions' | 'activities' | 'people' | 'items' | 'markers'

/** Browse order, with a sprite that stands for each category on its chip. */
export const CATEGORIES: { key: CategoryKey; label: string; icon: number }[] = [
  { key: 'shops', label: 'Shops & places', icon: 52 },
  { key: 'property', label: 'Property', icon: 40 },
  { key: 'vehicles', label: 'Vehicles', icon: 225 },
  { key: 'weapons', label: 'Weapons', icon: 110 },
  { key: 'emergency', label: 'Police & EMS', icon: 60 },
  { key: 'crime', label: 'Crime & heists', icon: 140 },
  { key: 'missions', label: 'Missions', icon: 535 },
  { key: 'activities', label: 'Activities', icon: 38 },
  { key: 'people', label: 'People', icon: 280 },
  { key: 'items', label: 'Items', icon: 501 },
  { key: 'markers', label: 'Markers', icon: 8 },
]

export const SHEET_COLUMNS = 30
export const SHEET_CELL = 64

export const BLIPS: Blip[] = rawBlips as Blip[]
export const COLOURS: BlipColour[] = rawColours as BlipColour[]
export const BY_ID = new Map(BLIPS.map((b) => [b.id, b]))
export const COLOUR_BY_ID = new Map(COLOURS.map((c) => [c.id, c]))

/** IDs inside the range that are not sprites at all: nothing draws for them. */
export const EMPTY_IDS: Set<number> = (() => {
  const max = BLIPS.reduce((m, b) => Math.max(m, b.id), 0)
  const out = new Set<number>()
  for (let i = 0; i <= max; i++) if (!BY_ID.has(i)) out.add(i)
  return out
})()

/* ------------------------------------------------------------ shortcuts -- */

/** The blips RP servers place most, shown before anything is typed. */
export const COMMON_PICKS: { label: string; id: number; query: string }[] = [
  { label: 'Store', id: 52, query: 'store' },
  { label: 'Clothing', id: 73, query: 'clothes' },
  { label: 'Barber', id: 71, query: 'barber' },
  { label: 'Tattoo', id: 75, query: 'tattoo' },
  { label: 'Mechanic', id: 446, query: 'mechanic' },
  { label: 'Garage', id: 357, query: 'garage' },
  { label: 'Impound', id: 68, query: 'impound' },
  { label: 'Hospital', id: 61, query: 'hospital' },
  { label: 'Police', id: 60, query: 'police station' },
  { label: 'Bank', id: 108, query: 'bank' },
  { label: 'Gas station', id: 361, query: 'gas station' },
  { label: 'Car dealer', id: 326, query: 'dealership' },
  { label: 'Gun shop', id: 110, query: 'gun shop' },
  { label: 'Bar', id: 93, query: 'bar' },
  { label: 'Taxi', id: 198, query: 'taxi' },
  { label: 'Trucking', id: 477, query: 'trucker' },
  { label: 'Fishing', id: 68, query: 'fishing' },
  { label: 'Pawn shop', id: 431, query: 'pawn shop' },
  { label: 'Casino', id: 679, query: 'casino' },
  { label: 'Weed', id: 140, query: 'weed' },
]

export interface ScriptUse {
  script: string
  use: string
  link: string
}

/**
 * Where our own resources use a sprite by default, read from their config
 * pages. Location blips and police alert blips both count: a server owner
 * changing one usually wants to know what else already uses that icon.
 */
export const USED_BY: Record<number, ScriptUse[]> = (() => {
  const rows: [number, string, string, string][] = [
    [106, 'Beekeeping', 'Beekeeper blip', '/resources/beekeeping/configuration'],
    [40, 'Beekeeping', 'Bee house and hive blips', '/resources/beekeeping/configuration'],
    [106, 'Bobcat Security Heist', 'Location blip', '/resources/bobcat/configuration'],
    [313, 'Bobcat Security Heist', 'Police alert', '/resources/bobcat/configuration'],
    [480, 'Coke Mission', 'Location blip', '/resources/cokemission/configuration'],
    [501, 'Coke Mission', 'Police alert', '/resources/cokemission/configuration'],
    [566, 'Advanced Crafting', 'Workbench and vendor blips', '/resources/crafting/config-main'],
    [866, 'Dead Drop', 'Signal mast blips', '/resources/deaddrop/configuration'],
    [161, 'Dead Drop', 'Police alert', '/resources/deaddrop/configuration'],
    [480, 'Dumpster Diving', 'Hobo King blip', '/resources/dumpsters/configuration'],
    [365, 'Dumpster Diving', 'Recycler blips', '/resources/dumpsters/recycler'],
    [310, 'Horde Mission', 'Map entry blip', '/resources/horde/creating-maps'],
    [378, 'Oil Rig Heist', 'Location blip', '/resources/oilrig/configuration'],
    [310, 'Oil Rig Heist', 'Police alert', '/resources/oilrig/configuration'],
    [480, 'Oxy Run', 'Location blip', '/resources/oxyrun/configuration'],
    [51, 'Oxy Run', 'Police alert', '/resources/oxyrun/configuration'],
    [108, 'Pacific Bank Heist', 'Police alert', '/resources/pacificbank/configuration'],
    [431, 'Petty Crimes', 'Mail theft alert', '/resources/pettycrime/configuration'],
    [51, 'Corner Selling', 'Selling zone blips', '/resources/selling/configuration'],
    [480, 'Corner Selling', 'Location blip', '/resources/selling/configuration'],
    [310, 'Corner Selling', 'Police alert', '/resources/selling/configuration'],
    [52, 'Shops Pro', 'Shop blips', '/resources/shops/config-shops'],
    [267, 'Shops Pro', 'Example shop blip', '/resources/shops/config-shops'],
    [605, 'Shops Pro', 'Example shop blip', '/resources/shops/config-shops'],
    [40, 'Traphouse Robbery', 'Location blip', '/resources/traphouse/configuration'],
    [310, 'Traphouse Robbery', 'Police alert', '/resources/traphouse/configuration'],
    [473, 'Warehouse Heist', 'Location blip', '/resources/warehouse/configuration'],
    [303, 'Warehouse Heist', 'Police alert', '/resources/warehouse/configuration'],
    [455, 'Yacht Heist', 'Location blip', '/resources/yacht/configuration'],
    [108, 'Yacht Heist', 'Police alert', '/resources/yacht/configuration'],
  ]
  const out: Record<number, ScriptUse[]> = {}
  for (const [id, script, use, link] of rows) (out[id] ??= []).push({ script, use, link })
  return out
})()

/**
 * Blips that resemble this one: shared tags count most, then words in the
 * picture, then the category. Blank sprites are left out; nobody wants a
 * suggestion they cannot see.
 */
export function similar(blip: Blip, count = 8): Blip[] {
  const tags = new Set(blip.tags)
  const looks = new Set((blip.looks ?? '').toLowerCase().split(/\W+/).filter((w) => w.length > 2))
  const scored: { b: Blip; s: number }[] = []
  for (const b of BLIPS) {
    if (b.id === blip.id || b.blank) continue
    let s = 0
    for (const t of b.tags) if (tags.has(t)) s += 3
    for (const w of (b.looks ?? '').toLowerCase().split(/\W+/)) if (looks.has(w)) s += 2
    if (b.cat === blip.cat) s += 1
    if (s > 3) scored.push({ b, s })
  }
  return scored.sort((x, y) => y.s - x.s || x.b.id - y.b.id).slice(0, count).map((x) => x.b)
}

/* ---------------------------------------------------------------- search -- */

interface Indexed {
  blip: Blip
  label: string
  labelWords: string[]
  looks: string
  looksWords: string[]
  tags: string[]
  tagWords: string[]
  name: string
  cat: string
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9/&' ]+/g, ' ').replace(/\s+/g, ' ').trim()
const words = (s: string) => s.split(' ').filter(Boolean)

const INDEX: Indexed[] = BLIPS.map((blip) => {
  const label = norm(blip.label)
  const looks = norm(blip.looks ?? '')
  const tags = blip.tags.map(norm)
  return {
    blip,
    label,
    labelWords: words(label),
    looks,
    looksWords: words(looks),
    tags,
    tagWords: [...new Set(tags.flatMap(words))],
    name: blip.name.toLowerCase().replace(/^radar_/, '').replace(/_/g, ' '),
    cat: CATEGORIES.find((c) => c.key === blip.cat)?.label.toLowerCase() ?? '',
  }
})

/** True when a and b are at most one edit apart (insert, delete, swap or change). */
function nearly(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false
  let i = 0
  while (i < a.length && i < b.length && a[i] === b[i]) i++
  if (i === a.length || i === b.length) return Math.abs(a.length - b.length) <= 1
  const ra = a.slice(i + 1), rb = b.slice(i + 1)
  if (ra === rb) return true // changed
  if (a.slice(i + 1) === b.slice(i)) return true // deleted from a
  if (a.slice(i) === b.slice(i + 1)) return true // inserted into a
  return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2) // swapped
}

function scoreToken(e: Indexed, token: string): number {
  if (/^\d+$/.test(token)) {
    const id = String(e.blip.id)
    if (id === token) return 1000
    if (id.startsWith(token)) return 30
  }
  const forms = token.length > 3 && token.endsWith('s') ? [token, token.slice(0, -1)] : [token]
  let best = 0
  for (const t of forms) {
    // Each field scores on its own and the fields add up, so a blip whose
    // label, picture and tags all say "car" outranks one that only has the tag.
    const label =
      e.label === t ? 320
        : e.labelWords.includes(t) ? 190
          : e.labelWords.some((w) => w.startsWith(t)) ? 120 : 0
    const tags =
      e.tags.includes(t) ? 200
        : e.tagWords.includes(t) ? 140
          : e.tagWords.some((w) => w.startsWith(t)) ? 90
            : t.length >= 3 && e.tags.some((g) => g.includes(t)) ? 50 : 0
    const looks =
      e.looksWords.includes(t) ? 150
        : e.looksWords.some((w) => w.startsWith(t)) ? 80 : 0
    let s = label + tags + looks
    if (!s && e.name.includes(t)) s = 45
    if (!s && e.cat.includes(t)) s = 25
    if (!s && t.length >= 5 && [...e.tagWords, ...e.labelWords, ...e.looksWords].some((w) => nearly(w, t))) s = 35
    best = Math.max(best, s)
  }
  return best
}

/**
 * Every blip matching all words of the query, best first. A multi-word query
 * that is itself a tag ("car wash", "pawn shop") outranks blips that merely
 * contain both words somewhere.
 */
export function search(query: string): { blip: Blip; score: number }[] {
  const q = norm(query)
  if (!q) return BLIPS.map((blip) => ({ blip, score: 0 }))
  const tokens = words(q)
  const out: { blip: Blip; score: number }[] = []
  for (const e of INDEX) {
    let total = 0
    let ok = true
    for (const t of tokens) {
      const s = scoreToken(e, t)
      if (!s) { ok = false; break }
      total += s
    }
    if (!ok) continue
    if (tokens.length > 1) {
      if (e.label === q) total += 400
      else if (e.tags.includes(q)) total += 300
      else if (e.label.includes(q) || e.looks.includes(q)) total += 150
    }
    if (e.blip.blank) total -= 60
    out.push({ blip: e.blip, score: total })
  }
  return out.sort((a, b) => b.score - a.score || a.blip.id - b.blip.id)
}

/* -------------------------------------------------------------- snippets -- */

export interface BlipSettings {
  sprite: number
  colour: number | null
  scale: number
  name: string
  shortRange: boolean
}

export type SnippetKind = 'lua' | 'js' | 'config'

/** Single quotes, or double quotes when the name has an apostrophe ("Benny's"). Valid in Lua and JS. */
const quoteLua = (s: string) => {
  const body = s.replace(/\\/g, '\\\\')
  if (s.includes("'") && !s.includes('"')) return `"${body}"`
  return `'${body.replace(/'/g, "\\'")}'`
}
/** 0.8 -> "0.8", 0.75 -> "0.75", 1 -> "1.0". Works in hundredths so 0.7 never prints as 0.70. */
const fixed = (n: number) => {
  const c = Math.round(n * 100)
  return (c / 100).toFixed(c % 10 === 0 ? 1 : 2)
}

export function snippet(kind: SnippetKind, s: BlipSettings): string {
  const name = s.name.trim() || 'Blip'
  if (kind === 'config') {
    return [
      'Blip = {',
      '    Enable = true,',
      `    Sprite = ${s.sprite},`,
      '    Display = 4,',
      `    Scale = ${fixed(s.scale)},`,
      `    Colour = ${s.colour ?? 0},`,
      `    Name = ${quoteLua(name)},`,
      '},',
    ].join('\n')
  }
  const end = kind === 'js' ? ';' : ''
  const decl = kind === 'js' ? 'const' : 'local'
  const lines = [
    `${decl} blip = AddBlipForCoord(x, y, z)${end}`,
    `SetBlipSprite(blip, ${s.sprite})${end}`,
  ]
  if (s.colour !== null) lines.push(`SetBlipColour(blip, ${s.colour})${end}`)
  lines.push(
    `SetBlipScale(blip, ${fixed(s.scale)})${end}`,
    `SetBlipDisplay(blip, 4)${end}`,
    `SetBlipAsShortRange(blip, ${s.shortRange})${end}`,
    `BeginTextCommandSetBlipName('STRING')${end}`,
    `AddTextComponentSubstringPlayerName(${quoteLua(name)})${end}`,
    `EndTextCommandSetBlipName(blip)${end}`,
  )
  return lines.join('\n')
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Colours the snippets above. They are generated here, so a tokenizer for the
 * handful of shapes they contain is enough; this is not a general highlighter.
 */
export function highlight(code: string): string {
  const re = /('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")|(\b\d+(?:\.\d+)?\b)|(\b(?:local|const|true|false)\b)|(\b[A-Z][A-Za-z]+(?=\())|(\b[A-Za-z]+(?= =))/g
  let out = ''
  let last = 0
  for (const m of code.matchAll(re)) {
    out += esc(code.slice(last, m.index))
    const cls = m[1] ? 'str' : m[2] ? 'num' : m[3] ? 'kw' : m[4] ? 'fn' : 'key'
    out += `<span class="bl-tok-${cls}">${esc(m[0])}</span>`
    last = (m.index ?? 0) + m[0].length
  }
  return out + esc(code.slice(last))
}
