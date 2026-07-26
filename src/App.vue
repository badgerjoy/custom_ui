
<script setup lang="ts">

import Navbar from "./components/Navbar.vue"
import Footer from "./components/Footer.vue"
//import SlidingRow from './components/SlidingRow.vue';
</script>

 <template>
<div id="app">
 <Navbar />

 
  
     <router-view v-slot="{ Component,route }">
      <Suspense>
        <div>
          
          <component :is="Component" :key="route.path"/>
        </div>
      </Suspense>
    </router-view>
   <Footer />

</div>
</template>

<style scoped>

#app{
position:relative;
display:flex;
flex-flow:column;

min-width:100%;
height:auto;
padding:0;
margin:0;
overflow-x:hidden;
outline:1px solid #333;
}
 [v-cloak] {
          display: none;
        }


.spacer {
  height: 100vh; /* Creates vertical space to trigger the scroll */
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 2rem;
}
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
