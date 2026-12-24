<script setup lang="ts">
import type { Project } from '../data/projects'
import IconGitHub from './IconGitHub.vue'

defineProps<{
  project: Project
}>()

const openUrl = (url: string) => {
  window.open(url, '_blank', 'noopener noreferrer')
}
</script>

<template>
  <article class="project">
    <div class="project__head">
      <h3 class="project__title">
        <div :href="project.url" target="_blank" rel="noopener noreferrer">
          {{ project.name }}<span v-if="project.url" class="project__arrow" aria-hidden="true" @click="openUrl(project.url|| '')">在线地址</span>
        </div>
      </h3>
      <a
        class="project__repo"
        :href="project.githubUrl"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="`${project.name} on GitHub (opens in a new tab)`"
      >
        <IconGitHub />
        <span>GitHub</span>
      </a>
    </div>

    <!-- <p class="project__desc">{{ project.description }}</p> -->
    <p class="project__desc-zh" lang="zh-CN">{{ project.descriptionZh }}</p>

    <ul class="project__stack" aria-label="Tech stack">
      <li v-for="item in project.stack" :key="item">{{ item }}</li>
    </ul>
  </article>
</template>

<style scoped>
.project {
  padding-bottom: 30px;
}

.project:last-child {
  padding-bottom: 0;
}

.project + .project {
  padding-top: 28px;
  border-top: 1px solid var(--line);
}

.project__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
}

.project__title {
  margin: 0;
  color: var(--text);
  font-size: 18px;
  font-weight: 650;
  line-height: 1.4;
  letter-spacing: -0.015em;
}

.project__title a {
  color: inherit;
  transition: color 0.16s ease;
}

.project__title a:hover {
  color: var(--accent);
}

.project__arrow {
  display: inline-block;
  margin-left: 5px;
  color: var(--faint);
  font-size: 0.78em;
  font-weight: 400;
  cursor: pointer;
  color: var(--accent);
  transition:
    color 0.16s ease,
    transform 0.16s ease;
}

.project__title a:hover .project__arrow {
  color: var(--accent);
  transform: translate(1px, -1px);
}

.project__repo {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 5px;
  padding: 2px 0;
  color: var(--accent);
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
}

.project__repo:hover {
  color: var(--accent-hover);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.project__desc {
  margin: 9px 0 0;
  color: var(--text-soft);
  font-size: 15px;
  line-height: 1.72;
}

.project__desc-zh {
  margin: 5px 0 0;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.7;
}

.project__stack {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  margin: 13px 0 0;
  padding: 0;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 1.6;
  letter-spacing: 0.01em;
  list-style: none;
}

.project__stack li {
  display: inline-flex;
  align-items: center;
}

.project__stack li + li::before {
  content: "·";
  margin: 0 7px;
  color: #c4c4c4;
}

@media (max-width: 720px) {
  .project {
    padding-bottom: 26px;
  }

  .project + .project {
    padding-top: 24px;
  }

  .project__title {
    font-size: 17px;
  }

  .project__desc {
    font-size: 14.5px;
  }
}
</style>
