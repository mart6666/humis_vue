<script setup>

import FacultyListing from "@/views/Faculty-and-staff/FacultyListing.vue";
</script>

<template>
  <section class="faculty-nav">
    <h4>Faculty &amp; Staff </h4>

    <div class="links">
      <a href="#"> New Faculty</a>

      <router-link :to="{name: 'new-listing'} ">New Listing</router-link>
      <router-link :to="{name: 'faculty-listing'} ">Faculty Listing</router-link>
      <router-link :to="{name: 'staff-listing'} ">Staff Listing</router-link>

    </div>
  </section>
</template>

<style scoped>
section.faculty-nav {
  div.links {
    display: flex;
    flex-direction: column;
    font-size: 0.7rem;
    gap: 4px;

    a {
      color: var(--black);
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }

      &.router-link-exact-active {
        font-weight: bold;
      }

    }
  }
}

</style>