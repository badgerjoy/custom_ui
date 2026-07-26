import { createPinia } from 'pinia'
import { createSSRApp } from 'vue'
import App from './App.vue'
import {router} from './router'
import style from './style.css'
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
//import 'aos/dist/aos.css'; // Import AOS styles
import { faFacebook } from "@fortawesome/free-brands-svg-icons";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
//import AOS from 'aos';
library.add(faPhone);
library.add(faFacebook);
library.add(faLinkedin);
library.add(faXTwitter);
library.add(faWhatsapp);






//library.add(faWhatsapp);

//app.component('font-awesome-icon', FontAwesomeIcon)
// SSR requires a fresh app instance per request, therefore we export a function
// that creates a fresh app instance. If using Vuex, we'd also be creating a
// fresh store here.
export function createApp() {

    
    const app = createSSRApp(App)
    const pinia = createPinia()
        app.component('font-awesome-icon', FontAwesomeIcon)

   /*AOS.init({
  // Optional configuration options
  duration: 800, // animation duration
  once: true, // whether animation should happen only once
});*/

    app.use(pinia)
    app.use(router)
    return { app, router }
}
