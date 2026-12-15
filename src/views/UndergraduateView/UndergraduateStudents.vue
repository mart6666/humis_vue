<script setup>

import InnerLayout from "@/views/layouts/inner-layout.vue";
import TwoColumnLayout  from "@/views/layouts/TwoColumnLayout.vue";
import UndergradNav from "@/views/UndergraduateView/UndergradNav.vue";


</script>

<template>
  <inner-layout>
    <H1>UNDERGRADUATE STUDENTS</H1>
    <two-column-layout>
      <template #left-top>
        <undergrad-nav/>
      </template>

      <template #right-side>
        <router-view/>
      </template>
    </two-column-layout>
  </inner-layout>
</template>

<style scoped>

h1{
  color: #c80000;
  text-decoration: underline;
  margin-bottom: 10px;
  margin-top: 0;
}

p{
  font-size: 13px;
  padding-left: 3px;
}

h6{
  color: #c80000;
  font-weight: bold;
}

img{
padding: 3px 3px 3px 6px
}

:deep(.bottom) {
  display: none;
}

</style>