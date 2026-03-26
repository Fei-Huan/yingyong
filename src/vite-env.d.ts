/// <reference types="vite/client" />

// 告诉 TypeScript 所有 .vue 文件都是 Vue 组件
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

// 可选：为 @ 别名添加类型声明
declare module '@/*';