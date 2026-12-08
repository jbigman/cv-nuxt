<script setup lang="ts">
import Experience from './experience.vue';
import type { IExperience } from './interfaces/IExperience'
defineProps<{
  data: IExperience[]
}>()

</script>

<template>
  <div v-if="data && data.length > 0" class="experiences" :class="{ 'page-break': data[0]?.pageBreakBefore }">
    <div v-for="(elem, i) in data" class="entry" :class="{ sub: i > 0 && data[0]?.group }">
      <Experience :exp="elem" />
    </div>
  </div>
</template>

<style lang="scss" scoped>


.experiences {
  display: flex;
  flex-direction: column;

  background-color: $background-color-light;
  padding: calc($main-padding / 2) $main-padding;
}

// Saut de page forcé avant ce bloc à l'impression
.page-break {
  break-before: page;
  page-break-before: always;
}

// Un poste ne se coupe pas entre deux pages à l'impression
.entry {
  break-inside: avoid;
  page-break-inside: avoid;
}

// Plusieurs postes dans un même bloc : séparés par un filet
.entry + .entry {
  margin-top: calc($main-padding / 2);
  padding-top: calc($main-padding / 2);
  border-top: 1px solid #dcdcdc;
}

// Missions rattachées à un en-tête de groupe : décalées vers la droite
.entry.sub {
  margin-left: $main-padding;
}

@media screen and (max-width: 768px) {
  .experiences {
    &>div:last-child {
      padding-left: 0.7em;
    }
  }
}
</style>