Installing Unhead with Vue
Copy for LLMs
Introduction

Unhead has first-class support for Vue. In fact much of the code belongs to the original @vueuse/head repo which was a Vue 3 version of Vue Meta.

Vue Unhead works both for CSR and SSR, and it's designed to be framework-agnostic, so you can use it with any Vue setup.

This guide assumes you're following a similar structure to the vite-ssr-vue template or a SPA Vue setup.
Using Nuxt? Unhead is already integrated, and you can skip this guide.
Demos

    StackBlitz - Unhead - Vite + Vue SSR
    StackBlitz - Unhead - Vue SPA

Setup
1. Add Dependency

Install @unhead/vue dependency to your project.
bash
pnpm add @unhead/vue
Using Vue 2

In Unhead v2, official support for Vue 2 has been dropped. If you're using Vue 2, you will need to install v1 of @unhead/vue@^1 instead.
bash
pnpm add @unhead/vue@^1

To continue, please follow the v1 Unhead Vue installation.
2. Setup Client-Side Rendering

To begin with, we'll import the function to initialize Unhead in our client Vue app from @unhead/vue/client.

In Vite this entry file is typically named entry-client.ts. If you're not server-side rendering, you can add this to your main Vue app entry instead.
src/entry-client.ts

import './style.css'
import { createApp } from './main'
import { createHead } from '@unhead/vue/client'

const { app } = createApp()
const head = createHead()
app.use(head)

app.mount('#app')

3. Setup Server-Side Rendering
Serving your app as an SPA? You can skip this step.

Setting up server-side rendering is more complicated as it requires rendering out the tags to the HTML string before sending it to the client.

We'll start with setting up the plugin in the server entry this time. Make sure to import from @unhead/vue/server instead and add the head in the return object.
src/entry-server.ts

import { createHead } from '@unhead/vue/server'
import { renderToString } from 'vue/server-renderer'
import { createApp } from './main'

export async function render(_url: string) {
  const { app } = createApp()
  const head = createHead()
  app.use(head)

  const ctx = {}
  const html = await renderToString(app, ctx)

  return { html, head }
}

Now we need to render out the head tags after Vue has rendered the app.

Within your server.js file or wherever you're handling the template logic, you need to transform the template data for the head tags using transformHtmlTemplate().
server.ts

import { transformHtmlTemplate } from '@unhead/vue/server'
// ...

// Serve HTML
app.use('*all', async (req, res) => {
  try {
    // ...

    const rendered = await render(url)

    const html = await transformHtmlTemplate(
      rendered.head,
      template.replace(`<!--app-html-->`, rendered.html ?? '')
    )

    res.status(200).set({ 'Content-Type': 'text/html' }).send(html)
  }
  catch (e) {
    // ...
  }
})
// ..

4. Your First Tags

Done! Your app should now be rendering head tags on the server and client.

To improve your apps stability, Unhead will now insert important default tags for you.

    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <html lang="en">

You may need to change these for your app requirements, for example you may want to change the default language. Adding tags in your server entry means you won't add any weight to your client bundle.
src/entry-server.ts

import { createHead } from '@unhead/vue/server'

export async function render(_url: string) {
  // ...
  const head = createHead({
    init: [
      // change default initial lang
      {
        title: 'Default title',
        titleTemplate: '%s | My Site',
        htmlAttrs: { lang: 'fr' }
      },
    ]
  })
  // ...
}

Feel free to play around with adding tags to your apps. Here's an example of adding some styles to the body.
src/App.vue

<script setup lang="ts">
import { useHead } from '@unhead/vue'

useHead({
  bodyAttrs: {
    style: 'background: salmon; color: cyan;'
  },
})
</script>

5. Optional: Auto-Imports

If you're using unplugin-auto-import, you can automatically import the composables.
vite.config.ts

import { unheadVueComposablesImports } from '@unhead/vue'
import AutoImport from 'unplugin-auto-import/vite'

export default defineConfig({
  plugins: [
    AutoImport({
      imports: [
        unheadVueComposablesImports,
      ],
    }),
    // ...
  ]
})

Next Steps

Your Vue app is now setup for head management, congrats! 🎉

You can get started with any of the composables:

    useHead()
    useSeoMeta()

Or explore some of the optional extras:

    Add support for the Options API
    Setup a <Head> component
    Add useSchemaOrg() for structured data
    Use useScript() for performance optimized script loading















1. Installation:
First, install the necessary package:
Code

npm install @unhead/vue
# or
yarn add @unhead/vue

2. Client-Side Configuration:
In your client-side entry file (e.g., src/main.ts or src/main.js), initialize Unhead and integrate it with your Vue app:
TypeScript

// src/main.ts
import { createApp } from 'vue'
import { createHead } from '@unhead/vue'
import App from './App.vue'

const app = createApp(App)
const head = createHead()

app.use(head)
app.mount('#app')

3. Server-Side Configuration:
For SSR, you need to set up Unhead in your server entry file (e.g., src/entry-server.ts or src/entry-server.js) and extract the head tags during rendering.
TypeScript

// src/entry-server.ts
import { createSSRApp } from 'vue'
import { createHead, renderHeadToString } from '@unhead/vue'
import App from './App.vue'

export async function render(url: string) {
  const app = createSSRApp(App)
  const head = createHead()

  app.use(head)

  // Set up router and other plugins as needed for SSR
  // const router = createRouter(...)
  // app.use(router)
  // await router.push(url)
  // await router.isReady()

  const html = await renderToString(app)
  const { headTags, htmlAttrs, bodyAttrs, bodyTags } = await renderHeadToString(head)

  return {
    html,
    headTags,
    htmlAttrs,
    bodyAttrs,
    bodyTags,
  }
}

4. Integrating into your SSR HTML Template:
In your index.html template (or similar file used by your SSR server), you'll need placeholders to inject the rendered head and body tags:
Code

<!DOCTYPE html>
<html {{ HTML_ATTRS }}>
  <head>
    {{ HEAD_TAGS }}
  </head>
  <body {{ BODY_ATTRS }}>
    <div id="app">{{ APP_HTML }}</div>
    {{ BODY_TAGS }}
  </body>
</html>

Your SSR server will then replace these placeholders with the values returned from renderHeadToString and renderToString.
5. Usage in Components:
You can then use useHead within your Vue components to manage document head elements:
Code

<script setup>
import { useHead } from '@unhead/vue'

useHead({
  title: 'My Awesome Page',
  meta: [
    { name: 'description', content: 'A description of my page.' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ]
})
</script>

<template>
  <div>
    <!-- Your component content -->
  </div>
</template>

Dive deeper in AI Mode






Thinking
Searching
Configuring
useHead in a Vue 3, Vite, and SSR project involves using either @vueuse/head (the legacy library) or the recommended @unhead/vue (the actively maintained successor), and ensuring proper setup in both client and server entry points.
📦 Installation
Install the necessary package. @unhead/vue is the modern standard. 
bash

# Using npm
npm install @unhead/vue vue

# Using yarn
yarn add @unhead/vue vue

Use code with caution.
⚙️ Configuration in Vue App (main.js/ts) 
You need to create a head instance and provide it to the Vue application. The following example uses a composable createApp function that is shared by both client and server entry files, which is common in SSR setups. 
In your shared app creation file (e.g., src/main.ts):
typescript

// src/main.ts
import { createApp as createVueApp } from 'vue';
import App from './App.vue';
import { createHead } from '@unhead/vue'; // Or '@vueuse/head' if using legacy

export function createApp() {
  const app = createVueApp(App);
  const head = createHead(); // Create a head instance

  app.use(head); // Use it with the app instance

  // You might also use a router and other stores here

  return { app, head /*, router, store */ };
}

Use code with caution.
Client Entry (entry-client.js/ts)
In the client entry file, you simply mount the app, the head tags will be automatically teleported to the <head> element. 
typescript

// src/entry-client.ts
import { createApp } from './main';

const { app } = createApp();

app.mount('#app');

Use code with caution.
🌍 Server Entry (entry-server.js/ts)
On the server side, you need to render the head tags as a string along with the app's HTML. The server entry typically exports a function to be used by your SSR server setup. 
typescript

// src/entry-server.ts
import { renderToString } from 'vue/server-renderer';
import { createApp } from './main';

export async function render(url, manifest) {
  const { app, head } = createApp();
  // Optional: configure router based on the URL for SSR data fetching

  const ctx = {};
  const html = await renderToString(app, ctx);

  // Render the head tags to an HTML string
  const headTags = await head.resolveTags();
  const headHtml = headTags.map(tag => `<${tag.tag} ${Object.entries(tag.props).map(([key, value]) => `${key}="${value}"`).join(' ')}>${tag.children || ''}</${tag.tag}>`).join('\n');

  return { html, headHtml };
}

Use code with caution.
🤖 Server Side (server.js/ts)
In your actual Node.js server file (e.g., server.js), you would use the headHtml string to inject into your main HTML template.
javascript

// server.js (example using express)
// ... other imports
import fs from 'fs';
// ...
server.use('*', async (req, res) => {
  // ... (SSR logic to get index.html template and render function)

  const { html, headHtml } = await render(req.originalUrl, manifest);

  // Inject rendered app and head HTML into the template
  const finalHtml = template
    .replace('<!--ssr-outlet-->', html)
    .replace('<!--head-outlet-->', headHtml); // Placeholder for head tags

  res.status(200).set({ 'Content-Type': 'text/html' }).end(finalHtml);
});

Use code with caution.
📄 Usage in Components
You can now use the useHead composable in any of your components, just ensure you're using await useHead(...) if fetching data asynchronously in an SSR context (e.g., within async setup()). 
vue

<!-- components/MyComponent.vue -->
<script setup lang="ts">
import { useHead } from '@unhead/vue';

useHead({
  title: 'My Awesome Page',
  meta: [
    {
      name: 'description',
      content: 'This is my awesome page description.',
    },
    { property: 'og:title', content: 'My Awesome Page' }
  ],
  // ... other head tags
});
</script>

Use code with caution.





