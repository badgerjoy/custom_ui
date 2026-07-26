<script setup>
const imgUrl = new URL('./../assets/044.svg', import.meta.url).href

const services = [
  { title: 'T-shirt Design & Printing', desc: 'T-shirts, hoodies, and custom workwear.', icon: '👕' },
  { title: 'Signage & vinyl', icon: '🪧', desc: 'High-quality signage on boards, banners, and rigid media.' },
  
]
</script>

<template>
  <section class="screenprint-container">
    <div class="hero-card">
      <div class="hero-content">
        <span class="eyebrow">Industrial Quality</span>
        <h1>Screenprinting <span class="accent">&</span> Design</h1>
        <p class="hero-lead">
           Printing solutions for apparel and clothing. 
          We combine traditional craftsmanship with modern design precision.
        </p>
        
        <div class="service-list">
          <div v-for="service in services" :key="service.title" class="service-item">
            <span class="service-icon">{{ service.icon }}</span>
            <div>
              <span class="service-title">{{ service.title }}</span>
              <p class="service-desc">{{ service.desc }}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div class="hero-visual">
        <img :src="imgUrl" alt="Printing Equipment Illustration" class="main-img" />
      </div>
    </div>

    <div class="workflow-hint">
      
    </div>
  </section>
</template>

<style scoped>
.screenprint-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 1.5rem;
  font-family: 'Inter', system-ui, sans-serif;
  color: #f0f0f0;
}

/* Hero Section */
.hero-card {
  display: flex;
  flex-wrap: wrap;
  background: #1e1e1e;
  border: 1px solid #333;
  border-radius: 24px;
  padding: 3.5rem;
  gap: 3rem;
  align-items: center;
}

.hero-content {
  flex: 1.2;
  min-width: 320px;
}

.eyebrow {
  color: #de8787;
  text-transform: uppercase;
  letter-spacing: 3px;
  font-weight: 700;
  font-size: 0.8rem;
}

h1 {
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  font-weight: 800;
  margin: 0.5rem 0 1.5rem;
  line-height: 1.1;
}

.accent { color: #de8787; }

.hero-lead {
  color: lightgray;
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 2.5rem;
}

/* Service Items */
.service-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.service-item {
  display: flex;
  gap: 1.25rem;
  align-items: flex-start;
}

.service-icon {
  font-size: 1.5rem;
  background: #2a2a2a;
  padding: 10px;
  border-radius: 12px;
  border: 1px solid #444;
}

.service-title {
  display: block;
  font-weight: 600;
  color: #fff;
  font-size: 1.05rem;
}

.service-desc {
  color:lightgray;
  font-size: 0.9rem;
  margin-top: 4px;
}

/* Visuals */
.hero-visual {
  flex: 1;
  display: flex;
  justify-content: center;
  min-width: 300px;
}

.main-img {
  width: 90%;
  max-width: 400px;
  filter: drop-shadow(0 20px 40px rgba(0,0,0,0.5));
}

.workflow-hint {
  margin-top: 3rem;
  text-align: center;
  color: #555;
  font-style: italic;
}

/* Responsive */
@media (max-width: 768px) {
  .hero-card { padding: 2rem; text-align: center; }
  .service-item { flex-direction: column; align-items: center; }
  .service-desc { text-align: center; }
  .hero-visual { order: -1; }
}
</style>
