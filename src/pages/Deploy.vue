<script setup>
const deploymentPaths = [
  { name: 'cPanel & Shared', icon: '📁', desc: 'Standard hosting for landing pages and small business sites.' },
  { name: 'Heroku & PaaS', icon: '💜', desc: 'Managed platforms for rapid app deployment and scaling.' },
  { name: 'VPS Hosting', icon: '🖥️', desc: 'Full root access via DigitalOcean or Linode for custom setups.' },
  { name: 'AWS & Cloud', icon: '☁️', desc: 'Enterprise-grade infrastructure using EC2, S3, and Lambda.' }
]
</script>

<template>
  <section class="deployment-container">
    <div class="content-wrapper">
      <div class="section-header">
        <span class="eyebrow">Infrastructure</span>
        <h1>Deployment Options<span class="accent">.</span></h1>
        <p>I provide flexible hosting and deployment strategies tailored to project scale and performance requirements.</p>
      </div>

      <div class="infra-grid">
        <div v-for="path in deploymentPaths" :key="path.name" class="infra-card">
          <div class="card-content">
            <span class="path-icon">{{ path.icon }}</span>
            <div class="path-details">
              <h3>{{ path.name }}</h3>
              <p>{{ path.desc }}</p>
            </div>
          </div>
          <div class="status-indicator">
            <span class="dot"></span> Ready to Deploy
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.deployment-container {
  padding: 6rem 1.5rem;
  background: #111;
  color: #fff;
  font-family: 'Inter', sans-serif;
}

.content-wrapper {
  max-width: 1100px;
  margin: 0 auto;
}

/* Header */
.section-header {
  margin-bottom: 4rem;
}

.eyebrow {
  color: #de8787;
  text-transform: uppercase;
  letter-spacing: 4px;
  font-weight: 700;
  font-size: 0.8rem;
  display: block;
  margin-bottom: 0.5rem;
}

h1 {
  font-size: 2.5rem;
  font-weight: 800;
  margin: 0;
}

.accent { color: #de8787; }

p {
  color: #888;
  max-width: 600px;
  margin-top: 1rem;
  line-height: 1.6;
}

/* Grid Layout */
.infra-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
}

.infra-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid #333;
  border-radius: 16px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.infra-card:hover {
  background: rgba(222, 135, 135, 0.05);
  border-color: #de8787;
  transform: translateY(-5px);
}

.path-icon {
  font-size: 2rem;
  display: block;
  margin-bottom: 1.5rem;
}

h3 {
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
  color: #fff;
}

.path-details p {
  font-size: 0.9rem;
  color: #999;
  line-height: 1.4;
}

/* Status Bar */
.status-indicator {
  margin-top: 2rem;
  font-size: 0.7rem;
  text-transform: uppercase;
  font-weight: 800;
  color: #666;
  display: flex;
  align-items: center;
  gap: 8px;
}

.dot {
  width: 6px;
  height: 6px;
  background: #00ff88; /* Green for "Ready" */
  border-radius: 50%;
  box-shadow: 0 0 10px #00ff88;
}

/* Mobile */
@media (max-width: 768px) {
  .section-header { text-align: center; }
  p { margin: 1rem auto; }
}
</style>
