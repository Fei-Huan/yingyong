<template>
  <el-drawer v-model="showDrawer"  
  :close-on-click-modal="false"
  :title="title"
  :size="size"
  :destory-on-close="destoryOnClose">
    <div class="formDrawer">
        <div class="body">
            <slot></slot>
        </div>
        <div class="actions">
            <el-button type="primary" @click="submit">{{confirmText}}</el-button>
            <el-button type="default" @click="close">取消</el-button>
        </div>
    </div>
  </el-drawer>
</template>

<script setup lang="ts">
    import { ref } from 'vue';
    const showDrawer = ref(false)

    const props = defineProps({
        title:String,
        size:{
            type:String,
            default:'45%'
        },
        destoryOnClose:{
            type:Boolean,
            default:false
        },
        confirmText:{
            type:String,
            default:'提交'
        }
    })

    const open = ()=>showDrawer.value = true
    const close = ()=>showDrawer.value = false

    const emit = defineEmits(['submit'])
    const submit =()=> emit('submit')

    defineExpose({
        open,
        close
    })
</script>

<style>
.formDrawer{
    width: 100%;
    height: 100%;
    position: relative;
    display: flex;
    flex-direction: column;
}

.formDrawer .body{
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 50px;
    overflow-y: auto;
}

.formDrawer .actions{
    height: 50px;
    margin-top: auto;
    display: flex;
    align-items: center;
}
</style>