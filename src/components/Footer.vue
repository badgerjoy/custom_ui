<template>
  <footer class="footer-wrapper">
    <div class="footer-grid">
      <div class="footer-column">
        <img class="footer-logo" src="/090.png?url" alt="Logo" />
        <h4>Legal</h4>
        <nav class="footer-links">
          <router-link to="/terms">Terms of Service</router-link>
          <router-link to="/privacy">Privacy Policy</router-link>
        </nav>
      </div>

      <div class="footer-column">
        <h4>Technology Stack</h4>
        <nav class="footer-links">
          <span>Vue JS & Nuxt</span>
          <span>Node JS & Codeigniter</span>
          <span>Python + flask</span>
          <span></span>
        </nav>
      </div>

      <div class="footer-column">
        <h4>Share on Social Media</h4>
        <div class="social-row">
          <a href="http://twitter.com/share?url=https://craftvendor.co.za" target="_blank" aria-label="Twitter">
            <font-awesome-icon size="2x" class="social-icon" :icon="['fab', 'x-twitter']" />
          </a>
          <a href="https://api.whatsapp.com/send?text=https://www.craftvendor.co.za/" target="_blank" aria-label="WhatsApp">
            <font-awesome-icon size="2x" class="social-icon" :icon="['fab', 'whatsapp']" />
          </a>
          <a href="https://linkedin.com/shareArticle?url=https://www.craftvendor.co.za/" target="_blank" aria-label="LinkedIn">
            <font-awesome-icon size="2x" class="social-icon" :icon="['fab', 'linkedin']" />
          </a>
          <a href="https://www.facebook.com/sharer/sharer.php?u=https://craftvendor.co.za" target="_blank" aria-label="Facebook">
            <font-awesome-icon size="2x" class="social-icon" :icon="['fab', 'facebook']" />
          </a>
        </div>

        <h4 class="contact-title">Contact Us</h4>
        <nav class="footer-links">
          <a href="mailto:admin@sculppturehub.co.za">Admin</a>
          <a href="mailto:sales@sculppturehub.co.za">Sales</a>
          <a href="#">I.T & Technology</a>
        </nav>
      </div>
    </div>
    
    <div class="footer-bottom">
      &copy; 2026 SculpptureHub. All rights reserved.
    </div>
  </footer>
</template>

<style scoped>
.footer-wrapper {
  background: #1c1c1c; /* Slightly darker than nav for depth */
  border-top: 1px solid #333;
  padding: 4rem 1.5rem 2rem;
  font-family: 'Inter', sans-serif;
  color: #ccc;
}

.footer-grid {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 3rem;
}

.footer-column {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.footer-logo {
  width: 60%;
  max-width: 150px;
  filter: grayscale(1) brightness(1.5);
  margin-bottom: 1rem;
}

h4 {
  color: #fff;
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.footer-links a, .footer-links span {
  color: #888;
  text-decoration: none;
  font-size: 0.95rem;
  transition: color 0.3s ease;
}

.footer-links a:hover {
  color: #de8787; /* Salmon accent from web.vue */
}

/* Social Icons Row */
.social-row {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 1rem;
}

.social-icon {
  color: #666;
  transition: all 0.3s ease;
}

.social-icon:hover {
  color: #de8787;
  transform: translateY(-3px);
}

.contact-title {
  margin-top: 2rem;
}

.footer-bottom {
  max-width: 1200px;
  margin: 4rem auto 0;
  padding-top: 2rem;
  border-top: 1px solid #2a2a2a;
  text-align: center;
  font-size: 0.85rem;
  color: #555;
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .footer-column {
    align-items: center;
  }
  
  .social-row {
    justify-content: center;
  }
  
  .footer-logo {
    width: 40%;
  }
}
</style>
