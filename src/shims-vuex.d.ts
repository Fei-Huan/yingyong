// src/shims-vuex.d.ts
declare module 'vuex' {
  import { Store } from 'vuex/types/index.d.ts'
  
  export * from 'vuex/types/index.d.ts'
  export { Store }
  
  export function useStore(key?: any): Store<any>
}