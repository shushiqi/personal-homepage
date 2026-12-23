<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppHeader from './components/Header.vue'
import AppFooter from './components/Footer.vue'

function skipToContent() {
  const main = document.getElementById('main-content')
  main?.focus({ preventScroll: true })
  main?.scrollIntoView({ block: 'start' })
}
</script>

<template>
  <div class="site-shell">
    <a class="skip-link" href="#main-content" @click.prevent="skipToContent">Skip to content</a>
    <AppHeader />
    <main id="main-content" class="site-main" tabindex="-1">
      <RouterView />
    </main>
    <AppFooter />
  </div>
</template>
