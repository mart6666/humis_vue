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

        <img src="../../assets/undergrad students.png" width="95%" alt="undergraduate students">

        <p>
          History lies at the center of a liberal arts education. History
          courses convey our collective knowledge of the human past
          and emphasize written and oral skills, analysis and critical
          thinking, and the ability to assess conflicting interpretations.
          These skills prepare students for the responsibilities of
          citizenship and cultivate an awareness of the complexities
          of life. History provides valuable preparation for careers
          in university and college teaching and research, primary
          and secondary education, law, government, public service,
          journalism, libraries and museums, international business,
          and medicine.
        </p>
        <h6>>>MORE REASONS TO STUDY HISTORY</h6>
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
</style>