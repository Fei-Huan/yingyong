<template>
    <div class="f-header">
        <span class="logo">
            <el-icon>
                <ShoppingBag />
            </el-icon>
            商城后台管理
        </span>
        <el-icon class="icon-btn" @click="handlerefresh">
            <refresh />
        </el-icon>
        <div style="margin-left: auto;" class=" flex items-center">
            <el-dropdown class="dropdown" @command="handleCommanf">
                <span class=" flex items-center text-white">
                    <el-avatar :size="25" :src="store.state.user.avatar" />
                    {{ store.state.user.username }}
                    <el-icon class="el-icon--right">
                        <arrow-down />
                    </el-icon>
                </span>
                <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item command="repassword">修改密码</el-dropdown-item>
                        <el-dropdown-item command="loginout">退出登录</el-dropdown-item>
          
                    </el-dropdown-menu>
                </template>
            </el-dropdown>
        </div>
    </div>

    <from-drawer ref="fromdrawerref" title="修改密码" >
        123
        <div style="height: 1000px;"></div>
    </from-drawer>
</template>

<script lang="ts" setup>
import { ArrowDown } from '@element-plus/icons-vue'
import { useStore } from 'vuex';
import { ShoppingBag,Fold,Refresh } from '@element-plus/icons-vue'
import FromDrawer from '@/components/FromDrawer.vue';
import { ref } from 'vue';
const store = useStore()

const handleCommanf = (c:any)=>{
    switch(c){
        case 'loginout':
            break;
        
        case 'repassword':
            fromdrawerref.value.open()
            break;
    }
}

const handlerefresh=()=>location.reload()

const fromdrawerref = ref()

</script>

<style scoped>
@reference "tailwindcss";

.example-showcase .el-dropdown-link {
  cursor: pointer;
  color: var(--el-color-primary);
  display: flex;
  align-items: center;
}

.f-header{
    @apply flex items-center bg-indigo-500 text-white fixed top-0 right-0 left-0;
    height:64px;
}

.logo{
    width: 250px;
    @apply flex justify-center items-center text-xl
}

.icon-btn{
    @apply flex justify-center items-center;
    width:42px;
    height: 64px;
    cursor: pointer;
}

.icon-btn:hover{
    @apply bg-indigo-300
}

.f-header.dropdown{
    height: 64px;
    cursor: pointer;
    @apply flex justify-center items-center mx-5
}
</style>