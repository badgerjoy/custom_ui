import {
    createRouter,
    createMemoryHistory,
    createWebHistory,
} from 'vue-router'


export const router = createRouter({
    history: import.meta.env.SSR
        ? createMemoryHistory('/')
        : createWebHistory('/'),
    routes: [
        {
            path: '/',
            component: () => import('./pages/Home.vue'),
        },
        {
            path: '/about',
            component: () => import('./pages/About.vue'),
        },
      {
            path: '/graphic',
            component: () => import('./pages/Graphic.vue'),
        },
    
     {
            path: '/contact',
            component: () => import('./pages/Contact.vue'),
        },
    {
            path: '/web',
            component: () => import('./pages/Web.vue'),
        },
    
     {
            path: '/printing',
            component: () => import('./pages/Printing.vue'),
        },
      {
            path: '/animation',
            component: () => import('./pages/Animation.vue'),
        },
    {
            path: '/shop',
            component: () => import('./pages/Shop.vue'),
        },
    {
            path: '/deploy',
            component: () => import('./pages/Deploy.vue'),
        },
     {
            path: '/domains',
            component: () => import('./pages/Domains.vue'),
        },
     {
            path: '/seo',
            component: () => import('./pages/Seo.vue'),
        },
   {
            path: '/social',
            component: () => import('./pages/Social.vue'),
        },
   
    {
            path: '/wireframes',
            component: () => import('./pages/Wireframes.vue'),
        },
   
   
   
    ],
 // Recommended: Add scroll behavior to reset to top on page change
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition
        } else {
            return { top: 0 }
        }
    },




})
