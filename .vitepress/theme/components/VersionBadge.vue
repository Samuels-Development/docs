<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  repo: { type: String, required: true },
  fallback: { type: String, default: '' },
})

const version = ref(props.fallback)

const sources = [
  async () => {
    const res = await fetch(`https://api.github.com/repos/sd-versions/${props.repo}/tags`)
    if (!res.ok) return null
    const tags = await res.json()
    return tags[0]?.name ?? null
  },
  async () => {
    const res = await fetch(`https://api.github.com/repos/Samuels-Development/${props.repo}/releases/latest`)
    if (!res.ok) return null
    const release = await res.json()
    return release.tag_name ?? null
  },
]

onMounted(async () => {
  for (const source of sources) {
    try {
      const tag = await source()
      if (tag) {
        version.value = tag.replace(/^v/, '')
        return
      }
    } catch {
      // try the next source, then keep the fallback
    }
  }
})
</script>

<template>
  <Badge v-if="version" type="tip" :text="'v' + version" />
</template>
