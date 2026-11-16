<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import BlipSprite from './BlipSprite.vue'
import {
  BLIPS, BY_ID, CATEGORIES, COLOURS, COLOUR_BY_ID, EMPTY_IDS,
  highlight, search, snippet,
  type Blip, type CategoryKey, type SnippetKind,
} from './blips'
import './blips.css'

type Filter = 'all' | 'starred' | CategoryKey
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
    .filter((r) => f === 'all' || (f === 'starred' ? starred.value.has(r.blip.id) : r.blip.cat === f))
    .map((r) => r.blip)
})

/** Chip counts follow the search, so a chip says how many of these results it holds. */
const counts = computed(() => {
  const c: Record<string, number> = { all: matches.value.length, starred: 0 }
  for (const { blip } of matches.value) {
    c[blip.cat] = (c[blip.cat] ?? 0) + 1
    if (starred.value.has(blip.id)) c.starred++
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
  if (cat && (cat === 'starred' || CATEGORIES.some((c) => c.key === cat))) filter.value = cat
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
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onWindowKey, true)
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
      <h1 class="bl-title">Blip library</h1>
      <p class="bl-lede">
        Every GTA V map blip, searchable by what it shows or what you need it for.
        Pick one, try it in any blip colour and size, then copy the code.
      </p>
      <p class="bl-meta">
        {{ spriteCount }} sprites and {{ COLOURS.length }} colours from game build 3258.
        <span class="bl-keys">Press <kbd>/</kbd> to search, arrow keys to move, <kbd>C</kbd> to copy an ID.</span>
      </p>
    </header>

    <section class="bl-console" aria-label="Blip library">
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
            placeholder="Try barber, weed, boat or an ID"
            @keydown="onSearchKey"
          >
          <kbd v-if="!query" class="bl-search-key" aria-hidden="true">/</kbd>
        </label>

        <div class="bl-views" role="tablist" aria-label="View">
          <button
            role="tab"
            :aria-selected="view === 'sprites'"
            :class="{ on: view === 'sprites' }"
            @click="view = 'sprites'"
          >Sprites</button>
          <button
            role="tab"
            :aria-selected="view === 'colours'"
            :class="{ on: view === 'colours' }"
            @click="view = 'colours'"
          >Colours</button>
        </div>
      </div>

      <div v-show="view === 'sprites'" class="bl-chips" role="group" aria-label="Filter by category">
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
          <BlipSprite :cell="BY_ID.get(c.icon)!.cell" :size="16" />
          {{ c.label }} <span class="bl-chip-n">{{ counts[c.key] ?? 0 }}</span>
        </button>
        <button
          class="bl-chip"
          :aria-pressed="filter === 'starred'"
          @click="filter = filter === 'starred' ? 'all' : 'starred'"
        >
          <svg class="bl-star-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" /></svg>
          Starred <span class="bl-chip-n">{{ counts.starred }}</span>
        </button>
        <label class="bl-toggle">
          <input v-model="showBlank" type="checkbox">
          <span>Include the {{ blankCount }} IDs with no artwork</span>
        </label>
      </div>

      <div class="bl-body">
        <!-- Sprites -->
        <div v-show="view === 'sprites'" class="bl-results">
          <p class="bl-count" aria-live="polite">{{ resultLine }}</p>

          <div v-if="emptyIdHit !== null" class="bl-note">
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
              :class="{ 'is-blank': b.blank }"
              role="option"
              :aria-selected="b.id === selectedId"
              :aria-label="`${b.id}, ${b.label}`"
              :tabindex="b.id === selectedId ? 0 : -1"
              :title="b.looks ? `${b.label}: ${b.looks}` : b.label"
              @click="select(b, true)"
            >
              <span class="bl-tile-art">
                <BlipSprite v-if="!b.blank" :cell="b.cell" :size="40" :tint="tint" :faint="faint" />
                <span v-else class="bl-tile-none">No art</span>
              </span>
              <span class="bl-tile-id">{{ b.id }}</span>
              <span class="bl-tile-label">{{ b.label }}</span>
              <span v-if="starred.has(b.id)" class="bl-tile-star" aria-hidden="true" />
            </button>
          </div>

          <div v-else-if="emptyIdHit === null" class="bl-empty">
            <p class="bl-empty-title">No blip matches “{{ query.trim() }}”{{ filter !== 'all' ? ' in this category' : '' }}.</p>
            <p>Try a plainer word for what the icon shows or what it is for.</p>
            <div class="bl-empty-try">
              <button v-for="w in ['house', 'car', 'shop', 'gun', 'hospital', 'boat']" :key="w" class="bl-chip" @click="searchFor(w)">{{ w }}</button>
              <button v-if="filter !== 'all'" class="bl-chip" @click="filter = 'all'">Search every category</button>
            </div>
          </div>
        </div>

        <!-- Colours -->
        <div v-show="view === 'colours'" class="bl-results">
          <p class="bl-count">
            {{ COLOURS.length }} blip colours, each shown on blip {{ selected.id }}, {{ selected.label }}.
            Pick one to use it.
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
              <span class="bl-colour-art">
                <BlipSprite v-if="!selected.blank" :cell="selected.cell" :size="34" :tint="c.hex" :faint="c.transparent" />
              </span>
              <span class="bl-colour-swatch" :style="{ background: c.hex }" />
              <span class="bl-colour-id">{{ c.id }}</span>
              <span class="bl-colour-name">{{ c.name }}</span>
              <span class="bl-colour-hex">{{ c.hex }}</span>
              <span v-if="c.variants.length" class="bl-colour-var">
                Also {{ c.variants.map((v) => `${v.name.toLowerCase()} when ${v.kind}`).join(', ') }}
              </span>
            </button>
          </div>
          <p class="bl-fineprint">
            Colours marked transparent draw see-through in game. The friendly and enemy shades are
            what <code>SetBlipAsFriendly</code> switches between.
          </p>
        </div>

        <!-- Detail -->
        <div v-if="sheetOpen" class="bl-scrim" aria-hidden="true" @click="sheetOpen = false" />
        <aside class="bl-detail" :class="{ 'is-open': sheetOpen }" aria-label="Selected blip">
          <button class="bl-sheet-close" aria-label="Close" @click="sheetOpen = false">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>

          <div class="bl-radar" :class="{ 'is-short': shortRange }">
            <svg class="bl-radar-map" viewBox="0 0 360 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect width="360" height="210" class="w" />
              <path class="l" d="M-10 120 C40 96 70 112 112 92 S190 40 236 52 300 30 370 44 L370 230 L-10 230 Z" />
              <path class="l2" d="M210 210 C224 172 262 160 300 166 S350 150 370 140 L370 230 L200 230 Z" />
              <path class="l" d="M18 18 C40 8 70 14 74 30 S52 58 30 52 6 34 18 18 Z" />
              <path class="r" d="M0 168 L120 148 L180 128 L262 112 L370 104" />
              <path class="r" d="M180 128 L176 210" />
              <path class="r" d="M150 92 L180 128" />
              <path class="r2" d="M262 112 L250 68 L268 30" />
              <path class="r2" d="M60 210 L96 156" />
              <path class="r2" d="M300 210 L292 110" />
              <path class="route" :style="{ stroke: tint ?? '#c7a8ff' }" d="M180 128 L262 112 L256 88" />
            </svg>
            <span class="bl-radar-player">
              <BlipSprite :cell="BY_ID.get(6)!.cell" :size="22" />
            </span>
            <span class="bl-radar-blip" :style="{ '--b': `${Math.round(26 * scale)}px` }">
              <BlipSprite v-if="!selected.blank" :cell="selected.cell" :size="Math.round(26 * scale)" :tint="tint" :faint="faint" />
              <span v-else class="bl-radar-none">?</span>
            </span>
            <span class="bl-radar-legend">
              <BlipSprite v-if="!selected.blank" :cell="selected.cell" :size="16" :tint="tint" :faint="faint" />
              {{ blipName }}
            </span>
          </div>
          <p class="bl-radar-note">
            {{ shortRange
              ? 'Short range: on the minimap only when the player is close. Always on the pause map.'
              : 'Long range: on the minimap edge from anywhere, and on the pause map.' }}
          </p>

          <div class="bl-ident">
            <div class="bl-ident-art">
              <BlipSprite v-if="!selected.blank" :cell="selected.cell" :size="72" :tint="tint" :faint="faint" />
              <span v-else class="bl-tile-none">No art</span>
            </div>
            <button
              class="bl-ident-id"
              :class="{ 'is-copied': copied === 'id' }"
              :aria-label="`Copy ID ${selected.id}`"
              @click="copy(String(selected.id), 'id', `Copied ID ${selected.id}`)"
            >
              <span class="bl-ident-num">{{ selected.id }}</span>
              <span class="bl-ident-hint">{{ copied === 'id' ? 'Copied' : 'Copy ID' }}</span>
            </button>
            <button
              class="bl-star"
              :aria-pressed="isStarred"
              :aria-label="isStarred ? 'Remove star' : 'Star this blip'"
              :title="isStarred ? 'Remove star (S)' : 'Star this blip (S)'"
              @click="toggleStar()"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" /></svg>
            </button>
          </div>

          <h2 class="bl-name">{{ selected.label }}</h2>
          <p class="bl-looks">
            <template v-if="selected.looks">{{ selected.looks }}. </template>
            {{ selectedCategory?.label }}.
          </p>
          <button
            class="bl-internal"
            :class="{ 'is-copied': copied === 'name' }"
            :title="copied === 'name' ? 'Copied' : 'Copy the internal name'"
            @click="copy(selected.name, 'name', `Copied ${selected.name}`)"
          >
            <code>{{ selected.name }}</code>
          </button>

          <ul v-if="selected.blank || selected.anim || selected.multi" class="bl-flags">
            <li v-if="selected.blank">No artwork exists for this ID in the reference images. Test it in game before you use it.</li>
            <li v-if="selected.anim">Animated in game. This shows its first frame.</li>
            <li v-if="selected.multi">Has its own colours. A blip colour is multiplied over them, so tints can look muddy.</li>
          </ul>

          <div class="bl-tags" aria-label="Search tags">
            <button v-for="t in selected.tags" :key="t" class="bl-tag" @click="searchFor(t)">{{ t }}</button>
          </div>

          <div class="bl-controls">
            <div class="bl-field">
              <div class="bl-field-head">
                <span id="bl-colour-label">Colour</span>
                <span class="bl-field-value">
                  {{ colourInfo ? `${colourInfo.id}, ${colourInfo.name}` : 'Sprite colours' }}
                </span>
              </div>
              <div class="bl-swatches" role="radiogroup" aria-labelledby="bl-colour-label">
                <button
                  class="bl-swatch is-none"
                  role="radio"
                  :aria-checked="colour === null"
                  title="No colour set"
                  @click="colour = null"
                />
                <button
                  v-for="c in COLOURS"
                  :key="c.id"
                  class="bl-swatch"
                  role="radio"
                  :aria-checked="colour === c.id"
                  :aria-label="`${c.id}, ${c.name}`"
                  :title="`${c.id}, ${c.name}`"
                  :style="{ '--c': c.hex }"
                  :class="{ 'is-see': c.transparent }"
                  @click="pickColour(c.id)"
                />
              </div>
            </div>

            <div class="bl-field">
              <label class="bl-field-head" for="bl-scale">
                <span>Scale</span>
                <span class="bl-field-value">{{ scaleLabel }}</span>
              </label>
              <input id="bl-scale" v-model.number="scale" class="bl-range" type="range" min="0.4" max="1.6" step="0.05">
            </div>

            <div class="bl-field">
              <label class="bl-field-head" for="bl-name">
                <span>Name on the map</span>
              </label>
              <input
                id="bl-name"
                v-model="customName"
                class="bl-text"
                type="text"
                maxlength="60"
                :placeholder="selected.label"
              >
            </div>

            <div class="bl-field bl-field-row">
              <label class="bl-toggle">
                <input v-model="shortRange" type="checkbox">
                <span>Short range</span>
              </label>
              <button class="bl-link" @click="resetLook">Reset look</button>
            </div>
          </div>

          <div class="bl-code">
            <div class="bl-code-tabs" role="tablist" aria-label="Code format">
              <button role="tab" :aria-selected="codeKind === 'lua'" :class="{ on: codeKind === 'lua' }" @click="setCode('lua')">Lua</button>
              <button role="tab" :aria-selected="codeKind === 'js'" :class="{ on: codeKind === 'js' }" @click="setCode('js')">JavaScript</button>
              <button role="tab" :aria-selected="codeKind === 'config'" :class="{ on: codeKind === 'config' }" @click="setCode('config')">Config</button>
              <button
                class="bl-code-copy"
                :class="{ 'is-copied': copied === 'code' }"
                @click="copy(code, 'code', 'Copied the code')"
              >{{ copied === 'code' ? 'Copied' : 'Copy code' }}</button>
            </div>
            <pre class="bl-pre"><code v-html="codeHtml" /></pre>
            <p v-if="codeKind === 'config'" class="bl-fineprint">
              The blip table most of our scripts read. Some configs spell the keys
              <code>sprite</code>, <code>color</code>, <code>scale</code> and <code>label</code>;
              keep the spelling your config already uses.
            </p>
          </div>
        </aside>
      </div>
    </section>

    <p class="bl-source">
      Sprites and colour values are from the
      <a href="https://docs.fivem.net/docs/game-references/blips/" target="_blank" rel="noopener">FiveM game references</a>.
      The names, descriptions and search tags are written for this page.
      The same list as plain text is at <a href="/tools/blips.md" target="_blank" rel="noopener">/tools/blips.md</a>.
    </p>

    <p class="bl-visually-hidden" aria-live="polite">{{ announce }}</p>
  </div>
</template>
