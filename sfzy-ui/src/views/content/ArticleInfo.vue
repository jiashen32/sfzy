<template>
    <!--面包屑导航-->
  <el-breadcrumb separator="/">
    <el-breadcrumb-item :to="{ path: '/main/index' }">首页</el-breadcrumb-item>
    <el-breadcrumb-item :to="{ path: '/main/articleInfo' }">内容管理</el-breadcrumb-item>
    <el-breadcrumb-item>文章管理页面</el-breadcrumb-item>
  </el-breadcrumb>

  <!--搜索表单-->
    <el-form :inline="true" :model="searchData" class="demo-form-inline">
    <el-form-item label="文章名">
    <el-input v-model="searchData.title" placeholder="请输入文章名"
    clearable @clear="searchHandler" />
    </el-form-item>
    <el-form-item label="文章分类">
    <el-select v-model="searchData.classifyId" placeholder="请选择文章分类"
    clearable @clear="searchHandler">
    <el-option v-for="articleType in articleTypes"
    :key="articleType.id" :label="articleType.classifyName" :value="articleType.id" />
    </el-select>
    </el-form-item>
    <el-form-item label="咨询师">
    <el-select v-model="searchData.consultantId" placeholder="请选择咨询师"
    clearable @clear="searchHandler">
    <el-option label="张靖" value="1" />
    <el-option label="徐锋" value="2" />
    <el-option label="胡佳硕" value="3" />
    <el-option label="李宁" value="4" />
    </el-select>
    </el-form-item>
    <el-form-item>
    <el-button type="primary" :icon="Search" @click="searchHandler">搜索</el-button>
    <el-button :icon="Plus" @click="add">新增</el-button>
    <el-button type="danger" :icon="Delete" @click="removeBatch">批量删除
    </el-button>
    </el-form-item>
    </el-form>

      <!--表格-->
    <el-table ref="tableRef" row-key="id" :data="tableData" style="width: 100%" @selection-change="handleSelectionChange">
    <el-table-column fixed prop="id" label="ID" width="50" />
    <el-table-column prop="name" label="文章名" width="120" />
    <el-table-column prop="introduction" label="文章简介" width="120" />
    <el-table-column prop="listView" label="缩略图" width="120" >
    <template #default="scope">
        <el-avatar shape="square" :size="50" :src="scope.row.listView"/>
      </template>
      </el-table-column>
    <el-table-column prop="type" label="所属分类" :formatter="classifyFormatter" />
    <el-table-column prop="consultId" label="所属咨询师" :formatter="consultantFormatter" />
    <el-table-column prop="readNum" label="阅读量" />
    <el-table-column prop="status" label="状态">
        <template #default="scope">
        <el-tag type="success" v-if="scope.row.status == 1">已审核
        </el-tag>
        <el-tag type="warning" v-else-if="scope.row.status == 0">
            审核中
        </el-tag>
        <el-tag type="danger" v-else>未通过审核</el-tag>
        </template>
        </el-table-column>
        <el-table-column fixed="right" label="操作" min-width="120">
      <template #default="scope">
        <el-button type="primary" style="margin-left: 16px" @click="drawer = true">
            审核
        </el-button>
        <el-button link type="primary" size="small" @click="edit(scope.row)">
          编辑
        </el-button>
        
        <el-button link type="primary" size="small" @click="remove(scope.row)">删除</el-button>
      </template>
    </el-table-column>
  </el-table>

  <!-- 分页 -->
    <el-pagination v-model:current-page="searchData.pageNum" v-model:page-size="searchData.pageSize"
    :page-sizes="[5, 10, 15, 20]" :size="size" layout="total, sizes, prev,
    pager, next, jumper" :total="total"
    @size-change="handleSizeChange" @current-change="handleCurrentChange" />


  <!-- 对话框 -->
        <el-dialog v-model="dialogFormVisible" :title="title" width="900">
        <el-form :model="addOrUpdate" label-width="80">
        <el-form-item label="文章名">
        <el-input v-model="addOrUpdate.name" autocomplete="off"
        placeholder="请输入文章名" />
        </el-form-item>
        <el-form-item label="文章简介">
        <el-input v-model="addOrUpdate.introduction" resize="none"
        type="textarea" placeholder="请输入文章简介" />
        </el-form-item>
        <el-form-item label="文章内容">
        <el-input v-model="addOrUpdate.detail" resize="none"
        type="textarea" placeholder="请输入文章内容" />
        </el-form-item>
        <el-form-item label="缩略图">
        <el-input v-model="addOrUpdate.listView"
        placeholder="请输入图片链接，如 https://example.com/cover.jpg" clearable />
        <img v-if="addOrUpdate.listView" :src="addOrUpdate.listView" class="avatar" />
        </el-form-item>
        <el-form-item label="所属分类">
        <el-select v-model="addOrUpdate.type" placeholder="请选择所属分类">
        <el-option v-for="articleType in articleTypes"
        :label="articleType.classifyName" :value="articleType.id" />
        </el-select>
        </el-form-item>
        <el-form-item label="所属咨询师">
        <el-select v-model="addOrUpdate.consultId" placeholder="请选择所属咨询师">
        <el-option v-for="(name, id) in consultantMap" :key="id"
        :label="name" :value="Number(id)" />
        </el-select>
        </el-form-item>
        </el-form>
        <template #footer>
        <div class="dialog-footer">
        <el-button @click="cancle">取消</el-button>
        <el-button type="primary" @click="confirm">
        确认
        </el-button>
        </div>
        </template>
        </el-dialog>


        <el-drawer
        v-model="drawer"
        :with-header="true"
        title="审核"
        direction="rtl"
        :before-close="handleClose"
        size = '40%'>
        <span>Hi, there!</span>
        <template #footer>
        <el-button @click="drawer = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">提交审核</el-button>
        </template>
        </el-drawer>   

</template>

<script setup>
    import {
    onMounted,
    reactive,
    ref
    } from 'vue'
    import {
    Search,
    Plus,
    Delete
    } from '@element-plus/icons-vue'
    import {
    getCurrentInstance
    } from 'vue'
import { ElMessage, ElMessageBox, ElSteps } from 'element-plus'

    const axios = getCurrentInstance().appContext.config.globalProperties.axios

    // ---------------------- 查询 ----------------------
    let tableData = ref([]) // 当前页数据
    let total = ref(0) // 总数量
    const size = ref('default') // 默认尺寸
    // 查询条件的封装
    const searchData = reactive({
    title: '',
    classifyId: '',
    consultantId: '',
    pageNum: 1, // 当前页
    pageSize: 5 // 每页显示条目数
    })
    // 查询数据的方法封装（组件挂载的时候，要查询数据；点击搜索按钮/页码/每页显示条目数
    const search = () => {
    // 后端按实体字段名接收查询条件：title -> name，classifyId -> type，consultantId -> consultId
    axios.get('article/page', {
    params: {
    name: searchData.title,
    type: searchData.classifyId,
    consultId: searchData.consultantId,
    pageNum: searchData.pageNum,
    pageSize: searchData.pageSize
    }
    }).then((resp) => {
    tableData.value = resp.data.list
    total.value = resp.data.total
    }).catch(() => {
    ElMessage.error('查询失败，请检查网络或后端服务')
    })
    }
    // 点击搜索按钮或清空筛选条件时：回到第 1 页再查询，避免停在没有数据的页码上
    const searchHandler = () => {
    searchData.pageNum = 1
    search()
    }
    // 组件挂载，查询第一页的5条数据，并查询所有文章分类
    onMounted(() => {
    search()
    searchArticleTypes()
    })
    // 每页显示条目数发生改变，查询数据
    const handleSizeChange = (val) => {
    searchData.pageSize = val;
    search()
    }
    // 页码发生改变，查询数据
    const handleCurrentChange = (val) => {
    searchData.pageNum = val;
    search()
    }
    // ---------------------- 新增 ----------------------
    let add = () => {
    dialogFormVisible.value = true;
    title.value = '新增文章';
        addOrUpdate.value = {
        id: '',
        name: '',
        introduction: '',
        consultId: 1,
        listView: '',
        detail: '',
        type: ''
    };

    }
    // ---------------------- 修改 ----------------------
    // ---------------------- 删除 ----------------------
    const tableRef = ref()
    const multipleSelection = ref([]) // 存储要批量删除的id

    const handleSelectionChange = (val) => {
    multipleSelection.value = val
    }
    // 删除后如果当前页空了，退回上一页，避免停在空页上
    const fixPageAfterRemove = (removedCount) => {
    const lastPage = Math.ceil((total.value - removedCount) / searchData.pageSize) || 1
    if (searchData.pageNum > lastPage) {
    searchData.pageNum = lastPage
    }
    }
    // 删除单条文章
    const remove = (row) => {
    ElMessageBox.confirm(
    `确定删除文章「${row.name}」吗？`,
    '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    }
    ).then(() => {
    axios.delete(`article/${row.id}`).then((resp) => {
    // 响应拦截器已返回 response.data，resp 即 {code, message, data}
    if (resp.code === 200 || resp.code === 1) {
    ElMessage.success('删除成功')
    fixPageAfterRemove(1)
    search()
    } else {
    ElMessage.error(resp.message || '删除失败')
    }
    }).catch((err) => {
    console.error('删除失败：', err)
    ElMessage.error('删除失败，请检查网络或后端服务')
    })
    }).catch(() => {
    // 用户取消删除，不做任何操作
    })
    }
    // 批量删除
    let removeBatch = () => {
    if (!multipleSelection.value || multipleSelection.value.length === 0) {
    ElMessage.warning('请先勾选要删除的文章')
    return
    }
    const count = multipleSelection.value.length
    ElMessageBox.confirm(
    `确定删除选中的 ${count} 篇文章吗？`,
    '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    }
    ).then(() => {
    // 后端批量删除接口：DELETE article?ids=1,2,3
    const ids = multipleSelection.value.map(item => item.id)
    axios.delete('article', {
    params: { ids: ids.join(',') }
    }).then((resp) => {
    if (resp.code === 200 || resp.code === 1) {
    ElMessage.success('删除成功')
    fixPageAfterRemove(ids.length)
    search()
    } else {
    ElMessage.error(resp.message || '删除失败')
    }
    }).catch((err) => {
    console.error('批量删除失败：', err)
    ElMessage.error('删除失败，请检查网络或后端服务')
    })
    }).catch(() => {
    // 用户取消删除，不做任何操作
    })
    }

    // 查询所有文章分类
    let articleTypes = ref([])
    let searchArticleTypes = () => {
    axios.get('articleClassify')
    .then(resp => {
    articleTypes.value = resp.data
    })
    }
    // 咨询师字典（后端 consultant 列表接口返回 500，暂按已知映射显示）
    const consultantMap = { 1: '张靖', 2: '徐锋', 3: '胡佳硕', 4: '李宁' }
    // 表格格式化：分类按 id 动态查 articleTypes，咨询师按已知映射
    const classifyFormatter = (row) => {
    const item = articleTypes.value.find(t => t.id === row.type)
    return item ? item.classifyName : `未知分类(${row.type})`
    }
    const consultantFormatter = (row) => consultantMap[row.consultId] ?? `未知咨询师(${row.consultId})`
    // ---------------------- 新增和修改 ----------------------
    const dialogFormVisible = ref(false) // 控制对话框显示或隐藏
    let title = ref('新增文章') // 对话框动态标题
    let addOrUpdate = ref({ // 新增或修改的数据集（字段名与后端实体一致）
    id: '',
    name: '',
    introduction: '',
    consultId: 1, // 当前登录的咨询师的ID
    listView: '',
    detail: '',
    type: ''
    })

    let cancle = () => {
    dialogFormVisible.value = false;
    }

    const edit = (row) => {
    title.value = '编辑文章'
    dialogFormVisible.value = true
    addOrUpdate.value = row
    }

let confirm = () => {
    let submitData = { ...addOrUpdate.value };
    
    if (!submitData.id) {
        submitData.readNum = 0;
        submitData.status = 0;
        submitData.del = 0;
    }

    if (submitData.id) {
        axios.put('article', submitData).then(resp => {
            // 响应拦截器已返回 response.data，resp 即 {code, message, data}
            if (resp.code === 200 || resp.code === 1) {
                ElMessage.success('修改成功');
                dialogFormVisible.value = false;
                search();
            } else {
                ElMessage.error(resp.message || '修改失败');
            }
        }).catch(err => {
            console.error("详细报错信息：", err);
            // 加上 ?. 防止 err.response 为空导致报错
            if (err.response) {
                ElMessage.error(`请求失败：${err.response.status}`);
            } else {
                ElMessage.error('网络异常，请检查后端服务');
            }
        });
    } else {
        axios.post('article', submitData).then(resp => {
            // 响应拦截器已返回 response.data，resp 即 {code, message, data}
            if (resp.code === 200 || resp.code === 1) {
                ElMessage.success('新增成功');
                dialogFormVisible.value = false;
                searchData.pageNum = 1;
                search();
            } else {
                ElMessage.error(resp.message || '新增失败');
            }
        }).catch(err => {
            console.error("详细报错信息：", err);
            if (err.response) {
                ElMessage.error(`请求失败：${err.response.status}`);
            } else {
                ElMessage.error('网络异常，请检查后端服务');
            }
        });
    }
}



const drawer = ref(false)
const handleClose = (done) => {
  done() // 不调 done 就不会关闭
}

const handleSubmit = () => {
  // 提交逻辑…
  drawer.value = false
}

</script>

<style scoped>


    .el-breadcrumb {
    border-bottom: 1px solid #eee;
    padding: 8px 0 15px 0;
    }
    .demo-form-inline {
    padding: 15px 0;
    }
    .demo-form-inline .el-input {
    --el-input-width: 220px;
    }
    .demo-form-inline .el-select {
    --el-select-width: 220px;
    }
    .el-pagination {
    padding-top: 15px;
    float: right;
    }
    .avatar {
    width: 120px;
    height: 120px;
    display: block;
    object-fit: cover;
    margin-top: 8px;
    border: 1px solid var(--el-border-color);
    border-radius: 6px;
    }

</style>