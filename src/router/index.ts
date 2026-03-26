import { createRouter,createWebHistory } from "vue-router"
import admin from "@/layouts/admin.vue"
import main from "../view/main.vue"
import GoodList from "../view/goods/list.vue"

const routes = [
    {
        path:"/login",
        component:()=>import("../view/login.vue")
    },
    {
        path: "/",
        component:admin,
        //子路由
        children:[{
            path:'',
            component:main
        },{
            path:'/goods/list',
            component:GoodList
        }],
        
    },
    {
        path:"/about",
        component:()=>import("../view/about.vue")
    },
     {
        path:"/:pathMatch(.*)*",
        name:'NotFounf',
        component:()=>import("../view/404.vue")
    },

]

const router = createRouter({
    history:createWebHistory(),
    routes
})

export default router