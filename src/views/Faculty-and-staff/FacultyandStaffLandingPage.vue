<script setup>

import InnerLayout from "@/views/layouts/inner-layout.vue";
import TwoColumnLayout from "@/views/layouts/TwoColumnLayout.vue";
import FacultyHeads from "@/views/Faculty-and-staff/FacultyHeads.vue";
import FacultyNav from "@/views/Faculty-and-staff/FacultyNav.vue";
</script>

<template>

  <inner-layout>

    <p>Faculty page</p>

    <two-column-layout>
      <template #left-top>
        <faculty-nav/>
      </template>

      <template #left-bottom>
        <faculty-heads/>
      </template>

      <template #right-side>
        This could be all the content for Mr. Basso
        <router-view/>
      </template>
    </two-column-layout>

  </inner-layout>

</template>

<style scoped>

</style>