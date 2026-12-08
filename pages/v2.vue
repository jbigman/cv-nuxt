<script setup lang="ts">
import Curiculum from '../server/src/curiculum.vue';
import cvV2 from '../server/src/data/latest-fr-v2.json'
import type { ICuriculum } from '../server/src/interfaces/ICuriculum'
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <Curiculum :cv="(cvV2 as ICuriculum)" />
  </div>
</template>
