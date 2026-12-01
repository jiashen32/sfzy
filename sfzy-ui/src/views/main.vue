<template>
    <div>
    <el-container>
      <el-aside width="200px">
        <el-menu
        active-text-color="#ffd04b"
        background-color="#1f1f1f"
        class="el-menu-vertical-demo"
        default-active="2"
        text-color="#fff"
        unique-opened 
        @open="handleOpen"
        @close="handleClose">
        <el-menu-item index="0">
        <el-icon><HomeFilled /></el-icon>
        <span>网站主页</span>
        </el-menu-item>
        <el-sub-menu index="1">
        <template #title>
        <el-icon><Tools /></el-icon>
        <span>系统管理</span>
        </template>
        <el-menu-item index="1-1">用户管理</el-menu-item>
        <el-menu-item index="1-2">角色管理</el-menu-item>
        <el-menu-item index="1-3">菜单管理</el-menu-item>
        <el-menu-item index="1-4">公司管理</el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="2">
        <template #title>
        <el-icon><Notebook /></el-icon>
        <span>课程管理</span>
        </template>
        <el-menu-item index="1-1">课程分类管理</el-menu-item>
        <el-menu-item index="1-2">课程信息管理</el-menu-item>
        <el-menu-item index="1-3">课程视频管理</el-menu-item>
        <el-menu-item index="1-4">课程评价管理</el-menu-item>
        <el-menu-item index="1-4">课程订单管理</el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="3">
        <template #title>
        <el-icon><Avatar /></el-icon>
        <span>咨询师管理</span>
        </template>
        <el-menu-item index="1-1">咨询师信息管理</el-menu-item>
        <el-menu-item index="1-2">咨询师等级管理</el-menu-item>
        <el-menu-item index="1-3">擅长领域管理</el-menu-item>
        <el-menu-item index="1-4">收费分类管理</el-menu-item>
        <el-menu-item index="1-4">收费标准管理</el-menu-item>
        <el-menu-item index="1-4">留言管理</el-menu-item>
        <el-menu-item index="1-4">评价管理</el-menu-item>
        <el-menu-item index="1-4">订单管理</el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="4">
        <template #title>
        <el-icon><Document /></el-icon>
        <span>内容管理</span>
        </template>
        <el-menu-item index="1-1">文章分类管理</el-menu-item>
        <el-menu-item index="1-2">文章管理</el-menu-item>
        <el-menu-item index="1-3">FM分类管理</el-menu-item>
        <el-menu-item index="1-4">FM管理</el-menu-item>
        <el-menu-item index="1-4">公益中心管理</el-menu-item>
        <el-menu-item index="1-4">心理知识管理</el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="5">
        <template #title>
        <el-icon><TrendCharts /></el-icon>
        <span>心理测评管理</span>
        </template>
        <el-menu-item index="1-1">心理测评管理</el-menu-item>
        <el-menu-item index="1-2">测评分类管理</el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="6">
        <template #title>
        <el-icon><Comment /></el-icon>
        <span>心理答疑管理</span>
        </template>
        <el-menu-item index="1-1">问题管理</el-menu-item>
        <el-menu-item index="1-2">回复管理</el-menu-item>
        </el-sub-menu>
        <el-menu-item index="7">
        <el-icon><Timer /></el-icon>
        <span>咨询预约管理</span>
        </el-menu-item>
        <el-menu-item index="8">
        <el-icon><DocumentRemove /></el-icon>
        <span>资讯公告管理</span>
        </el-menu-item>
        <el-menu-item index="9">
        <el-icon><CreditCard /></el-icon>
        <span>积分管理</span>
        </el-menu-item>
        </el-menu>
      </el-aside>
      <el-container>
        <el-header>
            <el-button @click="logout">退出登陆</el-button>
        </el-header>
        <el-main>Main</el-main>
      </el-container>
    </el-container>
    </div>
</template>

<script setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import {
useRouter
} from 'vue-router';


import { 
  HomeFilled, 
  Tools, 
  Notebook, 
  Avatar, 
  Document, 
  TrendCharts, 
  Comment, 
  Timer, 
  DocumentRemove, 
  CreditCard 
} from '@element-plus/icons-vue'


const handleOpen = (key, keyPath) => {
  console.log(key, keyPath)
}
const handleClose = (key, keyPath) => {
  console.log(key, keyPath)
}

let router = useRouter();
let logout = () => {
    ElMessageBox.confirm(
    '确定注销并退出系统吗？',
    '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    }
    ).then(() => {
    sessionStorage.removeItem('userInfo');
    router.replace('/login')
    }).catch(() => {
    })
    }
</script>

<style scoped>


.el-menu {
border: none !important;
height: 100%;
}
</style>