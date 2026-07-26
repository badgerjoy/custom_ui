<script setup>
const socialFeatures = [
  { 
    title: 'Live API Feeds', 
    icon: '🔄', 
    desc: 'Automated syncing of Instagram, TikTok, or LinkedIn feeds directly into your web interface.' 
  },
  { 
    title: 'Social Graph Meta', 
    icon: '🖼️', 
    desc: 'Optimized Open Graph tags to ensure your site looks premium when shared on any platform.' 
  },
  { 
    title: 'Conversion Pixels', 
    icon: '🎯', 
    desc: 'Seamless integration of Meta, TikTok, and Google pixels for precision retargeting.' 
  }
]
</script>

<template>
  <section class="social-integration">
    <div class="content-wrapper">
      <div class="header-section">
        <span class="eyebrow">Omnichannel Strategy</span>
        <h1>Social Media Integration<span class="accent">.</span></h1>
        <p class="lead-text">
          I bridge the gap between your community and your platform. By building a unified digital ecosystem, I turn social followers into website conversions.
        </p>
      </div>

      <div class="integration-grid">
        <div v-for="feature in socialFeatures" :key="feature.title" class="integration-card">
          <div class="icon-box">{{ feature.icon }}</div>
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.desc }}</p>
        </div>
      </div>

      <div class="value-panel">
        <div class="visual-placeholder">
          <div class="phone-mockup">
            <div class="social-feed-anim">
              <div class="post"></div>
              <div class="post"></div>
              <div class="post"></div>
            </div>
          </div>
        </div>
        <div class="text-content">
          <h2>Why Connect Your Ecosystem?</h2>
          <div class="benefit-item">
            <strong>Social Proof</strong>
            <p>Real-time feeds show visitors that your brand is active, human, and trusted by a living community.</p>
          </div>
          <div class="benefit-item">
            <strong>Seamless Experience</strong>
            <p>I implement "Single Sign-On" (SSO) and social sharing triggers that keep users engaged without friction.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.social-integration {
  padding: 8rem 1.5rem;
  background: #111; /* Solidified the deep dark theme */
  color: #fff;
  font-family: 'Inter', sans-serif;
}

.content-wrapper {
  max-width: 1200px;
  margin: 0 auto;
}

/* Header */
.eyebrow {
  color: #de8787;
  text-transform: uppercase;
  letter-spacing: 4px;
  font-weight: 800;
  font-size: 0.75rem;
  display: block;
}

h1 {
  font-size: clamp(2.2rem, 5vw, 3.5rem);
  font-weight: 900;
  margin: 1rem 0;
}

.accent { color: #de8787; }

.lead-text {
  color: #888;
  max-width: 600px;
  font-size: 1.1rem;
  line-height: 1.6;
}

/* Integration Cards */
.integration-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin: 5rem 0;
}

.integration-card {
  background: #181818;
  border: 1px solid #2a2a2a;
  padding: 3rem 2rem;
  border-radius: 24px;
  transition: all 0.4s ease;
}

.integration-card:hover {
  border-color: #de8787;
  transform: translateY(-10px);
  background: #1c1c1c;
}

.icon-box {
  font-size: 2rem;
  margin-bottom: 1.5rem;
  background: rgba(222, 135, 135, 0.1);
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
}

h3 {
  font-size: 1.3rem;
  margin-bottom: 1rem;
}

.integration-card p {
  color: #aaa;
  line-height: 1.5;
  font-size: 0.95rem;
}

/* Value Panel */
.value-panel {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4rem;
  background: #161616;
  padding: 4rem;
  border-radius: 32px;
  border: 1px solid #222;
}

.visual-placeholder { flex: 1; min-width: 280px; display: flex; justify-content: center; }
.text-content { flex: 1.5; min-width: 320px; }

h2 { font-size: 2rem; margin-bottom: 2rem; }

.benefit-item { margin-bottom: 2rem; }
.benefit-item strong { color: #de8787; display: block; margin-bottom: 0.5rem; font-size: 0.9rem; text-transform: uppercase; }
.benefit-item p { color: #ccc; line-height: 1.6; }

/* Phone Mockup Styling */
.phone-mockup {
  width: 200px;
  height: 400px;
  border: 6px solid #333;
  border-radius: 30px;
  padding: 10px;
  background: #000;
}

.social-feed-anim .post {
  height: 80px;
  background: #222;
  margin-bottom: 10px;
  border-radius: 8px;
  opacity: 0.5;
}

/* Mobile */
@media (max-width: 768px) {
  .value-panel { padding: 2rem; }
  .header-section { text-align: center; }
  .lead-text { margin: 1.5rem auto; }
}
</style>
