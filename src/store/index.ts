// @ts-ignore
import { getinfo,login } from '@/api/manager'
import { createStore } from 'vuex'
const store = createStore({
  state () {
    return {
      //用户信息
      user:{},

      menus:[],
      rulename:[],

    }
  },
  mutations: {
    //记录用户信息
    SET_USERINFO(state:any,user:any){
      state.user = user
    },
  },
  actions:{
    getinfo({commit}){
      return new Promise((resolve,reject)=>{
        getinfo().then(res=>{
          commit('SET_USERINFO',res)
          resolve(res)
        }).catch(err=>reject(err))
      })
    }
  }
})

export default store