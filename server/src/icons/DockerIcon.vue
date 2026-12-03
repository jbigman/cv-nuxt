<script setup lang="ts">
defineProps<{
    size?: number
}>()
</script>

<template>
    <svg viewBox="0 0 64 64" :width="size" :height="size" xmlns="http://www.w3.org/2000/svg">
        <title>Docker</title>
        <g fill="#2496ED">
            <rect x="8" y="26" width="8" height="7" rx="1"/>
            <rect x="17" y="26" width="8" height="7" rx="1"/>
            <rect x="26" y="26" width="8" height="7" rx="1"/>
            <rect x="35" y="26" width="8" height="7" rx="1"/>
            <rect x="17" y="18" width="8" height="7" rx="1"/>
            <rect x="26" y="18" width="8" height="7" rx="1"/>
            <rect x="35" y="18" width="8" height="7" rx="1"/>
            <rect x="35" y="10" width="8" height="7" rx="1"/>
            <path d="M3 35h50c2-4 6-5 9-4-1-3-4-4-7-3-1-4-4-6-4-6s-3 3-2 8c-1 1-3 1-5 1H3c0 9 6 20 22 20 15 0 25-7 28-16z"/>
        </g>
    </svg>
</template>
