<script setup lang="ts">
import HeaderApp from '@/components/header/HeaderApp.vue';
import GlobalLoader from '@/components/global-loader/GlobalLoader.vue';
</script>

<template>
    <div class="container">
        <HeaderApp />
        <slot/>
        <GlobalLoader />
    </div>
</template>