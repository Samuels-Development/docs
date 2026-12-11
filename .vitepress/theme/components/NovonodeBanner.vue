<script setup lang="ts">
import { NOVONODE_CODE, NOVONODE_DISCOUNT, novonodeUrl, useCopyCode } from '../novonode'

const { copied, copy } = useCopyCode()
const href = novonodeUrl('home-banner')
const toolsHref = novonodeUrl('home-banner-tools', '/tools/fivem-malware-scanner/')
</script>

<template>
  <div class="nn-wrap">
    <section class="nn-banner" aria-labelledby="nn-banner-title">
      <div class="nn-main">
        <div class="nn-brand">
          <a :href="href" target="_blank" rel="sponsored noopener" class="nn-logo">
            <img src="/partners/novonode/logo.webp" alt="Novonode" width="642" height="176" loading="lazy" decoding="async" />
          </a>
          <span class="nn-tag">Hosting partner</span>
        </div>
        <div class="nn-title" id="nn-banner-title" role="heading" aria-level="2">Host your city on Novonode.</div>
        <p class="nn-lede">All-in-one FiveM servers that arrive fully set up and ready to join.</p>
        <ul class="nn-facts">
          <li>Hardware built in-house</li>
          <li>DDoS protection included</li>
          <li>FiveM support around the clock</li>
        </ul>
        <div class="nn-actions">
          <a :href="href" target="_blank" rel="sponsored noopener" class="nn-cta">
            Get {{ NOVONODE_DISCOUNT }} off
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
          </a>
          <a :href="toolsHref" target="_blank" rel="sponsored noopener" class="nn-link">Free malware scanner for your resources</a>
        </div>
      </div>
      <div class="nn-stub">
        <p class="nn-value">
          <span class="nn-num">{{ NOVONODE_DISCOUNT }}</span>
          <span class="nn-what">off your<br />first payment</span>
        </p>
        <button type="button" class="nn-code" :aria-label="`Copy the code ${NOVONODE_CODE}`" @click="copy">
          <span class="nn-code-label">Code</span>
          <span class="nn-code-value" data-code>{{ NOVONODE_CODE }}</span>
          <span class="nn-copy" aria-hidden="true">{{ copied ? 'Copied' : 'Copy' }}</span>
        </button>
        <span class="nn-sr" aria-live="polite">{{ copied ? 'Code copied' : '' }}</span>
      </div>
    </section>
  </div>
</template>

<style scoped>
@font-face {
  font-family: 'Novonode Oswald';
  src: url('/partners/novonode/oswald-latin.woff2') format('woff2');
  font-weight: 500 700;
  font-display: swap;
  unicode-range: U+0000-00FF;
}

.nn-wrap { container-type: inline-size; margin: 36px 0 8px; }

.nn-banner {
  --nn-coral: #fe6e6e;
  --nn-coral-deep: #ef5b5f;
  --nn-on-coral: #1a0707;
  --nn-ink: #f8eeee;
  --nn-dim: #c8a6a7;
  --nn-grain: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 324px;
  overflow: hidden;
  border-radius: 16px;
  color: var(--nn-ink);
  font-family: var(--vp-font-family-base);
  text-align: left;
  background:
    radial-gradient(90% 130% at 0% 0%, #42121499 0%, transparent 60%),
    linear-gradient(155deg, #2b0b0d 0%, #170607 78%);
  box-shadow: inset 0 0 0 1px #ff9c9c14, 0 30px 60px -36px #000c;
}
.nn-banner::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--nn-grain);
  opacity: .09;
  pointer-events: none;
}
.nn-banner::after {
  content: '';
  position: absolute;
  z-index: -1;
  top: 50%;
  right: 180px;
  width: 400px;
  aspect-ratio: 1;
  translate: 0 -50%;
  background: linear-gradient(160deg, #4a1517, #33100f);
  -webkit-mask: url('/partners/novonode/mark.webp') center / contain no-repeat;
  mask: url('/partners/novonode/mark.webp') center / contain no-repeat;
  pointer-events: none;
}

.nn-main { min-width: 0; padding: 32px 36px 34px; }
.nn-brand { display: flex; align-items: center; gap: 16px; }
.nn-logo { display: block; line-height: 0; text-decoration: none; }
.nn-logo img { width: auto; height: 32px; }
.nn-tag { padding-left: 16px; border-left: 1px solid #ffb3b326; color: var(--nn-dim); font-size: 12px; font-weight: 500; line-height: 1.4; }

.nn-title { margin: 22px 0 8px; color: var(--nn-ink); font-size: 30px; font-weight: 650; line-height: 1.1; letter-spacing: -.025em; }
.nn-lede { max-width: 52ch; margin: 0; color: var(--nn-dim); font-size: 15px; line-height: 1.55; text-wrap: pretty; }

.nn-facts { display: flex; flex-wrap: wrap; gap: 8px 20px; margin: 16px 0 0; padding: 0; list-style: none; }
.nn-facts li { display: inline-flex; align-items: center; gap: 8px; margin: 0; color: #eed9d9; font-size: 13px; font-weight: 500; line-height: 1.4; }
.nn-facts li::before {
  content: '';
  width: 14px;
  height: 14px;
  flex: none;
  border-radius: 50%;
  background: var(--nn-coral) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M4 7.2 6.1 9.3 10 5' fill='none' stroke='%231a0707' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center / 14px no-repeat;
}

.nn-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 22px; margin-top: 24px; }
.nn-cta {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-height: 44px;
  padding: 0 18px 0 20px;
  border-radius: 9px;
  background: var(--nn-ink);
  color: var(--nn-on-coral);
  font-size: 14px;
  font-weight: 650;
  text-decoration: none;
  transition: background .2s, transform .2s;
}
.nn-cta:hover { background: #fff; color: var(--nn-on-coral); transform: translateY(-1px); }
.nn-link { color: var(--nn-dim); font-size: 13px; font-weight: 500; text-decoration: underline; text-decoration-color: #ffb3b340; text-underline-offset: 4px; }
.nn-link:hover { color: var(--nn-ink); text-decoration-color: currentColor; }

.nn-stub {
  --bite: 6px;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 18px;
  padding: 28px 28px 28px 40px;
  color: var(--nn-on-coral);
  background:
    radial-gradient(120% 90% at 100% 0%, #ff8e8b 0%, transparent 60%),
    linear-gradient(170deg, var(--nn-coral), var(--nn-coral-deep));
  -webkit-mask: radial-gradient(circle at 0 9px, #0000 var(--bite), #000 calc(var(--bite) + .5px)) 0 0 / 100% 18px repeat-y;
  mask: radial-gradient(circle at 0 9px, #0000 var(--bite), #000 calc(var(--bite) + .5px)) 0 0 / 100% 18px repeat-y;
}
.nn-stub::before { content: ''; position: absolute; inset: 0 auto 0 17px; border-left: 2px dashed #1a07072e; }
.nn-stub::after { content: ''; position: absolute; inset: 0; background: var(--nn-grain); opacity: .1; mix-blend-mode: multiply; pointer-events: none; }

.nn-value { display: flex; align-items: flex-end; gap: 12px; margin: 0; }
.nn-num { font: 700 76px/.78 'Novonode Oswald', 'Oswald', Impact, sans-serif; letter-spacing: -.01em; }
.nn-what { padding-bottom: 2px; font-size: 13.5px; font-weight: 650; line-height: 1.2; white-space: nowrap; }

.nn-code {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 8px 8px 8px 14px;
  border: 2px dashed #1a070766;
  border-radius: 10px;
  background: #fff3f32e;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: copy;
  transition: background .2s, border-color .2s;
}
.nn-code:hover { background: #fff3f352; border-color: #1a07079e; }
.nn-code:focus-visible { outline: 2px solid var(--nn-on-coral); outline-offset: 3px; }
.nn-code-label { font-size: 11px; font-weight: 600; opacity: .72; }
.nn-code-value { flex: 1; font: 600 28px/1 'Novonode Oswald', 'Oswald', Impact, sans-serif; letter-spacing: .01em; }
.nn-copy { min-width: 60px; padding: 7px 10px; border-radius: 7px; background: var(--nn-on-coral); color: #ffd6d6; font-size: 12px; font-weight: 600; line-height: 1.2; text-align: center; }
.nn-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@container (max-width: 700px) {
  .nn-banner { grid-template-columns: 1fr; }
  .nn-banner::after { top: 30%; right: -90px; width: 320px; }
  .nn-main { padding: 26px 22px 28px; }
  .nn-title { font-size: 26px; }
  .nn-stub {
    padding: 32px 22px 24px;
    -webkit-mask: radial-gradient(circle at 9px 0, #0000 var(--bite), #000 calc(var(--bite) + .5px)) 0 0 / 18px 100% repeat-x;
    mask: radial-gradient(circle at 9px 0, #0000 var(--bite), #000 calc(var(--bite) + .5px)) 0 0 / 18px 100% repeat-x;
  }
  .nn-stub::before { inset: 17px 0 auto 0; border-left: 0; border-top: 2px dashed #1a07072e; }
  .nn-num { font-size: 68px; }
}
@container (max-width: 380px) {
  .nn-brand { flex-wrap: wrap; gap: 10px 14px; }
  .nn-logo img { height: 26px; }
  .nn-code-value { font-size: 24px; }
}

@media (prefers-reduced-motion: reduce) {
  .nn-cta { transition: none; }
  .nn-cta:hover { transform: none; }
}
</style>
