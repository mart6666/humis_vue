<script setup>

</script>

<template>

  <section class="two-column-layout">
    <section class="left-side">
      <div class="top">

        <slot name="left-top">
          top of left side
        </slot>
      </div>

      <div class="bottom">

        <slot name="left-bottom">
          bottom of left side
        </slot>

      </div>
    </section>

    <section class="right-side">
      <slot name="right-side">
        right side
      </slot>
    </section>

  </section>

</template>

<style scoped>
section.two-column-layout {
  display: flex;
  gap: 10px;
  min-height: 500px;

  section {


    &.left-side {
      width: 35%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border-right: 1px dashed black;
    }

    &.right-side {
      width: 65%
    }
  }
}

</style>