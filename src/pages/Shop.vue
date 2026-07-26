<script setup>
//import { computed } from 'vue';
//import { useRoute } from 'vue-router';
//import { useHead } from '@unhead/vue'

//const route = useRoute();
//const siteUrl = 'https://medialine.co.za';
//const pageUrl = computed(() => `${siteUrl}${route.path}`);

//const shareImageUrl = "https://sculpturehub.co.za/024.webp"; 
//const pageTitle = "Digital Prints Collection | SculptureHub";
//const pageDescription = "Authentic digital paintings (not AI). Printed on A3 or available for copyright purchase.";

/*useHead({
  title: 'SculptureHub | Digital Art',
  meta: [
    { name: 'description', content: pageDescription },
    { property: 'og:title', content: 'Digital Masterpieces - SculptureHub' },
    { property: 'og:description', content: pageDescription },
    { property: 'og:image', content: shareImageUrl },
    { property: 'og:url', content: pageUrl.value },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', pageTitle },
    { name: 'twitter:description', content: pageDescription },
    { name: 'twitter:image', content: shareImageUrl },
  ]
})*

//const getImageUrl = (name) => `/digital/${name}`;

// Restored WhatsApp Logic
const contactForDigital = (item, index) => {
  const absoluteImageUrl = `${siteUrl}${getImageUrl(item.id)}`;
  const messageText = 
    `Hi, I am interested in this Digital Print:\n` +
    `📦 Item-no #D-${index + 1}\n` +
    `🎨 Name: ${item.name}\n` +
    `💰 Price: R400.00\n\n` +
    `Reference Image: ${absoluteImageUrl}`;

  const encodedMessage = encodeURIComponent(messageText);
  window.open(`https://wa.me/27728901855?text=${encodedMessage}`, '_blank');
}

/*const digitalPrints = [
  { id: '01.png', name: 'Digital Print #1' },
  { id: '02.png', name: 'Digital Print #2' },
  { id: '04.png', name: 'Digital Print #3' },
  { id: '05.png', name: 'Digital Print #4' },
  { id: '017.png', name: 'Digital Print #5' },
  { id: '06.png', name: 'Digital Print #6' },
  { id: '022.jpg', name: 'Digital Print #7' },
  { id: '08.png', name: 'Digital Print #8' },
  { id: '09.png', name: 'Digital Print #9' },
  { id: '010.jpg', name: 'Digital Print #10' },
  { id: '021.png', name: 'Digital Print #11' },
  { id: '014.png', name: 'Digital Print #12' },
  { id: '019.png', name: 'Digital Print #13' },
  { id: '020.png', name: 'Digital Print #14' },
  { id: '015.png', name: 'Digital Print #15' },
  { id: '016.png', name: 'Digital Print #16' },
  { id: '013.png', name: 'Digital Print #17' },
  { id: '018.png', name: 'Digital Print #18' },
  { id: '012.png', name: 'Digital Print #19' },
  { id: '011.png', name: 'Digital Print #20' },
  { id: '03.jpg', name: 'Digital Print #21' },
  { id: '07.png', name: 'Digital Print #22' },
  { id: '024.png', name: 'Digital Print #23' },
  { id: '025.png', name: 'Digital Print #24' }
]*/

//const shareText = encodeURIComponent("Check out these Digital Prints!");
</script>

<template>
  <div class="page-container">
    <div class="header_1">
      <h1>Digital prints</h1>
      <p>&bull; Authentic digital painting (Not AI generated)</p>
      <p>&bull; Printed on A3 or buy copyright @R1500.00</p>
      <p>&bull; Last updated at 18-09-2025</p>
    </div>
   

    <div class="gallery-grid">
      <div v-for="(item, index) in digitalPrints" :key="index" class="sculpture-card">
        <p class="item-no">Item-no #D-{{ index + 1 }}</p>
        <div class="img-wrapper">
          <img :src="getImageUrl(item.id)" :alt="item.name" loading="lazy" />
        </div>
        <p class="sculpture-name">{{ item.name }}</p>
        <h6 class="price">R400.00</h6>
        
        <button class="buy-btn" @click="contactForDigital(item, index)">
          Inquire via WhatsApp
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Page Wrapper to fix the footer positioning */
.page-container {
  width: 100%;
  clear: both;
}

.header_1 {
  width: 100%;
  text-align: center;
  padding: 3rem 1rem;
  background: #fff;
  margin-top:5rem;
}

.header_1 h1 { font-family: sans-serif; color: #333; font-size: 28px; margin: 0; }
.header_1 p { display: block; color: #666; font-size: 16px; margin-top: 5px; text-decoration: none; }

.share_container {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-top: 20px;
  align-items: center;
}
.wa { color: #25D366; }
.fb { color: #1877F2; }
.tw { color: #1DA1F2; }
.in { color: #0077B5; }
.share_container span { font-weight: bold; color: #333; font-size: 18px; }

.gallery-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

@media (min-width: 480px) {
  .gallery-grid { grid-template-columns: repeat(3, 1fr); }
}

@media (min-width: 1025px) {
  .gallery-grid { grid-template-columns: repeat(4, 1fr); gap: 40px; }
}

.sculpture-card {
  background: #fff;
  padding: 1rem;
  outline: 1px solid lightgray;
  text-align: center;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.07);
  transition: transform 0.3s ease;
  display: flex;
  flex-direction: column;
}

.sculpture-card:hover { transform: translateY(-5px); }

.img-wrapper {
  width: 100%;
  height: 300px; 
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
  overflow: hidden;
}

.sculpture-card img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain; 
}

.sculpture-name { font-weight: bold; font-size: 16px; color: #333; margin-bottom: 5px; }

/* Fixed price style to match other pages */
.price { 
  font-size: 18px; 
  color: #666; 
  margin: 10px 0; 
  font-family: sans-serif; 
}

.item-no { font-size: 16px; color: #333; margin-bottom:5px; }

/* RESTORED BUTTON CSS */
.buy-btn {
  margin-top: auto;
  background-color: #25D366;
  color: white;
  border: none;
  padding: 12px 15px;
  border-radius: 5px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s ease;
}

.buy-btn:hover {
  background-color: #128c7e;
}
</style>
