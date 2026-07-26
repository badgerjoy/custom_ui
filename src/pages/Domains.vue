<script setup>
const domainInsights = [
  {
    title: 'DNS Management',
    icon: '⚙️',
    desc: 'Configuration of A, CNAME, MX, and TXT records for seamless mail and web routing.'
  },
  {
    title: 'SSL & Security',
    icon: '🔒',
    desc: 'End-to-end encryption to protect user data and boost your Google SEO ranking.'
  },
  {
    title: 'Global TLDs',
    icon: '🌍',
    desc: 'Registration and management across .com, .io, .au, and premium niche extensions.'
  }
];
</script>

<template>
  <section class="domain-info-section">
    <div class="content-wrapper">
      <div class="header-section">
        <span class="eyebrow">Digital Foundations</span>
        <h1>Domain Infrastructure<span class="accent">.</span></h1>
        <p class="lead-text">
          More than just a web address—your domain is the gateway to your brand's authority. 
          I handle the complex technical routing that keeps your business online 24/7.
        </p>
      </div>

      <div class="insight-grid">
        <div v-for="item in domainInsights" :key="item.title" class="insight-card">
          <div class="icon-wrap">{{ item.icon }}</div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
        </div>
      </div>

      <div class="dns-visual">
        <div class="visual-text">
          <h2>Understanding the DNS Journey</h2>
          <p>When a user types your URL, a global "phonebook" lookup happens in milliseconds.</p>
          
          <ul class="process-list">
            <li><strong>The Request:</strong> Browser asks the DNS for your server's IP.</li>
            <li><strong>The Translation:</strong> DNS converts `yourbrand.com` into a machine-readable IP address.</li>
            <li><strong>The Delivery:</strong> The server serves your Vue/React files to the user's screen.</li>
          </ul>
        </div>
        <div class="visual-graphic">
          
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.domain-info-section {
  padding: 8rem 1.5rem;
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
}

h1 {
  font-size: clamp(2.5rem, 6vw, 4rem);
  margin: 1rem 0;
}

.accent { color: #de8787; }

.lead-text {
  color: #888;
  max-width: 650px;
  font-size: 1.1rem;
  line-height: 1.6;
}

/* Insight Cards */
.insight-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin: 5rem 0;
}

.insight-card {
  background: #181818;
  padding: 3rem 2rem;
  border-radius: 24px;
  border: 1px solid #2a2a2a;
  transition: 0.4s ease;
}

.insight-card:hover {
  border-color: #de8787;
  transform: translateY(-8px);
}

.icon-wrap {
  font-size: 2rem;
  margin-bottom: 1.5rem;
}

h3 {
  color: #fff;
  font-size: 1.4rem;
  margin-bottom: 1rem;
}

.insight-card p {
  color: #aaa;
  line-height: 1.5;
  font-size: 0.95rem;
}

/* DNS Visual Section */
.dns-visual {
  display: flex;
  flex-wrap: wrap;
  gap: 4rem;
  align-items: center;
  background: #161616;
  padding: 4rem;
  border-radius: 32px;
  border: 1px solid #222;
}

.visual-text { flex: 1; min-width: 320px; }
.visual-graphic { flex: 1.2; min-width: 320px; }

h2 { font-size: 2rem; margin-bottom: 1.5rem; }

.process-list {
  list-style: none;
  padding: 0;
  margin-top: 2rem;
}

.process-list li {
  margin-bottom: 1.5rem;
  padding-left: 1.5rem;
  border-left: 2px solid #de8787;
  color: #ccc;
}

.process-list strong {
  display: block;
  color: #de8787;
  margin-bottom: 5px;
}

/* Mobile */
@media (max-width: 768px) {
  .dns-visual { padding: 2rem; }
  .header-section { text-align: center; }
  .lead-text { margin: 1rem auto; }
}
</style>
