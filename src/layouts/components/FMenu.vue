<template>
    <div class="f-menu">
        <el-menu :default-active="defaultActive" class="border-0" @select="handleSelect">
            <template v-for="(item, index) in asideMenu" :key="index">
                <el-sub-menu v-if="item.child && item.child.length > 0" :index="item.name">
                    <template #title>
                        <el-icon>
                            <component :is="item.icon"></component>
                        </el-icon>
                        <span>{{ item.name }}</span>
                    </template>
                    <el-menu-item v-for="(item2, index2) in item.child" :key="index2" :index="item2.frontpath">
                        <el-icon>
                            <component :is="item2.icon"></component>
                        </el-icon>
                        <span>{{ item2.name }}</span>
                    </el-menu-item>
                </el-sub-menu>

                <el-menu-item v-else :index="item.frontpath">
                    <el-icon>
                        <component :is="item.icon"></component>
                    </el-icon>
                    <span>{{ item.name }}</span>
                </el-menu-item>
            </template>
        </el-menu>
    </div>
</template>

<script setup lang="ts">
import { useRouter,useRoute } from 'vue-router';
import { ref } from 'vue';
const router = useRouter()
const route = useRoute()

const defaultActive = ref(route.path)

const asideMenu = [{
    'name': '后台面板',
    'icon': 'help',
    'child': [{
        'name': '主控台',
        'icon': 'home-filled',
        'frontpath': '/'
    }]
}, {
    'name': '商城管理',
    'icon': 'shopping-bag',
    'child': [{
        'name': '商品管理',
        'icon': 'shopping-cart-full',
        'frontpath': '/goods/list'
    }]
}
]

const handleSelect = (e:any)=>{
    router.push(e)
}
</script>

<style scoped>
@reference "tailwindcss";

.f-menu {
    width: 250px;
    top: 64px;
    bottom: 0;
    left: 0;
    overflow: auto;
    @apply shadow-md fixed
}
</style>