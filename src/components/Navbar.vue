
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { RouterLink } from 'vue-router';

// Asset Imports
import imgUrl from '/bitmap.png'; // Your Logo

// State Management
const isMobileMenuOpen = ref(false);
const isDropdownOpen = ref(false);

// Logic Functions
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
  // If we open the mobile menu, keep dropdown closed initially
  if (isMobileMenuOpen.value) isDropdownOpen.value = false;
};

const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
};

const closeMenus = () => {
  isMobileMenuOpen.value = false;
  isDropdownOpen.value = false;
};

// Close menus when clicking anywhere outside the navbar
const handleClickOutside = (event: Event) => {
  const target = event.target as HTMLElement;
  if (!target.closest('.navbar')) {
    closeMenus();
  }
};

// Lifecycle Hooks
onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>




<template>
  <nav class="navbar">
    <div class="nav-container">
     
        <img :src="imgUrl" alt="Logo" />
     
      
      <button @click="toggleMobileMenu" class="menu-toggle" :class="{ 'is-open': isMobileMenuOpen }">
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
      </button>

      <div :class="['nav-links', { 'is-active': isMobileMenuOpen }]">
        <router-link to="/" @click="closeMenus">Home</router-link>
        <router-link to="/about" @click="closeMenus">About</router-link>
        <router-link to="/shop" @click="closeMenus">Portfolio</router-link>
        
        <div class="dropdown" @mouseenter="isDropdownOpen = true" @mouseleave="isDropdownOpen = false">
          <button @click="toggleDropdown" class="dropdown-toggle">
            Services <span class="arrow">▼</span>
          </button>
          
          <transition name="fade">
            <div v-if="isDropdownOpen" class="dropdown-menu">
              <router-link to="/services/web" @click="closeMenus">Digital marketing</router-link>
              <router-link to="/services/mobile" @click="closeMenus">Website-maintanance</router-link>
              <div class="dropdown-divider"></div>
              <router-link to="/printing" @click="closeMenus">Security</router-link>
            </div>
          </transition>
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
/* Core Navbar Style */
.navbar {
  position: sticky;
  top: 0;
  z-index: 1000;
  background-color: rgba(34, 34, 34, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #333;
  font-family: 'Inter', sans-serif;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 1.5rem;
}

 img {
  height:60px; /* Controlled height for logo */
  width:auto;
  transition: transform 0.3s ease;
}

.brand:hover img {
  transform: scale(1.05);
}

/* Nav Links */
.nav-links {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.nav-links a, .dropdown-toggle {
  color: #ccc;
  text-decoration: none;
  padding: 0.8rem 1rem;
  font-size: 0.95rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.nav-links a:hover, .dropdown-toggle:hover {
  color: #de8787;
}

/* Active State to match web.vue */
.router-link-exact-active {
  color:blue!important;
  position: relative;
}

.router-link-exact-active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 1rem;
  right: 1rem;
  height: 2px;
  background:lightgray;
}

/* Dropdown Polishing */
.dropdown { position: relative; }
.dropdown-toggle { background: none; border: none; cursor: pointer; }
.arrow { font-size: 0.7rem; margin-left: 4px; transition: 0.3s; }
.dropdown:hover .arrow { transform: rotate(180deg); }

.dropdown-menu {
  position: absolute;
  top: 100%;
  display:flex;
  
  align-items:center;
  flex-direction:column;
  right: 0;
  background-color: #222;
  border: 1px solid #444;
  border-radius: 8px;
  min-width: 180px;
  padding: 0.5rem 0;
  box-shadow: 0 10px 25px rgba(0,0,0,0.5);
}

.dropdown-menu a {
  padding: 0.7rem 1.2rem;
  font-size: 0.9rem;
  border-bottom: none;
}

.dropdown-divider {
  height: 1px;
  background: #333;
  margin: 0.5rem 0;
}

/* Mobile Toggle Hamburger */
.menu-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
}

.bar {
  width: 25px;
  height: 2px;
  background-color: white;
  transition: 0.3s;
}

/* Mobile Adjustments */
@media (max-width: 768px) {
  .menu-toggle { display: flex; }
  
  .nav-links {
    display: none;
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    background: #222;
    padding: 1rem 0;
    border-bottom: 1px solid #333;
  }

  .nav-links.is-active { display: flex; }
  
  .dropdown-menu {
    position: static;
    width: 100%;
    background: #1a1a1a;
    box-shadow: none;
    border: none;
  }
}

/* Animations */
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
