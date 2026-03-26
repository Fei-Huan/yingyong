import router from '@/router/index'
import { getToken } from './composables/auth'
import store from './store'

//全局前置守卫
router.beforeEach(async (to,from,next)=>{
    const token = getToken()
    //没有登录强制转回登录页
    if(!token && to.path !='/login'){
        return next({path:'/login'})
    }

    //防止重复登录
    if(token && to.path == '/login'){
        return next({path:from.path ? from.path:'/'})
    }

    //如果用户登录自动获取信息存储在vuex中
    // 3. 如果用户登录且有token，但没有用户信息，获取用户信息
    if (token) {
        // 检查 store 中是否已有用户信息
        if (!store.state.user || Object.keys(store.state.user).length === 0) {
            try {
                await store.dispatch('getinfo')
                // 获取信息成功后，放行
                return next()
            } catch (error) {
                // 获取信息失败，清除token并跳转到登录页
                console.error('获取用户信息失败:', error)
                // 这里可以调用清除token的方法
                return next({ path: '/login' })
            }
        }
        // 已有用户信息，直接放行
        return next()
    }
    next()
})