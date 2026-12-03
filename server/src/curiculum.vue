<script setup lang="ts">

import Block from './block.vue'
import defaultCv from './data/latest-fr.json'
import Formation from './formation.vue'
import Header from './header.vue'
import Skill from './skill.vue'
import type { ISkill } from './interfaces/ISkill.js'
import type { ICuriculum } from './interfaces/ICuriculum.js'
import Experiences from './experiences.vue'

const props = defineProps<{ cv?: ICuriculum }>()
const _typedCV = (props.cv ?? defaultCv) as ICuriculum
</script>

<template>
  <div class="body">
    <div>
      <Header :cv="_typedCV"/>
      <div class="content">
        <div class='skills'>
          <div style="flex: 1">   
            <Block title="Soft skills"> 
              <template #details>
                <Skill v-for="skill in _typedCV.skills.filter((s:ISkill) => s.type === 'soft')" :data="skill" ></Skill>
              </template>   
            </Block> 
          </div>
          <div style="flex: 1">   
            <Block title="Hard skills">    
              <template #details>
                <Skill v-for="skill in _typedCV.skills.filter((s:ISkill) => s.type === 'hard')" :data="skill" ></Skill>
              </template>    
            </Block>
          </div>
        </div>
        <Block title='Expériences'>
          <template #details>
            <Experiences v-for="expArray in _typedCV.experiences" :data="expArray" ></Experiences>
          </template> 
        </Block>   
        <Block title='Formation'>
          <template #details>
            <div v-for="exp in _typedCV.formations"> 
              <Formation :exp="exp" />
            </div>
          </template> 
        </Block> 
      </div>
    </div>
  </div>
</template>


<style lang="scss" scoped>

.body {
  height: 297mm; 
  background-color: $background-color;
  font-size: 12px;
  color: $text-primary;
  display: flex;
  justify-content: center;
  &> div {
    max-width: 210mm;
  }
}

.content {
  display: flex;
  flex-direction: column;
  padding: 0 $main-padding;
}

.skills {
  display: flex;
  gap: $main-padding;
}

@media screen and (max-width: 768px) {
  .body {
    height: 297mm; 
    background-color: $background-color;
    font-size: 12px;
    color: $text-primary;
    display: flex;
    justify-content: center;
    display: block;
  }
  .skills {
    display: block;
  }
}

@page {
  size: A4;
}

</style>
