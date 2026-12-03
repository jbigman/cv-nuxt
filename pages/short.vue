<script setup lang="ts">
import Curiculum from '../server/src/curiculum.vue'
import type { ICuriculum } from '../server/src/interfaces/ICuriculum.js'
import shortData from '../server/src/data/latest-fr-short.json'

const shortCv = shortData as ICuriculum
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <Curiculum :cv="shortCv" />
  </div>
</template>
