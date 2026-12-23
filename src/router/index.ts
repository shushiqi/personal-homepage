import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'
import Home from '../views/Home.vue'
import Blog from '../views/Blog.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: Home,
    meta: { title: 'Shiqi — Frontend Developer' },
  },
  {
    path: '/blog',
    name: 'blog',
    component: Blog,
    meta: { title: 'Blog Archive — Shiqi' },
  },
  // Markdown migration hook:
  // once posts live in `src/content/blog/`, add a `BlogPost.vue` view and expose
  // `{ path: '/blog/:slug', name: 'blog-post', component: () => import('../views/BlogPost.vue') }`.
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  // Hash history keeps every route under index.html, so refreshing a deep link
  // on GitHub Pages never returns 404.
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    // Supports opening section links (e.g. `/#/#projects`) in a new tab.
    if (to.hash) return { el: to.hash, top: 24 }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  if (typeof to.meta.title === 'string') {
    document.title = to.meta.title
  }
})

export default router
