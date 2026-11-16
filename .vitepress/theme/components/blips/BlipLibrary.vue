<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import BlipSprite from './BlipSprite.vue'
import {
  BLIPS, BY_ID, CATEGORIES, COLOURS, COLOUR_BY_ID, COMMON_PICKS, EMPTY_IDS, USED_BY,
  highlight, search, similar, snippet,
  type Blip, type CategoryKey, type SnippetKind,
} from './blips'
import './blips.css'

type Filter = 'all' | 'starred' | 'ours' | CategoryKey
type View = 'sprites' | 'colours'

const STAR_KEY = 'sd-blips-starred'
const CODE_KEY = 'sd-blips-code'
const DEFAULT_ID = 40
const DEFAULT_SCALE = 0.8

/* ------------------------------------------------------------------ state -- */

const query = ref('')
const filter = ref<Filter>('all')
const view = ref<View>('sprites')
const showBlank = ref(false)
const selectedId = ref(DEFAULT_ID)
const colour = ref<number | null>(null)
const scale = ref(DEFAULT_SCALE)
const customName = ref('')
const shortRange = ref(true)
const codeKind = ref<SnippetKind>('lua')
const starred = ref<Set<number>>(new Set())
const copied = ref<string | null>(null)
const announce = ref('')
const sheetOpen = ref(false)

const searchInput = ref<HTMLInputElement | null>(null)
const gridEl = ref<HTMLElement | null>(null)

/* ---------------------------------------------------------------- derived -- */

const matches = computed(() => search(query.value).filter((r) => showBlank.value || !r.blip.blank))

const results = computed<Blip[]>(() => {
  const f = filter.value
  return matches.value
    .filter((r) => {
      if (f === 'all') return true
      if (f === 'starred') return starred.value.has(r.blip.id)
      if (f === 'ours') return r.blip.id in USED_BY
      return r.blip.cat === f
    })
    .map((r) => r.blip)
})

/** Chip counts follow the search, so a chip says how many of these results it holds. */
const counts = computed(() => {
  const c: Record<string, number> = { all: matches.value.length, starred: 0, ours: 0 }
  for (const { blip } of matches.value) {
    c[blip.cat] = (c[blip.cat] ?? 0) + 1
    if (starred.value.has(blip.id)) c.starred++
    if (blip.id in USED_BY) c.ours++
  }
  return c
})

const blankCount = BLIPS.filter((b) => b.blank).length
const spriteCount = BLIPS.length - blankCount

const selected = computed<Blip>(() => BY_ID.get(selectedId.value) ?? BY_ID.get(DEFAULT_ID)!)
const selectedCategory = computed(() => CATEGORIES.find((c) => c.key === selected.value.cat))
const colourInfo = computed(() => (colour.value === null ? null : COLOUR_BY_ID.get(colour.value) ?? null))
const tint = computed(() => colourInfo.value?.hex ?? null)
const faint = computed(() => colourInfo.value?.transparent ?? false)
const blipName = computed(() => customName.value.trim() || selected.value.label)

const settings = computed(() => ({
  sprite: selected.value.id,
  colour: colour.value,
  scale: scale.value,
  name: blipName.value,
  shortRange: shortRange.value,
}))
const code = computed(() => snippet(codeKind.value, settings.value))
const codeHtml = computed(() => highlight(code.value))

/** A numeric search for an ID the game has no sprite for gets a straight answer. */
const emptyIdHit = computed(() => {
  const q = query.value.trim()
  return /^\d+$/.test(q) && EMPTY_IDS.has(Number(q)) ? Number(q) : null
})

const isStarred = computed(() => starred.value.has(selected.value.id))
const usedBy = computed(() => USED_BY[selected.value.id] ?? [])
const similarList = computed(() => similar(selected.value))

/** Shortcuts for the usual RP needs, until the person starts typing their own. */
const showPicks = computed(() => !query.value.trim() && filter.value === 'all')

const picksEl = ref<HTMLElement | null>(null)
/** Where the picks row is scrolled to; 'none' when everything already fits. */
const picksAt = ref<'none' | 'start' | 'middle' | 'end'>('start')

function updatePicksEdge() {
  const el = picksEl.value
  if (!el) return
  const max = el.scrollWidth - el.clientWidth
  if (max <= 1) picksAt.value = 'none'
  else if (el.scrollLeft <= 1) picksAt.value = 'start'
  else if (el.scrollLeft >= max - 1) picksAt.value = 'end'
  else picksAt.value = 'middle'
}

function scrollPicks(dir: 1 | -1) {
  const el = picksEl.value
  if (!el) return
  el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
}

watch(showPicks, (on) => { if (on) nextTick(updatePicksEdge) })

function pick(p: { id: number; query: string }) {
  query.value = p.query
  filter.value = 'all'
  selectedId.value = p.id
  if (window.matchMedia('(max-width: 959px)').matches) sheetOpen.value = true
}

/* ---------------------------------------------------------------- actions -- */

function select(b: Blip, open = false) {
  selectedId.value = b.id
  if (open && window.matchMedia('(max-width: 959px)').matches) sheetOpen.value = true
}

function toggleStar(id = selected.value.id) {
  const next = new Set(starred.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  starred.value = next
  try { localStorage.setItem(STAR_KEY, JSON.stringify([...next])) } catch { /* private mode */ }
  announce.value = next.has(id) ? `Starred ${id}` : `Removed star from ${id}`
}

async function copy(text: string, key: string, said: string) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    ta.remove()
  }
  copied.value = key
  announce.value = said
  window.setTimeout(() => { if (copied.value === key) copied.value = null }, 1400)
}

function searchFor(text: string) {
  query.value = text
  filter.value = 'all'
  view.value = 'sprites'
  sheetOpen.value = false
  nextTick(() => searchInput.value?.focus())
}

function pickColour(id: number | null) {
  colour.value = colour.value === id ? null : id
}

function setCode(kind: SnippetKind) {
  codeKind.value = kind
  try { localStorage.setItem(CODE_KEY, kind) } catch { /* private mode */ }
}

function resetLook() {
  colour.value = null
  scale.value = DEFAULT_SCALE
  customName.value = ''
  shortRange.value = true
}

/* --------------------------------------------------------------- keyboard -- */

function gridColumns(): number {
  const g = gridEl.value
  if (!g) return 1
  return getComputedStyle(g).gridTemplateColumns.split(' ').filter(Boolean).length || 1
}

function focusTile(id: number) {
  nextTick(() => {
    const el = gridEl.value?.querySelector<HTMLElement>(`[data-id="${id}"]`)
    el?.focus({ preventScroll: false })
    el?.scrollIntoView({ block: 'nearest' })
  })
}

function onGridKey(e: KeyboardEvent) {
  const list = results.value
  if (!list.length) return
  const at = Math.max(0, list.findIndex((b) => b.id === selectedId.value))
  const cols = gridColumns()
  const moves: Record<string, number> = {
    ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols,
    PageDown: cols * 4, PageUp: -cols * 4,
  }
  let next = at
  if (e.key in moves) next = Math.min(list.length - 1, Math.max(0, at + moves[e.key]))
  else if (e.key === 'Home') next = 0
  else if (e.key === 'End') next = list.length - 1
  else if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    select(list[at], true)
    return
  } else return
  e.preventDefault()
  selectedId.value = list[next].id
  focusTile(list[next].id)
}

function typing(e: KeyboardEvent) {
  const t = e.target as HTMLElement | null
  return !!t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)
}

function onWindowKey(e: KeyboardEvent) {
  if (e.metaKey || e.ctrlKey || e.altKey) return
  if (e.key === '/' && !typing(e)) {
    // The docs search also opens on "/"; on this page it means this search. Ctrl+K still opens that one.
    e.preventDefault()
    e.stopPropagation()
    searchInput.value?.focus()
    searchInput.value?.select()
  } else if (e.key === 'Escape') {
    if (sheetOpen.value) sheetOpen.value = false
    else if (document.activeElement === searchInput.value && query.value) query.value = ''
  } else if (!typing(e) && (e.key === 'c' || e.key === 'C')) {
    copy(String(selected.value.id), 'id', `Copied ID ${selected.value.id}`)
  } else if (!typing(e) && (e.key === 's' || e.key === 'S')) {
    toggleStar()
  }
}

function onSearchKey(e: KeyboardEvent) {
  if (e.key === 'ArrowDown' || e.key === 'Enter') {
    const first = results.value[0]
    if (!first) return
    e.preventDefault()
    if (!results.value.some((b) => b.id === selectedId.value)) selectedId.value = first.id
    if (e.key === 'Enter') select(BY_ID.get(selectedId.value)!, true)
    focusTile(selectedId.value)
  }
}

/* -------------------------------------------------------------- url state -- */

let urlTimer: number | undefined

function writeUrl() {
  window.clearTimeout(urlTimer)
  urlTimer = window.setTimeout(() => {
    const p = new URLSearchParams()
    if (query.value.trim()) p.set('q', query.value.trim())
    if (filter.value !== 'all') p.set('cat', filter.value)
    if (selectedId.value !== DEFAULT_ID) p.set('id', String(selectedId.value))
    if (colour.value !== null) p.set('colour', String(colour.value))
    if (view.value === 'colours') p.set('view', 'colours')
    const s = p.toString()
    history.replaceState(history.state, '', `${location.pathname}${s ? `?${s}` : ''}${location.hash}`)
  }, 250)
}

function readUrl() {
  const p = new URLSearchParams(location.search)
  const q = p.get('q')
  if (q) query.value = q
  const cat = p.get('cat') as Filter | null
  if (cat && (cat === 'starred' || cat === 'ours' || CATEGORIES.some((c) => c.key === cat))) filter.value = cat
  const id = Number(p.get('id'))
  if (p.has('id') && BY_ID.has(id)) {
    selectedId.value = id
    if (BY_ID.get(id)!.blank) showBlank.value = true
  }
  const c = Number(p.get('colour'))
  if (p.has('colour') && COLOUR_BY_ID.has(c)) colour.value = c
  if (p.get('view') === 'colours') view.value = 'colours'
}

/* -------------------------------------------------------------- lifecycle -- */

onMounted(() => {
  try {
    const saved = JSON.parse(localStorage.getItem(STAR_KEY) ?? '[]')
    if (Array.isArray(saved)) starred.value = new Set(saved.filter((n) => BY_ID.has(n)))
    const kind = localStorage.getItem(CODE_KEY)
    if (kind === 'lua' || kind === 'js' || kind === 'config') codeKind.value = kind
  } catch { /* storage unavailable */ }
  readUrl()
  watch([query, filter, selectedId, colour, view], writeUrl)
  // Capture phase, so this runs before the docs search's own "/" shortcut.
  window.addEventListener('keydown', onWindowKey, true)
  window.addEventListener('resize', updatePicksEdge)
  nextTick(updatePicksEdge)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onWindowKey, true)
  window.removeEventListener('resize', updatePicksEdge)
  window.clearTimeout(urlTimer)
  document.documentElement.classList.remove('bl-sheet-lock')
})

watch(sheetOpen, (open) => {
  document.documentElement.classList.toggle('bl-sheet-lock', open)
})

/* A new search or filter keeps the selection while it is still in the results. */
watch(results, (list) => {
  if (list.length && !list.some((b) => b.id === selectedId.value)) selectedId.value = list[0].id
})

const resultLine = computed(() => {
  const n = results.value.length
  const q = query.value.trim()
  if (!q) return `${n} ${n === 1 ? 'blip' : 'blips'}`
  return `${n} ${n === 1 ? 'blip matches' : 'blips match'} “${q}”`
})

const scaleLabel = computed(() => scale.value.toFixed(2).replace(/0$/, ''))
</script>

<template>
  <div class="bl">
    <header class="bl-head">
      <h1 class="bl-title">Blip Library</h1>
      <p class="bl-lede">
        Every GTA V map blip, searchable by what it shows or what you need it for.
        Pick one, try it in any blip colour and size, then copy the code.
      </p>
      <p class="bl-meta">
        {{ spriteCount }} sprites and {{ COLOURS.length }} colours from game build 3258.
      </p>
    </header>

    <div class="bl-layout">
      <div class="bl-main">
        <div class="bl-bar">
          <label class="bl-search">
            <span class="bl-visually-hidden">Search blips</span>
            <svg class="bl-search-icon" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" />
              <path d="M16 16l4.5 4.5" />
            </svg>
            <input
              ref="searchInput"
              v-model="query"
              type="search"
              autocomplete="off"
              spellcheck="false"
              placeholder="Search by what it shows or what it is for"
              @keydown="onSearchKey"
            >
            <kbd v-if="!query" class="bl-search-key" aria-hidden="true">/</kbd>
          </label>

          <div class="bl-views" role="tablist" aria-label="View">
            <button role="tab" :aria-selected="view === 'sprites'" @click="view = 'sprites'">Sprites</button>
            <button role="tab" :aria-selected="view === 'colours'" @click="view = 'colours'">Colours</button>
          </div>
        </div>

        <!-- Sprites -->
        <template v-if="view === 'sprites'">
          <div class="bl-chips" role="group" aria-label="Filter">
            <button class="bl-chip" :aria-pressed="filter === 'all'" @click="filter = 'all'">
              All <span class="bl-chip-n">{{ counts.all }}</span>
            </button>
            <button
              v-for="c in CATEGORIES"
              :key="c.key"
              class="bl-chip"
              :aria-pressed="filter === c.key"
              :disabled="!counts[c.key] && filter !== c.key"
              @click="filter = filter === c.key ? 'all' : c.key"
            >
              {{ c.label }} <span class="bl-chip-n">{{ counts[c.key] ?? 0 }}</span>
            </button>
            <span class="bl-chip-gap" aria-hidden="true" />
            <button
              class="bl-chip"
              :aria-pressed="filter === 'ours'"
              :disabled="!counts.ours && filter !== 'ours'"
              @click="filter = filter === 'ours' ? 'all' : 'ours'"
            >
              In our scripts <span class="bl-chip-n">{{ counts.ours }}</span>
            </button>
            <button
              class="bl-chip"
              :aria-pressed="filter === 'starred'"
              @click="filter = filter === 'starred' ? 'all' : 'starred'"
            >
              <svg class="bl-chip-star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" /></svg>
              Starred <span class="bl-chip-n">{{ counts.starred }}</span>
            </button>
          </div>

          <section v-if="showPicks" class="bl-picks" aria-labelledby="bl-picks-title">
            <div class="bl-picks-head">
              <h2 id="bl-picks-title" class="bl-picks-title">Common on RP servers</h2>
              <div class="bl-picks-nav">
                <button :disabled="picksAt === 'start' || picksAt === 'none'" aria-label="Scroll back" @click="scrollPicks(-1)">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
                </button>
                <button :disabled="picksAt === 'end' || picksAt === 'none'" aria-label="Scroll forward" @click="scrollPicks(1)">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
                </button>
              </div>
            </div>
            <div ref="picksEl" class="bl-picks-row" :data-at="picksAt" @scroll.passive="updatePicksEdge">
              <button
                v-for="p in COMMON_PICKS"
                :key="p.label"
                class="bl-pick"
                :title="`Blip ${p.id}, and others for ${p.query}`"
                @click="pick(p)"
              >
                <span class="bl-swatch bl-swatch-xs"><BlipSprite :cell="BY_ID.get(p.id)!.cell" :size="20" /></span>
                {{ p.label }}
              </button>
            </div>
          </section>

          <div class="bl-results-head">
            <p class="bl-count" aria-live="polite">{{ resultLine }}</p>
            <label class="bl-toggle">
              <input v-model="showBlank" type="checkbox">
              <span>Show the {{ blankCount }} IDs with no artwork</span>
            </label>
          </div>

          <div v-if="emptyIdHit !== null" class="bl-callout is-danger">
            ID {{ emptyIdHit }} is not a sprite in the game, so a blip set to it draws nothing.
            Below are the blips whose ID starts with it or whose name mentions it.
          </div>

          <div
            v-if="results.length"
            ref="gridEl"
            class="bl-grid"
            role="listbox"
            aria-label="Blips"
            @keydown="onGridKey"
          >
            <button
              v-for="b in results"
              :key="b.id"
              :data-id="b.id"
              class="bl-tile"
              role="option"
              :aria-selected="b.id === selectedId"
              :aria-label="`${b.id}, ${b.label}`"
              :tabindex="b.id === selectedId ? 0 : -1"
              :title="b.looks ? `${b.label}: ${b.looks}` : b.label"
              @click="select(b, true)"
            >
              <span class="bl-swatch">
                <BlipSprite v-if="!b.blank" :cell="b.cell" :size="36" :tint="tint" :faint="faint" />
                <span v-else class="bl-none">No art</span>
              </span>
              <span class="bl-tile-id">{{ b.id }}</span>
              <span class="bl-tile-label">{{ b.label }}</span>
              <span v-if="starred.has(b.id)" class="bl-tile-star" aria-hidden="true" />
            </button>
          </div>

          <div v-else-if="emptyIdHit === null" class="bl-empty">
            <p class="bl-empty-title">No blip matches “{{ query.trim() }}”{{ filter !== 'all' ? ' in this filter' : '' }}.</p>
            <p>Try a plainer word for what the icon shows or what it is for.</p>
            <div class="bl-empty-try">
              <button v-for="w in ['house', 'car', 'shop', 'gun', 'hospital', 'boat']" :key="w" class="bl-chip" @click="searchFor(w)">{{ w }}</button>
              <button v-if="filter !== 'all'" class="bl-chip" @click="filter = 'all'">Clear the filter</button>
            </div>
          </div>
        </template>

        <!-- Colours -->
        <template v-else>
          <p class="bl-count bl-count-colours">
            Each colour shown on blip {{ selected.id }}, {{ selected.label }}. Pick one to use it.
          </p>
          <div class="bl-colours" role="radiogroup" aria-label="Blip colour">
            <button
              v-for="c in COLOURS"
              :key="c.id"
              class="bl-colour"
              role="radio"
              :aria-checked="colour === c.id"
              :title="`${c.id}, ${c.name}${c.transparent ? ' (see-through)' : ''}`"
              @click="pickColour(c.id)"
            >
              <span class="bl-swatch">
                <BlipSprite v-if="!selected.blank" :cell="selected.cell" :size="32" :tint="c.hex" :faint="c.transparent" />
              </span>
              <span class="bl-colour-text">
                <span class="bl-colour-name">{{ c.name }}</span>
                <span class="bl-colour-hex"><i :style="{ background: c.hex }" />{{ c.hex }}</span>
              </span>
              <span class="bl-colour-id">{{ c.id }}</span>
              <span v-if="c.variants.length" class="bl-colour-var">
                {{ c.variants.map((v) => `${v.name} when ${v.kind}`).join(', ') }}
              </span>
            </button>
          </div>
          <p class="bl-fineprint">
            Transparent colours draw see-through in game. The friendly and enemy shades are what
            <code>SetBlipAsFriendly</code> switches between.
          </p>
        </template>
      </div>

      <!-- Detail -->
      <div v-if="sheetOpen" class="bl-scrim" aria-hidden="true" @click="sheetOpen = false" />
      <aside class="bl-detail" :class="{ 'is-open': sheetOpen }" aria-label="Selected blip">
        <button class="bl-sheet-close" aria-label="Close" @click="sheetOpen = false">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>

        <div class="bl-radar">
          <svg class="bl-radar-map" viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="360" height="200" class="w" />
            <path class="l" d="M-10 112 C40 88 70 104 112 84 S190 32 236 44 300 22 370 36 L370 220 L-10 220 Z" />
            <path class="l2" d="M210 200 C224 164 262 152 300 158 S350 142 370 132 L370 220 L200 220 Z" />
            <path class="l" d="M18 14 C40 4 70 10 74 26 S52 54 30 48 6 30 18 14 Z" />
            <path class="r" d="M0 160 L120 140 L180 120 L262 104 L370 96" />
            <path class="r" d="M180 120 L176 200" />
            <path class="r" d="M150 84 L180 120" />
            <path class="r2" d="M262 104 L250 60 L268 22" />
            <path class="r2" d="M60 200 L96 148" />
            <path class="r2" d="M300 200 L292 102" />
            <path class="route" :style="{ stroke: tint ?? 'var(--vp-c-brand-1)' }" d="M180 120 L262 104 L256 80" />
          </svg>
          <span class="bl-radar-player">
            <BlipSprite :cell="BY_ID.get(6)!.cell" :size="20" />
          </span>
          <span class="bl-radar-blip">
            <BlipSprite v-if="!selected.blank" :cell="selected.cell" :size="Math.round(26 * scale)" :tint="tint" :faint="faint" />
            <span v-else class="bl-radar-none">?</span>
          </span>
          <span class="bl-radar-legend">
            <BlipSprite v-if="!selected.blank" :cell="selected.cell" :size="15" :tint="tint" :faint="faint" />
            {{ blipName }}
          </span>
        </div>

        <div class="bl-ident">
          <span class="bl-swatch bl-swatch-lg">
            <BlipSprite v-if="!selected.blank" :cell="selected.cell" :size="52" :tint="tint" :faint="faint" />
            <span v-else class="bl-none">No art</span>
          </span>
          <div class="bl-ident-text">
            <span class="bl-ident-num">{{ selected.id }}</span>
            <span class="bl-ident-label">{{ selected.label }}</span>
          </div>
          <button
            class="bl-icon-btn"
            :aria-pressed="isStarred"
            :aria-label="isStarred ? 'Remove star' : 'Star this blip'"
            :title="isStarred ? 'Remove star (S)' : 'Star this blip (S)'"
            @click="toggleStar()"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" /></svg>
          </button>
        </div>

        <p class="bl-looks">
          <template v-if="selected.looks">{{ selected.looks }}. </template>{{ selectedCategory?.label }}.
          Game name <code>{{ selected.name }}</code>
        </p>

        <div class="bl-actions">
          <button class="bl-btn is-brand" @click="copy(String(selected.id), 'id', `Copied ID ${selected.id}`)">
            {{ copied === 'id' ? 'Copied' : 'Copy ID' }}
          </button>
          <button class="bl-btn" @click="copy(code, 'code', 'Copied the code')">
            {{ copied === 'code' ? 'Copied' : 'Copy code' }}
          </button>
        </div>

        <div v-if="usedBy.length" class="bl-callout is-tip">
          <p class="bl-callout-title">Used in our scripts</p>
          <ul>
            <li v-for="u in usedBy" :key="u.script + u.use">
              <a :href="u.link">{{ u.script }}</a>, {{ u.use.toLowerCase() }}
            </li>
          </ul>
        </div>

        <div v-if="selected.blank || selected.anim || selected.multi" class="bl-callout is-warning">
          <p v-if="selected.blank">No artwork exists for this ID in the reference images. Test it in game before you use it.</p>
          <p v-if="selected.anim">Animated in game. This shows one frame.</p>
          <p v-if="selected.multi">Has its own colours. A blip colour is multiplied over them, so tints can look muddy.</p>
        </div>

        <div class="bl-tags" aria-label="Search tags">
          <button v-for="t in selected.tags" :key="t" class="bl-tag" @click="searchFor(t)">{{ t }}</button>
        </div>

        <div class="bl-section">
          <div class="bl-field">
            <div class="bl-field-head">
              <span id="bl-colour-label">Colour</span>
              <span class="bl-field-value">{{ colourInfo ? `${colourInfo.id}, ${colourInfo.name}` : 'None set' }}</span>
            </div>
            <div class="bl-dots" role="radiogroup" aria-labelledby="bl-colour-label">
              <button
                class="bl-dot is-none"
                role="radio"
                :aria-checked="colour === null"
                aria-label="No colour"
                title="No colour set"
                @click="colour = null"
              />
              <button
                v-for="c in COLOURS"
                :key="c.id"
                class="bl-dot"
                :class="{ 'is-see': c.transparent }"
                role="radio"
                :aria-checked="colour === c.id"
                :aria-label="`${c.id}, ${c.name}`"
                :title="`${c.id}, ${c.name}`"
                :style="{ '--c': c.hex }"
                @click="pickColour(c.id)"
              />
            </div>
          </div>

          <div class="bl-field-grid">
            <div class="bl-field">
              <label class="bl-field-head" for="bl-scale">
                <span>Scale</span>
                <span class="bl-field-value">{{ scaleLabel }}</span>
              </label>
              <input id="bl-scale" v-model.number="scale" class="bl-range" type="range" min="0.4" max="1.6" step="0.05">
            </div>
            <div class="bl-field">
              <label class="bl-field-head" for="bl-name"><span>Name</span></label>
              <input id="bl-name" v-model="customName" class="bl-input" type="text" maxlength="60" :placeholder="selected.label">
            </div>
          </div>

          <div class="bl-field-row">
            <label class="bl-toggle">
              <input v-model="shortRange" type="checkbox">
              <span>Short range</span>
            </label>
            <button class="bl-link" @click="resetLook">Reset</button>
          </div>
          <p class="bl-hint">
            {{ shortRange
              ? 'Short range shows on the minimap only near the player, and always on the pause map.'
              : 'Long range sits on the minimap edge from anywhere, and on the pause map.' }}
          </p>
        </div>

        <div class="bl-code">
          <div class="bl-code-tabs" role="tablist" aria-label="Code format">
            <button role="tab" :aria-selected="codeKind === 'lua'" @click="setCode('lua')">Lua</button>
            <button role="tab" :aria-selected="codeKind === 'js'" @click="setCode('js')">JavaScript</button>
            <button role="tab" :aria-selected="codeKind === 'config'" @click="setCode('config')">Config</button>
            <button class="bl-code-copy" :class="{ 'is-copied': copied === 'code' }" @click="copy(code, 'code', 'Copied the code')">
              {{ copied === 'code' ? 'Copied' : 'Copy' }}
            </button>
          </div>
          <pre class="bl-pre"><code v-html="codeHtml" /></pre>
        </div>
        <p v-if="codeKind === 'config'" class="bl-hint">
          The blip table most of our scripts read. Some configs spell the keys
          <code>sprite</code>, <code>color</code>, <code>scale</code> and <code>label</code>;
          keep the spelling your config already uses.
        </p>

        <div v-if="similarList.length" class="bl-similar">
          <p class="bl-similar-title">Similar blips</p>
          <div class="bl-similar-row">
            <button
              v-for="b in similarList"
              :key="b.id"
              class="bl-mini"
              :title="`${b.id}, ${b.label}`"
              :aria-label="`${b.id}, ${b.label}`"
              @click="selectedId = b.id"
            >
              <span class="bl-swatch bl-swatch-sm"><BlipSprite :cell="b.cell" :size="26" :tint="tint" :faint="faint" /></span>
              <span class="bl-mini-id">{{ b.id }}</span>
            </button>
          </div>
        </div>
      </aside>
    </div>

    <p class="bl-source">
      Sprites and colour values are from the
      <a href="https://docs.fivem.net/docs/game-references/blips/" target="_blank" rel="noopener">FiveM game references</a>.
      The names, descriptions and search tags are written for this page.
      The same list as plain text is at <a href="/tools/blips.md" target="_blank" rel="noopener">/tools/blips.md</a>.
    </p>

    <p class="bl-visually-hidden" aria-live="polite">{{ announce }}</p>
  </div>
</template>
