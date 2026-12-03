<script setup lang="ts">
defineProps<{
    size?: number
}>()
</script>

<template>
    <svg fill="#fff" viewBox="0 0 64 64" :width="size" :height="size" xmlns="http://www.w3.org/2000/svg">
        <title>Équipe</title>
        <circle cx="32" cy="18" r="9"/>
        <path d="M16 54v-8c0-8 7-14 16-14s16 6 16 14v8z"/>
        <circle cx="12" cy="24" r="6"/>
        <path d="M0 50v-5c0-6 5-10 12-10 2 0 4 .4 5.5 1.2C14 39 12 43 12 47v3z"/>
        <circle cx="52" cy="24" r="6"/>
        <path d="M64 50v-5c0-6-5-10-12-10-2 0-4 .4-5.5 1.2C50 39 52 43 52 47v3z"/>
    </svg>
</template>
