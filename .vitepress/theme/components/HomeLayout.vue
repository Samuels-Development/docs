<script setup>
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import { computed } from 'vue'
import ComingSoon from './ComingSoon.vue'
import NovonodeCard from './NovonodeCard.vue'
import NovonodeNavButton from './NovonodeNavButton.vue'

const { Layout } = DefaultTheme
const { frontmatter, page } = useData()

const showComingSoon = computed(() => frontmatter.value.pageClass === 'coming-soon')
const comingSoonTitle = computed(() => frontmatter.value.comingSoonTitle || 'Vehicle Hacking Device')
const hasAside = computed(() => (frontmatter.value.layout ?? 'doc') === 'doc' && frontmatter.value.aside !== false)
const isHome = computed(() => page.value.relativePath === 'index.md')
</script>

<template>
  <Layout>
    <template #nav-bar-content-after><NovonodeNavButton /></template>
    <template #aside-top><NovonodeCard placement="aside" /></template>
    <template #sidebar-nav-after><NovonodeCard v-if="!isHome" placement="sidebar" :class="{ 'nn-card--always': !hasAside }" /></template>
  </Layout>
  <ComingSoon v-if="showComingSoon" :title="comingSoonTitle" />
</template>
