<script setup>
const wireframePhases = [
  { 
    title: 'User Flow Architecture', 
    icon: '🗺️', 
    desc: 'Mapping the digital journey to ensure every click serves a purpose and leads toward your conversion goals.' 
  },
  { 
    title: 'Low-Fidelity Prototyping', 
    icon: '📐', 
    desc: 'Focusing on content hierarchy and functional logic without the distraction of colors or images.' 
  },
  { 
    title: 'Interactive Skeletons', 
    icon: '🖱️', 
    desc: 'Clickable models that allow you to test the user experience (UX) before a single line of code is written.' 
  }
]
</script>

<template>
  <section class="wireframe-process">
    <div class="content-wrapper">
      <div class="header-section">
        <span class="eyebrow">Strategic Blueprinting</span>
        <h1>The Architecture of UX<span class="accent">.</span></h1>
        <p class="lead-text">
          Success is built on a solid foundation. I bridge the gap between abstract ideas and functional code through a rigorous wireframing process that eliminates guesswork.
        </p>
      </div>

      <div class="phase-grid">
        <div v-for="phase in wireframePhases" :key="phase.title" class="phase-card">
          <div class="card-accent"></div>
          <span class="phase-icon">{{ phase.icon }}</span>
          <h3>{{ phase.title }}</h3>
          <p>{{ phase.desc }}</p>
        </div>
      </div>

      <div class="visual-panel">
        <div class="skeleton-ui">
          <div class="skele-header"></div>
          <div class="skele-hero">
            <div class="skele-circle"></div>
            <div class="skele-line"></div>
            <div class="skele-line short"></div>
          </div>
          <div class="skele-grid">
            <div class="skele-box"></div>
            <div class="skele-box"></div>
            <div class="skele-box"></div>
          </div>
        </div>

        <div class="edu-content">
          <h2>Why Wireframe First?</h2>
          <div class="benefit">
            <strong>01. Risk Mitigation</strong>
            <p>Identifying logic flaws and usability issues early saves hundreds of hours in the development phase.</p>
          </div>
          <div class="benefit">
            <strong>02. Content-First Design</strong>
            <p>We ensure the layout supports your message, rather than trying to fit content into a generic template.</p>
          </div>
          <div class="benefit">
            <strong>03. Component Logic</strong>
            <p>My wireframes translate directly into Vue/React component structures for an efficient dev handover.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.wireframe-process {
  padding: 8rem 1.5rem;
  background: #111;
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
}

h1 {
  font-size: clamp(2.2rem, 5vw, 3.5rem);
  font-weight: 900;
  margin: 1rem 0;
}

.accent { color: #de8787; }

.lead-text {
  color: #888;
  max-width: 650px;
  font-size: 1.1rem;
  line-height: 1.6;
}

/* Phase Cards */
.phase-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin: 5rem 0;
}

.phase-card {
  background: #181818;
  padding: 3rem 2rem;
  border-radius: 24px;
  border: 1px solid #2a2a2a;
  position: relative;
  transition: all 0.4s ease;
}

.phase-card:hover {
  border-color: #de8787;
  transform: translateY(-10px);
}

.phase-icon {
  font-size: 2rem;
  margin-bottom: 1.5rem;
  display: block;
}

h3 { margin-bottom: 1rem; }

.phase-card p {
  color: #aaa;
  font-size: 0.95rem;
  line-height: 1.5;
}

/* Skeleton UI Visual */
.visual-panel {
  display: flex;
  flex-wrap: wrap;
  gap: 4rem;
  background: #161616;
  padding: 4rem;
  border-radius: 32px;
  border: 1px solid #222;
  align-items: center;
}

.skeleton-ui {
  flex: 1;
  min-width: 280px;
  background: #000;
  border: 1px solid #333;
  padding: 20px;
  border-radius: 12px;
  opacity: 0.7;
}

.skele-header { height: 15px; background: #222; margin-bottom: 25px; border-radius: 4px; width: 40%; }
.skele-hero { margin-bottom: 30px; }
.skele-circle { width: 50px; height: 50px; background: #1a1a1a; border-radius: 50%; margin-bottom: 15px; }
.skele-line { height: 10px; background: #222; margin-bottom: 8px; border-radius: 2px; }
.skele-line.short { width: 60%; }
.skele-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }
.skele-box { height: 60px; background: #1a1a1a; border-radius: 4px; }

/* Benefits Section */
.edu-content { flex: 1.5; min-width: 320px; }

h2 { font-size: 2rem; margin-bottom: 2.5rem; }

.benefit { margin-bottom: 2rem; }
.benefit strong {
  display: block;
  color: #de8787;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 6px;
}
.benefit p { color: #ccc; line-height: 1.6; }

/* Mobile */
@media (max-width: 768px) {
  .visual-panel { padding: 2rem; }
  .header-section { text-align: center; }
  .lead-text { margin: 1.5rem auto; }
}
</style>
