<script setup lang="ts">
import { nextTick } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import IconGitHub from './IconGitHub.vue'

type SectionId = 'projects' | 'about'

const route = useRoute()
const router = useRouter()

// Real hrefs keep the section links semantic and usable in a new tab; normal
// clicks are intercepted below so the hash router URL stays clean.
const projectHref = router.resolve({ path: '/', hash: '#projects' }).href
const aboutHref = router.resolve({ path: '/', hash: '#about' }).href

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function afterNextPaint() {
  return new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
  })
}

function handleHomeClick() {
  if (route.path === '/') {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
  }
}

async function scrollToSection(id: SectionId) {
  if (route.path !== '/') {
    await router.push('/')
    await nextTick()
    // Let the router finish its own scroll-to-top before scrolling to a section.
    await afterNextPaint()
  }

  document.getElementById(id)?.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  })
}
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink to="/" class="brand" aria-label="Shiqi — home" @click="handleHomeClick">
        Shiqi<span class="brand__dot" aria-hidden="true">.</span>
      </RouterLink>

      <nav class="nav" aria-label="Primary">
        <RouterLink
          to="/"
          class="nav__link"
          :class="{ 'is-active': route.path === '/' }"
          @click="handleHomeClick"
        >
          Home
        </RouterLink>
        <a class="nav__link" :href="projectHref" @click.prevent="scrollToSection('projects')">
          Projects
        </a>
        <a class="nav__link" :href="aboutHref" @click.prevent="scrollToSection('about')">
          About
        </a>
        <a
          class="nav__icon"
          href="https://github.com/shushiqi"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile (opens in a new tab)"
        >
          <IconGitHub />
        </a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  padding-top: 8px;
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  height: 72px;
  border-bottom: 1px solid var(--line);
}

.brand {
  flex: none;
  color: var(--text);
  font-size: 15px;
  font-weight: 650;
  line-height: 1;
  letter-spacing: -0.015em;
}

.brand:hover {
  color: var(--text);
}

.brand__dot {
  color: var(--accent);
}

.nav {
  display: flex;
  align-items: center;
  gap: clamp(15px, 2.6vw, 26px);
}

.nav__link {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 6px 0;
  border: 0;
  background: none;
  color: var(--muted);
  font: inherit;
  font-size: 13.5px;
  line-height: 1.4;
  letter-spacing: 0.005em;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.16s ease;
}

.nav__link:hover,
.nav__link.is-active {
  color: var(--text);
}

.nav__link.is-active::after {
  content: "";
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 1px;
  background: var(--text);
}

.nav__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-left: 1px;
  color: var(--muted);
  font-size: 17px;
  transition: color 0.16s ease;
}

.nav__icon:hover {
  color: var(--text);
}

@media (max-width: 480px) {
  .site-header {
    padding-top: 2px;
  }

  .header-inner {
    height: 64px;
    gap: 12px;
  }

  .nav {
    gap: 14px;
  }

  .nav__link {
    font-size: 13px;
  }
}

@media (max-width: 360px) {
  .nav {
    gap: 11px;
  }

  .brand {
    font-size: 14px;
  }

  .nav__link {
    font-size: 12.5px;
  }
}
</style>
