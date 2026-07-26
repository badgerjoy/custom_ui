<script setup>
const services = [
  "Front end web development vue3 + vite",
  "Back end development in php ",
  "Social media integration",
  "Graphic design & web icons",
  "Screen printing & t-shirt design ",
  "Digital art & illustration",
  "Market place",
  "Free quotes",
  "Classifieds"
];
</script>

<template>
  <div class="about-container">
    <div class="content-wrapper">
      <h1>About Medialine</h1>
      <p class="mission"></p>

      <div class="services-grid">
        <div v-for="item in services" :key="item" class="service-card">
          <span class="dot"></span>
          <p class="service-text">{{ item }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Ensure the padding is included in the width calculation */
* {
  box-sizing: border-box;
}

.about-container {
  width: 100%;
  min-height: 150vh;
  background: #222; /* Dark elegant background */
  padding: 6rem 4rem;
  display: flex;
  justify-content: center;
  margin-top:0;
}

.content-wrapper {
  width: 100%;
  max-width: 1000px;
}

h1 {
  font-family: 'Inter', sans-serif;
  color: #fff;
  font-size: 36px;
  margin-bottom: 0.5rem;
  font-weight: 700;
}

.mission {
  color: #bbb;
  font-family: 'Inter', sans-serif;
  margin-bottom: 3rem;
  font-size: 1.1rem;
}

/* THE GRID SYSTEM */
.services-grid {
  display: grid;
  /* This creates 3 columns on desktop, 2 on tablet, and 1 on mobile automatically */
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.service-card {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.service-card:hover {
  transform: translateY(-5px);
  background: rgba(255, 255, 255, 0.1);
  border-color: #007bff;
}

.dot {
  width: 8px;
  height: 8px;
  background: #007bff;
  border-radius: 50%;
  margin-top: 6px;
  flex-shrink: 0;
}

.service-text {
  margin: 0;
  color: #e0e0e0;
  font-size: 16px;
  font-family: 'Inter', sans-serif;
  line-height: 1.4;
}

/* --- Responsive Adjustments --- */

@media only screen and (max-width: 600px) {
  .about-container {
    padding: 2rem 1rem; /* Less padding on small screens to save space */
  }

  h1 {
    font-size: 28px;
  }

  .services-grid {
    /* Forces a single column on very narrow screens so text doesn't squish */
    grid-template-columns: 1fr; 
    gap: 1rem;
  }

  .service-card {
    padding: 1rem;
  }
}
</style>
