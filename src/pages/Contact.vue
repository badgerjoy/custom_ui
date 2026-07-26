
<!-- client/src/components/ContactForm.vue -->
<template>
  <form @submit.prevent="handleSubmit" class="contact-form">
    <h2>Contact Us</h2>
    <div class="form-group">
      <label for="name">Name:</label>
      <input type="text" id="name" v-model="formData.name" required />
    </div>
    <div class="form-group">
      <label for="email">Email:</label>
      <input type="email" id="email" v-model="formData.email" required />
    </div>
    <div class="form-group">
      <label for="message">Message:</label>
      <textarea id="message" v-model="formData.message" rows="5" required></textarea>
    </div>
    <button type="submit">Send Message</button>
    <p v-if="submitStatus">{{ submitStatus }}</p>
  </form>
</template>

<script setup>
//import { ref } = require('vue');
import { ref } from 'vue';
import axios from 'axios';
//import { ref } from 'vue';
//import axios = require('axios');

const formData = ref({
  name: '',
  email: '',
  message: '',
});
const submitStatus = ref('');

const handleSubmit = async () => {
  try {
    const response = await axios.post('http://localhost:3000/api/contact', formData.value);
    submitStatus.value = response.data.message;
    formData.value = { name: '', email: '', message: '' }; // Clear form
  } catch (error) {
    submitStatus.value = 'Failed to send message.';
    console.error(error);
  }
};
</script>

<style scoped>
.contact-form {
  max-width: 500px;
  margin: 2rem auto;
  padding: 1rem;
  border: 1px solid #ccc;
  border-radius: 5px;
}
.form-group {
  margin-bottom: 1rem;
}
label {
  display: block;
  margin-bottom: 0.5rem;
}
input, textarea {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}
button {
  padding: 0.5rem 1rem;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>
