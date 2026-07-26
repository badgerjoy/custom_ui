<script setup>
import { ref, onMounted } from 'vue';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Asset Imports (Keeping your logic)

const imgUrl = new URL('./../assets/098.svg', import.meta.url).href; // Websites
const imgUrl2 = new URL('./../assets/graph.svg', import.meta.url).href; // Graphics
const imgUrl3 = new URL('./../assets/044.svg', import.meta.url).href; // Printing
const imgUrl4 = new URL('./../assets/097.svg', import.meta.url).href; // Printing

const imgUrl7 = new URL('./../assets/globe.png', import.meta.url).href; // Domains
const imgUrl8 = new URL('./../assets/net.png', import.meta.url).href;   // Deployment
const imgUrl9 = new URL('./../assets/aos.png', import.meta.url).href;   // Animation

// Data for the main service tiers to keep the template clean
const services = [
  {
    title: 'Websites',
    img: imgUrl,
    features: ['Web design & development', 'Wireframe design', 'HTML, CSS, JavaScript', 'Vue/Nuxt Frameworks'],
    link: '/web'
  },
  {
    title: 'Graphic Design',
    img: imgUrl2,
    featured: true,
    features: ['Web graphics', 'Logo branding', 'Banners & Signs', 'Custom Illustration'],
    link: '/graphic'
  },
  {
    title: 'Printing & Signs',
    img: imgUrl3,
    features: ['Custom design', 'Screenprinting (T-shirts)', 'Vinyl signs', 'Banners & Windows'],
    link: '/printing'
  }
];

onMounted(() => {
  AOS.init({
    duration: 1000,
    easing: 'ease-in-out',
    once: true,
  });
});
</script>

<template>
  <div class="frontend-wrapper">
    <header class="hero-card">
      <div class="hero-text">
        <span class="badge">Performance Driven</span>
        <h1>I.T & Multi Media</h1>
        <div class="framework-list">
          <span class="tech-tag">Development</span>
          <span class="tech-tag">Design</span>
          <span class="tech-tag">Infrastructure</span>
        </div>
        <p class="description">
          Custom web and media components built for the modern digital landscape. 
          We provide end-to-end IT services from initial wireframe to final deployment.
        </p>
      </div>
      <div class="hero-visual">
        <img :src="imgUrl4" alt="IT Services Illustration" class="floating-img" />
      </div>
    </header>

    <section class="pricing-grid">
      <div v-for="service in services" :key="service.title" 
           :class="['tier-card', { 'is-featured': service.featured }]">
        
        <div v-if="service.featured" class="popular-label">Creative Choice</div>
        
        <div class="icon-wrapper">
            <img :src="service.img" class="service-icon" />
        </div>
        
        <h3>{{ service.title }}</h3>
        
        <ul class="feature-list">
          <li v-for="feature in service.features" :key="feature">
            <span class="check">✓</span> {{ feature }}
          </li>
        </ul>

        <button class="tier-btn" @click="$router.push(service.link)">More Info</button>
      </div>
    </section>

    <section class="pricing-grid" style="margin-top: 4rem;">
      <div class="tier-card" data-aos="fade-up">
        <img :src="imgUrl7" class="small-icon" />
        <h3>Domains</h3>
        <button class="tier-btn" @click="$router.push('/domains')">Info</button>
      </div>

      <div class="tier-card" data-aos="flip-left" data-aos-duration="2000">
        <img :src="imgUrl8" class="small-icon" />
        <h3>Deployment</h3>
        <button class="tier-btn" @click="$router.push('/deploy')">Info</button>
      </div>

      <div class="tier-card" data-aos="zoom-in" data-aos-delay="300">
        <img :src="imgUrl9" class="small-icon" />
        <h3>Animation</h3>
        <button class="tier-btn" @click="$router.push('/animation')">Info</button>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Scoped to match your web.vue exactly */
.frontend-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 1.5rem;
  font-family: 'Inter', system-ui, sans-serif;
  color: #f0f0f0;
  background: #222; /* Matches your background */
}

/* Layout Architecture */
.hero-card {
  display: flex;
  flex-direction:row;
  flex-wrap:;
  background: #1e1e1e;
  border: 1px solid #333;
  border-radius: 24px;
  padding: 3rem;
  align-items: center;
  margin-bottom: 4rem;
  gap: 2rem;
}

.pricing-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
}

/* Typography & Colors */
.badge { color: lightgray; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; font-size: 0.8rem; }
h1 { font-size: clamp(2rem, 5vw, 3rem); margin: 1rem 0; color: #fff; }
h3 { font-size: 1.5rem; margin: 1rem 0; color: #fff; }

.tech-tag {
  background: #333;
  padding: 4px 12px;
  border-radius: 6px;
  margin-right: 8px;
  font-size: 0.85rem;
  color: #3771C8;
}

/* Card Styling */
.tier-card {
  background: #222;
  border: 1px solid #333;
  border-radius: 20px;
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: all 0.3s ease;
  text-align: center;
}

.tier-card:hover {
  transform: translateY(-10px);
  border-color: #3771C8;
}

.is-featured {
  background: #282828;
  border-color: #3771C8;
  box-shadow: 0 20px 40px rgba(0,0,0,0.4);
}

/* Service Elements */
.icon-wrapper { height: 100px; display: flex; align-items: center; justify-content: center; }
.service-icon { max-height: 80px; width: auto; filter: drop-shadow(0 5px 15px rgba(0,0,0,0.3)); }
.small-icon { width: 50px; margin: 0 auto 1rem; }

.feature-list { list-style: none; padding: 0; margin: 1.5rem 0; flex-grow: 1; text-align: left; }
.feature-list li { padding: 8px 0; font-size: 0.95rem; color: #ccc; border-bottom: 1px solid #2a2a2a; }
.check { color: #3771C8; margin-right: 10px; font-weight: bold; }

/* Buttons */
.tier-btn {
  background: transparent;
  border: 1px solid #333;
  color: #3771C8;
  padding: 12px;
  border-radius: 10px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.3s;
  margin-top: auto;
}

.tier-btn:hover { background: #3771C8; color: #fff; }

/* Global Utilities */
.popular-label {
  position: absolute; top: -12px; left: 50%; transform: translateX(-50%);
  background: #3771C8; color: #fff; padding: 4px 16px; border-radius: 20px; font-size: 0.75rem; font-weight: 800;
}

.floating-img { width: 60%; animation: float 4s ease-in-out infinite; }
@keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }

@media (max-width: 768px) {
  .hero-card { padding: 1.5rem; text-align: center; }
  .hero-visual { order: -1; }

/* Layout Architecture */
.hero-card {
  display: flex;
  flex-direction:column;
  flex-wrap:;
  background: #1e1e1e;
  border: 1px solid #333;
  border-radius: 24px;
  padding: 3rem;
  align-items: center;
  margin-bottom: 4rem;
  gap: 2rem;
}







}
</style>
