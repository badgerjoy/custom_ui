import fs from 'node:fs/promises'
import express from 'express'
//import cors from('cors');
// Constants
//import ContactFormEntry from "./models/ContactFormEntry.js";
//import sequelize from'./config/database.js';
//import User from "./models/User.js";
//import authRoutes from "./routes/auth.js";
//import dotenv from "dotenv";
import cors from "cors";

//import ContactForm from './routes/ContactForm.js'
const isProduction = process.env.NODE_ENV === 'production'
const port = process.env.PORT || 3000;
const base = process.env.BASE || '/'
//const cors = require('cors');
//const sequelize = require('./config/database');
//const express = require('express');
//const ContactFormEntry = require('./routes/ContactFormEntry');


// Cached production assets
const templateHtml = isProduction
    ? await fs.readFile('./dist/client/index.html', 'utf-8')
    : ''
const ssrManifest = isProduction
    ? await fs.readFile('./dist/client/.vite/ssr-manifest.json', 'utf-8')
    : undefined

// Create http server
const app = express()

//const app = express();
//const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(cors()); // Allows frontend to make requests






// Add Vite or respective production middlewares
let vite
if (!isProduction) {
    const { createServer } = await import('vite')
    vite = await createServer({
        server: { middlewareMode: true },
        appType: 'custom',
        base
    })
    app.use(vite.middlewares)
} else {
    const compression = (await import('compression')).default
    const sirv = (await import('sirv')).default
    app.use(compression())
    app.use(base, sirv('./dist/client', { extensions: [] }))
}

// Serve HTML
app.use('*', async (req, res) => {
    try {
        const url = req.originalUrl.replace(base, '')

        let template
        let render
        if (!isProduction) {
            // Always read fresh template in development
            template = await fs.readFile('./index.html', 'utf-8')
            template = await vite.transformIndexHtml(url, template)
            render = (await vite.ssrLoadModule('/src/entry-server.ts')).render
        } else {
            template = templateHtml
            render = (await import('./dist/server/entry-server.js')).render
        }

        const rendered = await render(url, ssrManifest)

        const html = template
            .replace(`<!--app-head-->`, rendered.head ?? '')
            .replace(`<!--app-html-->`, rendered.html ?? '')

        res.status(200).set({ 'Content-Type': 'text/html' }).send(html)
    } catch (e) {
        vite?.ssrFixStacktrace(e)
        console.log(e.stack)
        res.status(500).end(e.stack)
    }
})

// Start http server
app.listen(port, () => {
    console.log(`Server started at http://localhost:${port}`)
})
