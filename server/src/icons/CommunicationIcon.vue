<script setup lang="ts">
defineProps<{
    size?: number
}>()
</script>

<template>
    <svg fill="#fff" viewBox="0 0 64 64" :width="size" :height="size" xmlns="http://www.w3.org/2000/svg">
        <title>Communication</title>
        <path d="M4 8h40a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H22l-10 9v-9H4a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z"/>
        <path d="M52 20h8a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4h-4v8l-9-8H30a4 4 0 0 1-4-4v-2h18a8 8 0 0 0 8-8z"/>
        <polygon fill="#f38229" points="19,15 19,31 32,23"/>
    </svg>
</template>
