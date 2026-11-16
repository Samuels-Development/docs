<script setup lang="ts">
/**
 * One sprite cut from the shared sheet, optionally tinted.
 *
 * The game tints a blip by multiplying the sprite with the blip colour, so
 * white parts take the colour and dark outlines stay dark. The same happens
 * here: the sheet is the background, the colour is multiplied over it, and the
 * sheet again as a mask trims the colour back to the sprite's own shape.
 */
import { computed } from 'vue'
import { SHEET_COLUMNS } from './blips'

const props = withDefaults(
  defineProps<{ cell: number; size?: number; tint?: string | null; faint?: boolean }>(),
  { size: 40, tint: null, faint: false },
)

const style = computed(() => ({
  '--s': `${props.size}px`,
  '--x': props.cell % SHEET_COLUMNS,
  '--y': Math.floor(props.cell / SHEET_COLUMNS),
  '--tint': props.tint ?? '#ffffff',
}))
</script>

<template>
  <span class="bl-spr" :class="{ 'is-faint': faint }" :style="style" aria-hidden="true" />
</template>
