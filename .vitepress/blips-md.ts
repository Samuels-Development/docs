/**
 * The blip library as plain markdown, at /tools/blips.md.
 *
 * Every other page's .md is its source file (see llms.ts). This page's source
 * is one component tag, so that copy would tell an assistant nothing. This
 * writes the data the component renders instead: every sprite with its label,
 * picture and search tags, and every colour, so "what is the blip ID for a
 * barber?" has an answer an assistant can fetch.
 */
import fs from 'node:fs'
import path from 'node:path'
import blips from './theme/data/blips.json'
import colours from './theme/data/blip-colours.json'

interface Blip {
  id: number
  name: string
  label: string
  looks: string | null
  cat: string
  tags: string[]
  blank?: boolean
  anim?: boolean
}

interface Colour {
  id: number
  hex: string
  name: string
  transparent: boolean
  variants: { kind: string; hex: string; name: string }[]
}

const CATEGORY_NAMES: Record<string, string> = {
  shops: 'Shops and places',
  property: 'Property',
  vehicles: 'Vehicles',
  weapons: 'Weapons',
  emergency: 'Police and EMS',
  crime: 'Crime and heists',
  missions: 'Missions',
  activities: 'Activities',
  people: 'People',
  items: 'Items',
  markers: 'Markers',
}

const cell = (s: string) => s.replace(/\|/g, '\\|')

export function writeBlipsMarkdown(outDir: string): void {
  try {
    const list = blips as Blip[]
    const drawn = list.filter((b) => !b.blank)
    const blank = list.filter((b) => b.blank)
    const max = list.reduce((m, b) => Math.max(m, b.id), 0)
    const ids = new Set(list.map((b) => b.id))
    const empty: number[] = []
    for (let i = 0; i <= max; i++) if (!ids.has(i)) empty.push(i)

    const lines = [
      '# Blip Library',
      '',
      '> Route: /tools/blips (interactive version). Every GTA V map blip sprite and blip colour,',
      '> with a plain-English label, what the picture shows, and search tags. Sprites and colour',
      '> values are from the FiveM game references, game build 3258.',
      '',
      '## Using a blip',
      '',
      '```lua',
      'local blip = AddBlipForCoord(x, y, z)',
      'SetBlipSprite(blip, 52)       -- sprite ID from the table below',
      'SetBlipColour(blip, 2)        -- colour ID from the colours table',
      'SetBlipScale(blip, 0.8)',
      'SetBlipDisplay(blip, 4)',
      'SetBlipAsShortRange(blip, true)',
      "BeginTextCommandSetBlipName('STRING')",
      "AddTextComponentSubstringPlayerName('Store')",
      'EndTextCommandSetBlipName(blip)',
      '```',
      '',
      "Samuel's Development configs take the same values as a table:",
      '`Blip = { Enable = true, Sprite = 52, Display = 4, Scale = 0.8, Colour = 2, Name = \'Store\' }`.',
      'Some configs spell the keys `sprite`, `color`, `scale` and `label`.',
      '',
      `## Sprites (${drawn.length})`,
      '',
      '| ID | Label | Picture | Category | Internal name | Tags |',
      '|---:|---|---|---|---|---|',
      ...drawn.map((b) =>
        `| ${b.id} | ${cell(b.label)}${b.anim ? ' (animated)' : ''} | ${cell(b.looks ?? '')} | ${CATEGORY_NAMES[b.cat] ?? b.cat} | \`${b.name}\` | ${cell(b.tags.join(', '))} |`),
      '',
      `## IDs with no artwork (${blank.length})`,
      '',
      'These IDs exist in the game but the reference images have no artwork for them. Test one in game before using it.',
      '',
      '| ID | Label | Internal name |',
      '|---:|---|---|',
      ...blank.map((b) => `| ${b.id} | ${cell(b.label)} | \`${b.name}\` |`),
      '',
      `## IDs that are not sprites (${empty.length})`,
      '',
      'Nothing draws for these: ' + empty.join(', ') + '.',
      '',
      `## Colours (${(colours as Colour[]).length})`,
      '',
      'Pass the ID to `SetBlipColour`. The colour is multiplied over the sprite, so white parts take it.',
      '',
      '| ID | Name | Hex | Notes |',
      '|---:|---|---|---|',
      ...(colours as Colour[]).map((c) => {
        const notes = [
          c.transparent ? 'drawn see-through' : '',
          ...c.variants.map((v) => `${v.name} ${v.hex} when ${v.kind} (SetBlipAsFriendly)`),
        ].filter(Boolean).join('; ')
        return `| ${c.id} | ${c.name} | ${c.hex} | ${notes} |`
      }),
      '',
    ]

    const dest = path.join(outDir, 'tools', 'blips.md')
    fs.mkdirSync(path.dirname(dest), { recursive: true })
    fs.writeFileSync(dest, lines.join('\n'))
  } catch (err) {
    console.warn('[blips-md] could not write /tools/blips.md:', err)
  }
}
