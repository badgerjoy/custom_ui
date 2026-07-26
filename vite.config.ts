import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import babel from '@vitejs/plugin-vue'



// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
  
  vue(),
  //babel()
  
  ],
server: {
    proxy: {
      // Proxy API requests to the backend server
      '/api': {
        target: 'http://localhost:3000',// The address of your Express server
        changeOrigin: true,
        // rewrite: (path) => path.replace(/^\/api/, ''), // If you want to remove the /api prefix from the backend call
      },
    },
  },


});
