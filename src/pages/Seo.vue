<script setup>
const seoFeatures = [
  { 
    title: 'Core Web Vitals', 
    icon: '📊', 
    desc: 'Optimizing LCP, FID, and CLS scores to meet Google\'s strict performance benchmarks.' 
  },
  { 
    title: 'Semantic Content', 
    icon: '✍️', 
    desc: 'Beyond keywords—structuring data so search engines understand the context of your brand.' 
  },
  { 
    title: 'Mobile-First Indexing', 
    icon: '📱', 
    desc: 'Ensuring flawless execution on mobile devices, which Google now uses as its primary index.' 
  }
]
</script>

<template>
  <section class="seo-container">
    <div class="content-wrapper">
      <div class="header-section">
        <span class="eyebrow">Search Intelligence</span>
        <h1>SEO Strategy <span class="accent">&</span> Analytics</h1>
        <p class="lead-text">
          Visibility is the currency of the digital age. I implement data-backed search strategies that bridge the gap between your brand and your future customers.
        </p>
      </div>

      <div class="feature-grid">
        <div v-for="feature in seoFeatures" :key="feature.title" class="feature-card">
          <div class="card-top">
            <span class="feature-icon">{{ feature.icon }}</span>
            <h3>{{ feature.title }}</h3>
          </div>
          <p>{{ feature.desc }}</p>
        </div>
      </div>

      <div class="education-panel">
        <div class="edu-text">
          <h2>The Path to Page One</h2>
          <p>SEO is a marathon, not a sprint. We focus on three foundational levels to ensure long-term organic growth:</p>
          
          <div class="process-steps">
            <div class="step">
              <span class="step-label">Phase 1: Technical</span>
              <p>Site speed, XML sitemaps, and secure HTTPS protocols.</p>
            </div>
            <div class="step">
              <span class="step-label">Phase 2: On-Page</span>
              <p>Meta descriptions, H1-H6 hierarchy, and image alt-text.</p>
            </div>
            <div class="step">
              <span class="step-label">Phase 3: Authority</span>
              <p>Building high-quality backlinks and social signals.</p>
            </div>
          </div>
        </div>
        <div class="edu-visual">
          <div class="growth-chart">
            <div class="bar-container">
              <div class="bar" style="height: 30%"></div>
              <div class="bar" style="height: 45%"></div>
              <div class="bar" style="height: 70%"></div>
              <div class="bar highlight" style="height: 95%"></div>
            </div>
            <span class="chart-caption">Projected Visibility Growth</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.seo-container {
  padding: 6rem 1.5rem;
  background: #111;
  color: #fff;
  font-family: 'Inter', sans-serif;
}

.content-wrapper {
  max-width: 1200px;
  margin: 0 auto;
}

/* Typography */
.eyebrow {
  color: #de8787;
  text-transform: uppercase;
  letter-spacing: 4px;
  font-weight: 800;
  font-size: 0.8rem;
  display: block;
  margin-bottom: 0.5rem;
}

h1 {
  font-size: clamp(2.2rem, 5vw, 3.5rem);
  font-weight: 800;
  margin: 0;
}

.accent { color: #de8787; }

.lead-text {
  color: #888;
  max-width: 650px;
  margin-top: 1.5rem;
  font-size: 1.1rem;
  line-height: 1.6;
}

/* Feature Grid */
.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin: 5rem 0;
}

.feature-card {
  background: #181818;
  border: 1px solid #333;
  padding: 2.5rem;
  border-radius: 20px;
  transition: all 0.3s ease;
}

.feature-card:hover {
  border-color: #de8787;
  transform: translateY(-8px);
}

.card-top {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.feature-icon { font-size: 1.8rem; }

h3 { font-size: 1.25rem; margin: 0; }

.feature-card p {
  color: #999;
  font-size: 0.95rem;
  line-height: 1.5;
}

/* Education Panel */
.education-panel {
  background: #161616;
  border: 1px solid #222;
  border-radius: 32px;
  padding: 4rem;
  display: flex;
  flex-wrap: wrap;
  gap: 4rem;
  align-items: center;
}

.edu-text { flex: 1; min-width: 320px; }
.edu-visual { flex: 1; display: flex; justify-content: center; min-width: 300px; }

.process-steps {
  margin-top: 2.5rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.step-label {
  display: block;
  color: #de8787;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.75rem;
  margin-bottom: 4px;
}

.step p { color: #ccc; margin: 0; font-size: 0.95rem; }

/* Growth Chart Visual */
.growth-chart {
  width: 100%;
  max-width: 350px;
  text-align: center;
}

.bar-container {
  display: flex;
  align-items: flex-end;
  gap: 15px;
  height: 200px;
  margin-bottom: 1.5rem;
  padding: 10px;
  border-bottom: 2px solid #333;
}

.bar {
  flex: 1;
  background: #333;
  border-radius: 6px 6px 0 0;
}

.bar.highlight {
  background: #de8787;
  box-shadow: 0 0 20px rgba(222, 135, 135, 0.3);
}

.chart-caption {
  font-size: 0.75rem;
  color: #555;
  text-transform: uppercase;
  font-weight: 800;
}

/* Mobile */
@media (max-width: 768px) {
  .education-panel { padding: 2rem; }
  .header-section { text-align: center; }
  .lead-text { margin: 1.5rem auto; }
}
</style>
