<template>
    <div class="form">
        <el-form ref="formRef" :rules="rules" :model="form" label-width="auto" style="max-width: 600px"
            class="login-form">
            <h2 class="deng">用户登录</h2>
            <el-form-item label="账号" prop="username">
                <el-input v-model="form.username" placeholder="请输入账号" style="width: 300px">
                    <template #prefix>
                        <el-icon>
                            <User />
                        </el-icon>
                    </template>
                </el-input>
            </el-form-item>
            <el-form-item label="密码" prop="password">
                <el-input v-model="form.password" type="password" placeholder="请输入密码" style="width: 300px"
                    show-password>
                    <template #prefix>
                        <el-icon>
                            <Lock />
                        </el-icon>
                    </template>
                </el-input>
            </el-form-item>
            <el-form-item class="login-bottom">
                <el-button type="primary" @click="onSubmit" :loading="loading">登录</el-button>
            </el-form-item>
        </el-form>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { User, Lock } from '@element-plus/icons-vue'
import { ElNotification } from 'element-plus'
import { login } from '@/api/manager'
import { useRouter } from 'vue-router'
import { setToken } from '../composables/auth'
import { useStore } from 'vuex'

const store = useStore()
const router = useRouter()

const form = reactive({
    username: '',
    password: ''
})

const rules = {
    username: [
        {
            required: true,
            message: '用户名不能为空',
            trigger: 'blur'
        },
    ],
    password: [
        {
            required: true,
            message: '密码不能为空',
            trigger: 'blur'
        },
    ],
}

const formRef = ref()
const loading = ref(false)

const onSubmit = () => {
    formRef.value.validate((valid: boolean) => {
        if (!valid) {
            return false
        }
        loading.value = true
        login(form.username, form.password)
            .then((res: any) => {
                console.log(res)
                ElNotification({
                    message:"登录成功",
                    type: 'success',
                    duration: 3000
                })

                //存储token
                setToken(res.token)



                router.push('/')
            })
            .catch((err: any) => {
                
            }).finally(()=>{
                loading.value = false
            })
    })
}

</script>

<style scoped>
.form {
    width: 100vw;
    height: 90vh;
    background-image: url('../img/login-background.jpg');
    background-size: 100%;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
}

.deng {
    margin-bottom: 20px;
    text-align: center;
}

.login-bottom {
    margin-left: 50%;
    transform: translateX(-50%);
}

.login-form {
    width: 350px;
    height: 250px;
    background-color: white;
    border-radius: 20px;
    opacity: 0.8;
    padding: 10px;
}
</style>