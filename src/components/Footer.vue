<script setup lang="ts">
import { RouterLink } from 'vue-router'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <p class="footer-copy">© {{ year }} Shiqi</p>
      <RouterLink to="/blog" class="footer-link">Old Blog</RouterLink>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: auto;
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 22px;
  padding-bottom: 34px;
  border-top: 1px solid var(--line);
}

.footer-copy,
.footer-link {
  color: #a3a3a3;
  font-size: 12px;
  line-height: 1.5;
  letter-spacing: 0.01em;
}

.footer-link {
  transition: color 0.16s ease;
}

.footer-link:hover {
  color: var(--accent);
}
</style>
