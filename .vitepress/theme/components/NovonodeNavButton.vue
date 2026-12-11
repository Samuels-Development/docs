<script setup lang="ts">
import { NOVONODE_CODE, NOVONODE_DISCOUNT, novonodeUrl } from '../novonode'

const href = novonodeUrl('nav')
</script>

<template>
  <a
    class="nn-navbtn"
    :href="href"
    target="_blank"
    rel="sponsored noopener"
    :aria-label="`Server hosting at Novonode, ${NOVONODE_DISCOUNT} off with code ${NOVONODE_CODE} (opens in a new tab)`"
    :title="`Novonode server hosting, ${NOVONODE_DISCOUNT} off with code ${NOVONODE_CODE}`"
  >
    <img src="/partners/novonode/mark-64.webp" alt="" width="18" height="18" decoding="async" />
    <span class="nn-navbtn-text">{{ NOVONODE_DISCOUNT }} off hosting</span>
  </a>
</template>

<style scoped>
.nn-navbtn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  margin-left: 14px;
  padding: 0 12px 0 8px;
  border-radius: 8px;
  background: linear-gradient(160deg, #2b0b0d, #1c0809);
  box-shadow: inset 0 0 0 1px #ff9c9c2e;
  color: #f8eeee;
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  text-decoration: none;
  transition: box-shadow .2s, background .2s;
}
.nn-navbtn:hover { background: linear-gradient(160deg, #3a0f11, #230a0b); box-shadow: inset 0 0 0 1px #fe6e6e8c; }
.nn-navbtn:focus-visible { outline: 2px solid #fe6e6e; outline-offset: 2px; }
.nn-navbtn img { width: 18px; height: 18px; flex: none; }

/* Under 960 px the bar is busy with the menu button; keep the mark alone. */
@media (max-width: 959px) {
  .nn-navbtn { margin-left: 4px; padding: 0 7px; }
  .nn-navbtn-text { display: none; }
}
</style>
