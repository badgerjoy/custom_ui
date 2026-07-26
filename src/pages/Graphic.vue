<script setup>
const imgUrl = new URL('./../assets/0665.png', import.meta.url).href

const services = [
  { label: 'Logo & Brand Design', icon: '✦', price: 'from R500' },
  { label: 'Catalogue & Menus', icon: '📖', price: 'from R1200' },
  { label: 'Business Cards & Letterheads', icon: '✉', price: 'from R400' },
  { label: 'Website Banners & Icons', icon: '🖥', price: 'from R300' },
  { label: 'Illustration & Animation', icon: '🎨', price: 'from R400' },
  { label: 'Custom GIFs', icon: '🎬', price: 'from R200' }
]
</script>

<template>
  <div class="page-wrapper">
    <header class="about-hero">
      <div class="hero-content">
        <span class="eyebrow">Creative Services</span>
        <h1>Graphic Design</h1>
        <p>Premium visual solutions tailored to your brand's unique identity.</p>
        <button class="cta-button">Get a Custom Quote</button>
      </div>
      <div class="hero-visual">
        <img :src="imgUrl" alt="Design Portfolio Visual" />
      </div>
    </header>

    <section class="pricing-section">
      <div class="section-header">
        <h2>Service Pricing</h2>
        <p>Transparent rates for high-quality design deliverables.</p>
      </div>

      <div class="pricing-grid">
        <div v-for="item in services" :key="item.label" class="price-card">
          <div class="card-top">
            <span class="item-icon">{{ item.icon }}</span>
            <h3 class="item-label">{{ item.label }}</h3>
          </div>
          <div class="card-bottom">
            <span class="price-tag">{{ item.price }}</span>
            <p class="price-detail">Starting rate / per project</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  font-family: 'Inter', -apple-system, sans-serif;
  color: #fff;
  background-color: #111; /* Dark theme base */
}

/* --- Hero Section --- */
.about-hero {
  background: linear-gradient(135deg, #1e1e1e 0%, #111 100%);
  border-radius: 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  margin-bottom: 5rem;
  border: 1px solid #333;
}

.hero-content {
  flex: 1.2;
  padding: 4rem;
  min-width: 320px;
}

.eyebrow {
  color:lightgray;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 0.85rem;
  font-weight: 700;
  display: block;
  margin-bottom: 1rem;
}

h1 {
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  margin-bottom: 1.5rem;
  font-weight: 800;
  line-height: 1.1;
}

.cta-button {
  margin-top: 2rem;
  padding: 1rem 2rem;
  background:#214478;
  color: #000;
  border: none;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.cta-button:hover {
  transform: scale(1.05);
  background: #00f0ce;
}

.hero-visual {
  flex: 1;
  padding: 2rem;
  display: flex;
  justify-content: center;
}

.hero-visual img {
  width: 90%;
  max-width: 400px;
  filter: drop-shadow(0 0 30px #2C5AA0);
}

/* --- Pricing Section --- */
.section-header {
  text-align: center;
  margin-bottom: 3rem;
}

.section-header h2 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.section-header p {
  color: #888;
}

.pricing-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.price-card {
  background: #1c1c1c;
  border: 1px solid #333;
  border-radius: 16px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: all 0.3s ease;
}

.price-card:hover {
  border-color: #00d1b2;
  transform: translateY(-8px);
  background: #222;
}

.card-top {
  margin-bottom: 2rem;
}

.item-icon {
  font-size: 2rem;
  display: block;
  margin-bottom: 1rem;
}

.item-label {
  font-size: 1.25rem;
  font-weight: 600;
  color: #fff;
}

.price-tag {
  display: block;
  font-size: 1.75rem;
  font-weight: 800;
  color:lightgray;
}

.price-detail {
  font-size: 0.85rem;
  color: #666;
  margin-top: 0.25rem;
}

/* --- Responsive Adjustments --- */
@media (max-width: 768px) {
  .hero-content {
    padding: 2.5rem;
    text-align: center;
  }
  .about-hero {
    flex-direction: column;
  }
}
</style>
