<script setup>
import { getCurrentInstance } from 'vue';
// 引入自定义的Axios对象
const axios = getCurrentInstance().appContext.config.globalProperties.axios
// 发送请求测试
axios.get(
'counselor/page?pageNum=1&pageSize=10',
).then(resp => {
console.log(resp);
})

</script>

<template>



<router-view></router-view>

</template>

<style scoped>


</style>
