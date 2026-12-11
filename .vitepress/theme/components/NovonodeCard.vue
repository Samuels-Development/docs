<script setup lang="ts">
import { NOVONODE_CODE, NOVONODE_DISCOUNT, novonodeUrl, useCopyCode } from '../novonode'

const props = defineProps<{ placement: 'aside' | 'sidebar' }>()
const { copied, copy } = useCopyCode()
const href = novonodeUrl(props.placement)
</script>

<template>
  <aside class="nn-card" :class="`nn-card--${placement}`" aria-label="Hosting partner">
    <div class="nn-card-head">
      <a :href="href" target="_blank" rel="sponsored noopener" class="nn-card-logo">
        <img src="/partners/novonode/logo.webp" alt="Novonode" width="642" height="176" loading="lazy" decoding="async" />
      </a>
      <span class="nn-card-tag">Hosting partner</span>
    </div>
    <p class="nn-card-text">FiveM hosting, {{ NOVONODE_DISCOUNT }} off your first payment with</p>
    <button type="button" class="nn-card-code" :aria-label="`Copy the code ${NOVONODE_CODE}`" @click="copy">
      <span data-code>{{ NOVONODE_CODE }}</span>
      <span class="nn-card-state" aria-hidden="true">{{ copied ? 'Copied' : 'Copy' }}</span>
    </button>
    <a :href="href" target="_blank" rel="sponsored noopener" class="nn-card-cta">
      Get server hosting
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
    </a>
    <span class="nn-sr" aria-live="polite">{{ copied ? 'Code copied' : '' }}</span>
  </aside>
</template>

<style scoped>
@font-face {
  font-family: 'Novonode Oswald';
  src: url('/partners/novonode/oswald-latin.woff2') format('woff2');
  font-weight: 500 700;
  font-display: swap;
  unicode-range: U+0000-00FF;
}

.nn-card {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  gap: 9px;
  margin: 0 0 22px;
  padding: 14px 14px 14px;
  overflow: hidden;
  border-radius: 12px;
  color: #f8eeee;
  font-family: var(--vp-font-family-base);
  background:
    radial-gradient(120% 90% at 0% 0%, #42121499 0%, transparent 65%),
    linear-gradient(160deg, #2b0b0d, #170607);
  box-shadow: inset 0 0 0 1px #ff9c9c1c;
}
/* Their mark, tone-on-tone in the corner. */
.nn-card::after {
  content: '';
  position: absolute;
  z-index: -1;
  right: -46px;
  bottom: -40px;
  width: 150px;
  aspect-ratio: 1;
  background: #3c1113;
  -webkit-mask: url('/partners/novonode/mark.webp') center / contain no-repeat;
  mask: url('/partners/novonode/mark.webp') center / contain no-repeat;
  pointer-events: none;
}
.nn-card-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.nn-card-logo { display: block; width: fit-content; line-height: 0; }
.nn-card-logo img { width: auto; height: 24px; }
.nn-card-text { margin: 0; color: #d8b8b9; font-size: 12.5px; font-weight: 500; line-height: 1.45; }
.nn-card-code {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 6px 5px 10px;
  border: 1px dashed #fe6e6e99;
  border-radius: 8px;
  background: #fe6e6e1a;
  color: #fe6e6e;
  font: 600 19px/1.1 'Novonode Oswald', 'Oswald', Impact, sans-serif;
  letter-spacing: .02em;
  cursor: copy;
  transition: background .2s, border-color .2s;
}
.nn-card-code:hover { background: #fe6e6e2e; border-color: #fe6e6e; }
.nn-card-code:focus-visible { outline: 2px solid #fe6e6e; outline-offset: 2px; }
.nn-card-state { padding: 4px 8px; border-radius: 5px; background: #fe6e6e; color: #1a0707; font: 600 11px/1.2 var(--vp-font-family-base); letter-spacing: 0; }
.nn-card-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 34px;
  border-radius: 8px;
  background: #f8eeee;
  color: #1a0707;
  font-size: 12.5px;
  font-weight: 650;
  text-decoration: none;
  transition: background .2s;
}
.nn-card-cta:hover { background: #fff; color: #1a0707; }
.nn-card-tag { color: #a98586; font-size: 10px; font-weight: 500; line-height: 1.2; white-space: nowrap; }
.nn-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* The aside only exists from 1280 px; below that, and on pages without an aside, the sidebar carries the card. */
.nn-card--sidebar { margin: 28px 0 24px; }
@media (min-width: 1280px) { .nn-card--sidebar:not(.nn-card--always) { display: none; } }
</style>
