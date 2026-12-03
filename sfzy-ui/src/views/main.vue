<template>
    <div class="app-wrapper">
    <el-container>
      <el-aside width="200px">
        <el-menu
        router
        :default-active="$route.path"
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
        <el-menu-item index="/main/articleInfo">文章管理</el-menu-item>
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
          <div class="header-left">
            <el-icon><Fold /></el-icon>
          </div>
          <div class="header-right">
            <!--下拉菜单-->
              <el-dropdown @command = "handleCommand">
                <el-avatar 
                size="small" 
                src="https://ts1.tc.mm.bing.net/th/id/OIP-C.7d_d5EbDOnAdVPReIOCz8QHaHH?w=143&h=128&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=ImgAns&rm=2" 
                class="user-avatar">
              </el-avatar>
              <span>
                个人设置
                <el-icon class="el-icon--right">
                <arrow-down />
                </el-icon>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item>个人信息</el-dropdown-item>
                  <el-dropdown-item>修改资料</el-dropdown-item>
                  <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </el-header>
        <el-main>
          <router-view></router-view>
        </el-main>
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
  CreditCard,
  Fold,
  ArrowDown
} from '@element-plus/icons-vue'


const handleOpen = (key, keyPath) => {
  console.log(key, keyPath)
}
const handleClose = (key, keyPath) => {
  console.log(key, keyPath)
}

let handleCommand = (command) => {
  if (command === 'info') {
    // 跳转个人信息
  } else if (command === 'edit') {
    // 跳转修改资料
  } else if (command === 'logout') {
    logout() // 调用你原本写好的退出方法
  }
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

/* 1. 让最外层容器撑满整个屏幕视口 */
.app-wrapper {
  height: 100vh;
  width: 100%;
}

/* 2. 确保外层的 el-container 撑满父级 */
.app-wrapper > .el-container {
  height: 100%;
}

/* 3. 设置侧边栏背景色，并允许内部滚动（防止菜单过长超出屏幕） */
.el-aside {
  background-color: #1f1f1f; /* 和菜单背景色保持一致 */
  height: 100%;
  overflow-y: auto; /* 如果菜单展开太长，在侧边栏内部滚动，而不是撑开整个页面 */
}

/* 4. 给菜单去掉边框并撑满 */
.el-menu {
  border: none !important;
  height: 100%;
}

/* 5. 稍微美化一下头部（可选） */
.el-header {
  display: flex;
  align-items: center;
  justify-content: flex-end; /* 退出按钮靠右 */
  border-bottom: 1px solid #eee;
}


.el-header {
  display: flex;
  justify-content: space-between; /* 核心：让左边的靠左，右边的靠右 */
  align-items: center; /* 核心：让内部元素垂直居中 */
  border-bottom: 1px solid #eee; /* 加个底边框比较好看（可选） */
}

/* 2. 左侧区域样式 */
.header-left {
  display: flex;
  align-items: center;
  cursor: pointer; /* 鼠标移上去变成小手，因为折叠图标通常是可点击的 */
}

/* 放大一点图标，更好看（可选） */
.header-left .el-icon {
  font-size: 20px;
}

/* 3. 右侧区域样式 */
.header-right {
  display: flex;
  align-items: center;
}

/* 头像下拉菜单的包裹层 */
.user-dropdown-wrapper {
  display: flex;
  align-items: center;
  cursor: pointer;
  outline: none; /* 去除点击时的默认边框 */
}

/* 头像和文字之间的间距 */
.user-avatar {
  margin-right: 8px;
}

/* 字体大小微调，看起来更协调 */
.user-name {
  font-size: 14px;
  color: #333;
}

</style>