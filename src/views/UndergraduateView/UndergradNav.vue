<script setup>

</script>

<template>
  <section class="undergrad-nav">

    <div class="links">
      <router-link :to="{name: 'advising'} ">Advising</router-link>
      <router-link :to="{name: 'requirements'} ">Requirements</router-link>

    </div>
  </section>
</template>

<style scoped>
section.undergrad-nav {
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