<template>
    <div class="container">
        <!--
        model 表单数据对象  
        rules 表单校验规则
        label-width 标签长度
        label 文字提示
        prop model的键名
        -->
    <el-form
    ref="loginFormRef"
    class="login-form"
    :model="loginFormData"
    :rules="rules"
    hide-required-asterisk
    label-width="auto">
    <h2 class="title">十方治愈</h2>
    <el-form-item label="用户名" prop="username">
      <el-input v-model="loginFormData.username" placeholder = "请输入用户名"/>
    </el-form-item>
    
    <el-form-item label="密码" prop="userpwd">
      <el-input v-model="loginFormData.userpwd" type="password" show-password placeholder="请输入密码"/>
    </el-form-item>
    <el-form-item class="button-grop">
      <el-button class="loginBtn" type="primary" @click="login(loginFormRef)">
        登陆
      </el-button>
      <el-button class="cancelBtn" @click="resetForm(loginFormRef)">取消</el-button>
    </el-form-item>
  </el-form>
    </div>
</template>

<script setup>
import { ElMessage } from 'element-plus';
import { getCurrentInstance, reactive, ref } from 'vue'
import {useRouter} from 'vue-router'
import http from '@/utils/request'

let router = useRouter();
const loginFormRef = ref()
const loginFormData = reactive({
  username: '',
  userpwd: '',

})

const rules = reactive({
  username: [
    { required: true, message: '用户名不能为空', trigger: 'blur' },
    { min: 3, max: 9, message: '用户名长度为3到9', trigger: 'blur' },
  ],
  userpwd: [
    {
      required: true,
      message: '请输入密码',
      trigger: 'change',
    },
    {
      min:6,
      message:"密码最少6位",
      trigger:"blur"
    }
  ]
})

let axios = getCurrentInstance().appContext.config.globalProperties.axios;

const login = async (formEl) => {
  if (!formEl) return
  await formEl.validate(async(valid, fields) => {
    if (valid) {
      let res = await http.get('/login',{
        params:{
          username:loginFormData.username,
          userpwd:loginFormData.userpwd,
          source:1
        }
      }).catch(()=>null)

      if (!res) {
        ElMessage.error('网络异常，请稍后重试')
        return
      }

      if(res.code===200){
        let name = res.data?.name || loginFormData.username
        sessionStorage.setItem('userInfo',JSON.stringify({name}))
        router.replace('/main')
      }
    } else {
      ElMessage.error(res.msg||'用户名或者密码错误')
    }
  })
}
const resetForm = (formEl) => {
  if (!formEl) return
  formEl.resetFields()
}

</script>

<style scoped>

    .container{
        display: flex;
        justify-content: center; /* 水平居中 */
        height: 100vh;
        align-items: center;
        background:url('../assets/images/1.png') no-repeat center ;
        background-size: cover;
        overflow: hidden;
    }

    .login-form{
        background: rgba(255,255,255,0.7);
        padding: 30px 50px;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);

    }
    .el-from h2{
        text-align: center;
        user-select: none;
    }
    .title {
  text-align: center;
  user-select: none; /* 禁止文字被选中（防止双击变蓝） */
  margin-top: 0;
  margin-bottom: 30px;
  color: #333;
}
.loginBtn {
  width: 100px;
}
</style>