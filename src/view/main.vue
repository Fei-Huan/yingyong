<template>
    <div>
        main
        {{ store.state.user }}
    </div>
</template>

<script setup lang="ts">
import { useStore } from 'vuex'

const store = useStore()
</script>