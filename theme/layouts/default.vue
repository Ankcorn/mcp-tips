<template>
  <div class="slidev-layout default w-full h-full flex flex-col justify-start px-20 py-16">
    <slot />
  </div>
</template>

<style scoped>
.default {
  background: #FFFBF5;
  background-image: radial-gradient(circle, #E9D1BB 0.75px, transparent 0.75px);
  background-size: 12px 12px;
}
</style>
