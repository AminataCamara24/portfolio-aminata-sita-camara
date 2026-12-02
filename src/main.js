import { createApp } from 'vue'
import App from './App.vue'
import { apparition, inclinaison } from './composables/directives.js'
import './styles/base.css'

createApp(App).directive('apparition', apparition).directive('inclinaison', inclinaison).mount('#app')
