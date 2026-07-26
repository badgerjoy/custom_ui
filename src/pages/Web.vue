<script setup>
// Your existing asset
const imgUrl = new URL('./../assets/resp.svg', import.meta.url).href

// Data structure for easy management
const tiers = [
  {
    title: 'Entry Level Site',
    price: 'R3000+',
    features: ['3 Page Static Website (SPA)', 'Full Responsive Design', 'Images & Icons included', 'Custom Typography', 'Navigation Menu', 'Deployment Ready']
  },
  {
    title: 'Medium Size Site',
    price: 'R5000+',
    featured: true, // Highlights this card
    features: ['Everything in Entry', 'Nuxt / Vue Framework', 'Complex UI Components', 'API Integrations', 'SEO Optimization', 'Contact Form Logic']
  },
  {
    title: 'Advanced Site',
    price: 'R7000+',
    features: ['Full Custom Web App', 'State Management (Pinia/Redux)', 'User Authentication', 'Dynamic Content/CMS', 'Advanced Animations', 'Performance Tuning']
  }
]
</script>

<template>
  <div class="frontend-wrapper">
    <header class="hero-card">
      <div class="hero-text">
        <span class="badge">Performance Driven</span>
        <h1>Front-end Development</h1>
        <div class="framework-list">
          <span class="tech-tag">Vue.js</span>
          <span class="tech-tag">Nuxt</span>
          <span class="tech-tag">React</span>
        </div>
        <p class="description">
          Building fast, responsive, and accessible user interfaces. I turn design wireframes into functional, high-performance code.
        </p>
      </div>
      <div class="hero-visual">
        <img :src="imgUrl" alt="Responsive Design Illustration" class="floating-img" />
      </div>
    </header>

    <section class="pricing-grid">
      <div v-for="tier in tiers" :key="tier.title" :class="['tier-card', { 'is-featured': tier.featured }]">
        <div v-if="tier.featured" class="popular-label">Most Popular</div>
        <h3>{{ tier.title }}</h3>
        <div class="price-box">
          <span class="currency">from</span>
          <span class="amount">{{ tier.price }}</span>
        </div>
        
        <ul class="feature-list">
          <li v-for="feature in tier.features" :key="feature">
            <span class="check">✓</span> {{ feature }}
          </li>
        </ul>

        <button class="tier-btn">Select Plan</button>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Main Layout */
.frontend-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 1.5rem;
  font-family: 'Inter', system-ui, sans-serif;
  color: #f0f0f0;
background:#222;
}

/* Hero Card Styling */
.hero-card {
  display: flex;
  flex-wrap: wrap;
  background: #1e1e1e;
  border: 1px solid #333;
  border-radius: 24px;
  padding: 3rem;
  align-items: center;
  margin-bottom: 4rem;
  gap: 2rem;
}

.hero-text { flex: 1.5; min-width: 300px; }
.hero-visual { flex: 1; display: flex; justify-content: center; min-width: 300px; }

.floating-img {
  width: 80%;
  filter: drop-shadow(0 10px 30px rgba(0,0,0,0.5));
  animation: float 4s ease-in-out infinite;
}

/* Typography & Tags */
.badge {
  color: #de8787;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 0.8rem;
}

h1 {
  font-size: clamp(2rem, 5vw, 3rem);
  margin: 1rem 0;
  color: #fff;
}

.tech-tag {
  background: #333;
  padding: 4px 12px;
  border-radius: 6px;
  margin-right: 8px;
  font-size: 0.85rem;
  color: #de8787;
}

.description {
  margin-top: 1.5rem;
  color: #aaa;
  line-height: 1.6;
}

/* Pricing Grid */
.pricing-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.tier-card {
  background: #222;
  border: 1px solid #333;
  border-radius: 20px;
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: transform 0.3s ease, border-color 0.3s ease;
}

.tier-card:hover {
  transform: translateY(-10px);
  border-color: #de8787;
}

.is-featured {
  background: #282828;
  border-color: #de8787;
  box-shadow: 0 20px 40px rgba(0,0,0,0.4);
}

.popular-label {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: #de8787;
  color: #fff;
  padding: 4px 16px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 800;
}

.price-box { margin: 1.5rem 0; }
.currency { color: #888; font-size: 0.9rem; margin-right: 4px; }
.amount { font-size: 2rem; font-weight: 800; color: #fff; }

/* Feature List */
.feature-list {
  list-style: none;
  padding: 0;
  margin: 0 0 2rem 0;
  flex-grow: 1;
}

.feature-list li {
  padding: 8px 0;
  font-size: 0.95rem;
  color: #ccc;
  border-bottom: 1px solid #2a2a2a;
}

.check { color: #de8787; margin-right: 10px; font-weight: bold; }

.tier-btn {
  background: transparent;
  border: 1px solid #de8787;
  color: #de8787;
  padding: 12px;
  border-radius: 10px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.3s;
}

.tier-btn:hover {
  background: #de8787;
  color: #fff;
}

/* Animations */
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}

/* Responsive */
@media (max-width: 768px) {
  .hero-card { padding: 1.5rem; text-align: center; }
  .hero-visual { order: -1; } /* Image on top on mobile */
}
</style>
