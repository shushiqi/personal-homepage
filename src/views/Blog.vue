<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="blog container">
    <h1 class="blog__title">Blog Archive</h1>
    <p class="blog__lead">Historical articles will be migrated here.</p>
    <RouterLink to="/" class="blog__back">
      <span class="blog__back-arrow" aria-hidden="true">←</span>
      Back to home
    </RouterLink>
  </div>
</template>

<style scoped>
.blog {
  padding-top: 92px;
  padding-bottom: 120px;
}

.blog__title {
  margin: 0;
  color: var(--text);
  font-size: clamp(2rem, 5.2vw, 2.6rem);
  font-weight: 650;
  line-height: 1.15;
  letter-spacing: -0.035em;
}

.blog__lead {
  margin: 16px 0 0;
  color: var(--muted);
  font-size: 16px;
  line-height: 1.7;
}

.blog__back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 36px;
  color: var(--accent);
  font-size: 14px;
  line-height: 1.5;
  transition: color 0.16s ease;
}

.blog__back:hover {
  color: var(--accent-hover);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.blog__back-arrow {
  display: inline-block;
  transition: transform 0.16s ease;
}

.blog__back:hover .blog__back-arrow {
  transform: translateX(-2px);
}

@media (max-width: 720px) {
  .blog {
    padding-top: 64px;
    padding-bottom: 84px;
  }

  .blog__lead {
    font-size: 15px;
  }

  .blog__back {
    margin-top: 30px;
  }
}
</style>
