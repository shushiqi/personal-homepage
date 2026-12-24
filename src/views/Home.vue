<script setup lang="ts">
import IconGitHub from '../components/IconGitHub.vue'
import ProjectItem from '../components/ProjectItem.vue'
import { projects } from '../data/projects'

// const currently = [
//   'Frontend Development',
//   'AI Application Development',
//   'LLM / Agent / RAG',
//   'Personal Projects',
// ]
</script>

<template>
  <div class="home container">
    <section class="intro" aria-labelledby="intro-title">
      <h1 id="intro-title" class="intro__title">
        你好，欢迎来到我的空间<span class="intro__dot" aria-hidden="true"></span>
      </h1>
    </section>

    <!-- <section id="currently" class="section" aria-labelledby="currently-title">
      <h2 id="currently-title" class="section__title">Currently</h2>
      <ul class="currently">
        <li v-for="item in currently" :key="item">{{ item }}</li>
      </ul>
    </section> -->

    <section id="projects" class="section" aria-labelledby="projects-title">
      <h2 id="projects-title" class="section__title">在线项目</h2>
      <div class="project-list">
        <ProjectItem v-for="project in projects" :key="project.name" :project="project" />
      </div>
    </section>
<!-- 
    <section id="about" class="section" aria-labelledby="about-title">
      <h2 id="about-title" class="section__title">About</h2>
      <div class="prose">
        <p>
          I work on frontend development with Vue.js, and have experience in enterprise
          applications and data visualization. I care about clear structure and careful
          interaction, and I like interfaces that stay out of the way.
        </p>
        <p>
          These days I'm exploring AI application development with LLM and Agent technologies.
          What keeps me interested is building useful tools and practical side projects.
        </p>
      </div>
    </section> -->

    <section id="contact" class="section section--contact" aria-labelledby="contact-title">
      <h2 id="contact-title" class="section__title">Contact</h2>
      <div class="contact">
        <!-- <p class="contact__lead">Feel free to reach out — email is the fastest way to get me.</p> -->

        <dl class="contact__list">
          <div class="contact__row">
            <dt>GitHub</dt>
            <dd>
              <a href="https://github.com/shushiqi" target="_blank" rel="noopener noreferrer">
                <IconGitHub />
                <span>github.com/shushiqi</span>
              </a>
            </dd>
          </div>
          <div class="contact__row">
            <dt>Email</dt>
            <dd>
              <a href="mailto:ricardoliu04@gmail.com">ricardoliu04@gmail.com</a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home {
  padding-top: 82px;
  padding-bottom: 60px;
}

.intro {
  padding-bottom: 66px;
}

.intro__title {
  margin: 0;
  color: var(--text);
  font-size: clamp(2.1rem, 5.6vw, 2.75rem);
  font-weight: 650;
  line-height: 1.12;
  letter-spacing: -0.038em;
  text-wrap: balance;
}

.intro__dot {
  color: var(--accent);
}

.intro__tagline {
  max-width: 620px;
  margin: 16px 0 0;
  color: var(--text-soft);
  font-size: clamp(1.08rem, 2.2vw, 1.28rem);
  font-weight: 400;
  line-height: 1.55;
  letter-spacing: -0.012em;
}

.intro__accent {
  color: var(--accent);
}

.intro__body {
  max-width: 650px;
  margin-top: 26px;
  color: var(--text-soft);
  font-size: 15.5px;
  line-height: 1.85;
}

.intro__body p {
  margin: 0;
}

.intro__body p + p {
  margin-top: 12px;
}

.section {
  display: grid;
  grid-template-columns: 132px minmax(0, 1fr);
  column-gap: 40px;
  align-items: start;
  padding: 34px 0 36px;
  border-top: 1px solid var(--line);
  scroll-margin-top: 24px;
}

.section__title {
  margin: 0;
  padding-top: 3px;
  color: var(--text);
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.6;
  letter-spacing: 0.01em;
}

.currently {
  margin: 0;
  padding: 0;
  color: var(--text-soft);
  font-size: 15px;
  line-height: 1.65;
  list-style: none;
}

.currently li {
  position: relative;
  padding-left: 16px;
}

.currently li + li {
  margin-top: 8px;
}

.currently li::before {
  content: "";
  position: absolute;
  top: calc(0.825em - 2px);
  left: 0;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--accent);
  opacity: 0.8;
}

.project-list {
  min-width: 0;
}

.prose {
  max-width: 568px;
  color: var(--text-soft);
  font-size: 15px;
  line-height: 1.82;
}

.prose p {
  margin: 0;
}

.prose p + p {
  margin-top: 13px;
}

.section--contact {
  padding-bottom: 70px;
}

.contact__lead {
  margin: 0 0 18px;
  color: var(--text-soft);
  font-size: 15px;
  line-height: 1.75;
}

.contact__list {
  margin: 0;
}

.contact__row {
  display: flex;
  align-items: baseline;
  gap: 16px;
}

.contact__row + .contact__row {
  margin-top: 9px;
}

.contact__row dt {
  flex: 0 0 54px;
  color: var(--faint);
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 1.9;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.contact__row dd {
  min-width: 0;
  margin: 0;
}

.contact__row a {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--accent);
  font-size: 14.5px;
  line-height: 1.6;
  overflow-wrap: anywhere;
  transition: color 0.16s ease;
}

.contact__row a:hover {
  color: var(--accent-hover);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.contact__row a .icon-github {
  font-size: 15px;
}

@media (max-width: 720px) {
  .home {
    padding-top: 54px;
    padding-bottom: 44px;
  }

  .intro {
    padding-bottom: 46px;
  }

  .intro__tagline {
    margin-top: 14px;
  }

  .intro__body {
    margin-top: 22px;
    font-size: 15px;
    line-height: 1.8;
  }

  .section {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 18px;
    padding: 27px 0 30px;
    scroll-margin-top: 16px;
  }

  .section__title {
    padding-top: 0;
    color: var(--muted);
    font-size: 11.5px;
    font-weight: 600;
    letter-spacing: 0.09em;
    text-transform: uppercase;
  }

  .currently,
  .prose,
  .contact__lead {
    font-size: 14.5px;
  }

  .section--contact {
    padding-bottom: 54px;
  }
}
</style>
