import { createApp } from 'vue'
import { createPinia } from 'pinia'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn' // 引入中文语言

import App from './App.vue'
import router from './router'

import http from '@/utils/request'

import '@/assets/global.css';

const app = createApp(App)

app.config.globalProperties.axios = http
app.use(ElementPlus, { locale: zhCn })
app.use(createPinia())
app.use(router)

app.mount('#app')
