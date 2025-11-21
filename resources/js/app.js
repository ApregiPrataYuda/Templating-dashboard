import './bootstrap';
import '../css/app.scss'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
// 1. Import Alpine
import Alpine from 'alpinejs'

// 2. Import plugin Alpine (persist, collapse, dll) sebelum start
import '../vendor/temp/src/assets/libs/@alpinejs/persist/cdn.min.js'
import '../vendor/temp/src/assets/libs/@alpinejs/collapse/cdn.min.js'

// 3. Assign ke window
window.Alpine = Alpine

// 4. Start Alpine
Alpine.start()
// import '../vendor/temp/src/assets/js/admin.bundle.js';
// import '../vendor/temp/'
// import '../vendor/temp/src/assets/libs/@alpinejs/persist/cdn.min.js';
// import '../vendor/temp/src/assets/libs/@alpinejs/collapse/cdn.min.js';
import '../vendor/temp/src/assets/libs/feather-icons/feather.min.js';
// import '../vendor/temp/src/assets/libs/apexcharts/apexcharts.min';
// import '../vendor/temp/src/assets/js/pages/ecommerce-dashboard.js';
import '../vendor/temp/src/assets/js/main.js';

const app = createApp(App)

// const pinia = createPinia()   // ⬅️ inisialisasi pinia
// app.use(pinia)                // ⬅️ daftarkan ke Vue

app.use(router)
app.mount('#app')
