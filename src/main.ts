import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/main.css'; // Use the correct relative path


const app = createApp(App)

app.use(router)

app.mount('#app')
