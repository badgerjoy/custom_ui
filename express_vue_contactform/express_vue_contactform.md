Thinking
Kicking off 6 searches
Looking at 94 sites
Putting it all together
A complete contact form with Vue, Vite, Express, and MySQL requires a full-stack approach involving a frontend, a backend API, a database, and reCAPTCHA for security
. 
Step 1: Set up reCAPTCHA keys

    Navigate to the Google reCAPTCHA admin console.
    Register your site and select either reCAPTCHA v2 (checkbox) or v3 (invisible).
    You will receive a Site Key (for your frontend) and a Secret Key (for your backend). 

Step 2: Set up the MySQL database

    Install MySQL and create a database for your application.
    Create a contacts table to store the form submissions. A basic structure could be:
    sql

    CREATE TABLE contacts (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    Use code with caution.

 

Step 3: Create the Express backend

    Project initialization: Create a new directory for your backend and initialize a Node.js project.
    sh

    mkdir express-backend
    cd express-backend
    npm init -y
    npm install express mysql2 dotenv body-parser cors axios

    Use code with caution.

Environment variables: Create a .env file to store your sensitive information.

PORT=3000
MYSQL_HOST=localhost
MYSQL_USER=your_user
MYSQL_PASSWORD=your_password
MYSQL_DATABASE=your_database
RECAPTCHA_SECRET_KEY=your_recaptcha_secret_key

Server setup: Create an index.js file to handle API routes, database connections, and reCAPTCHA verification.
javascript

const express = require('express');
const mysql = require('mysql2/promise');
const bodyParser = require('body-parser');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Database connection pool
const pool = mysql.createPool({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Route for submitting the contact form
app.post('/api/contact', async (req, res) => {
    const { name, email, message, recaptchaToken } = req.body;

    // Verify reCAPTCHA token
    const recaptchaVerificationUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${recaptchaToken}`;

    try {
        const recaptchaResponse = await axios.post(recaptchaVerificationUrl);
        const { success, score } = recaptchaResponse.data;

        // Define minimum score based on reCAPTCHA version (v3 is score-based)
        const minScore = 0.5;

        if (!success || (score && score < minScore)) {
            return res.status(400).json({ success: false, message: 'reCAPTCHA verification failed. Are you a bot?' });
        }

        // Save form data to the database
        const [result] = await pool.execute(
            'INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)',
            [name, email, message]
        );

        res.status(200).json({ success: true, message: 'Message sent successfully!' });

    } catch (error) {
        console.error('Error submitting form:', error);
        res.status(500).json({ success: false, message: 'Server error. Please try again later.' });
    }
});

app.listen(port, () => {
    console.log(`Express backend listening on port ${port}`);
});

Use code with caution.
Start the server: Run node index.js.

Step 4: Create the Vue + Vite frontend

    Project initialization: Use Vite to scaffold a new Vue project.
    sh

    npm create vue@latest
    cd vue-frontend
    npm install
    npm install axios vue-recaptcha-v3

    Use code with caution.

Plugin for reCAPTCHA: In Vue 3, create a plugin file to initialize vue-recaptcha-v3.

    Create src/plugins/recaptcha.js:

javascript

import { VueReCaptcha } from 'vue-recaptcha-v3';

export default (app) => {
    app.use(VueReCaptcha, {
        siteKey: 'your_recaptcha_site_key',
    });
};

Use code with caution.

    Add the plugin to src/main.js:

javascript

import { createApp } from 'vue';
import App from './App.vue';
import recaptchaPlugin from './plugins/recaptcha';

const app = createApp(App);
app.use(recaptchaPlugin);
app.mount('#app');

Use code with caution.
Contact form component: Create a ContactForm.vue component.
vue

<template>
  <form @submit.prevent="handleSubmit">
    <div>
      <label for="name">Name:</label>
      <input type="text" id="name" v-model="formData.name" required />
    </div>
    <div>
      <label for="email">Email:</label>
      <input type="email" id="email" v-model="formData.email" required />
    </div>
    <div>
      <label for="message">Message:</label>
      <textarea id="message" v-model="formData.message" required></textarea>
    </div>
    <button type="submit">Submit</button>

    <p v-if="successMessage" class="success">{{ successMessage }}</p>
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
  </form>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { useReCaptcha } from 'vue-recaptcha-v3';

const formData = ref({ name: '', email: '', message: '' });
const successMessage = ref('');
const errorMessage = ref('');
const { executeRecaptcha, recaptchaLoaded } = useReCaptcha();

const handleSubmit = async () => {
  successMessage.value = '';
  errorMessage.value = '';

  try {
    await recaptchaLoaded();
    const recaptchaToken = await executeRecaptcha('contact');

    const response = await axios.post('http://localhost:3000/api/contact', {
      ...formData.value,
      recaptchaToken
    });

    if (response.data.success) {
      successMessage.value = response.data.message;
      formData.value = { name: '', email: '', message: '' }; // Clear form
    } else {
      errorMessage.value = response.data.message;
    }
  } catch (error) {
    console.error(error);
    errorMessage.value = 'An error occurred. Please try again.';
  }
};
</script>

<style scoped>
.success { color: green; }
.error { color: red; }
</style>

Use code with caution.
Display the form: Use the ContactForm.vue component in App.vue.
vue

<template>
  <ContactForm />
</template>

<script setup>
import ContactForm from './components/ContactForm.vue';
</script>

Use code with caution.
Run the frontend: Run npm run dev. Your contact form will be accessible via the URL provided by Vite.


