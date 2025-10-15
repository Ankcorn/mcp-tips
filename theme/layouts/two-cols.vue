<template>
  <div class="slidev-layout two-cols w-full h-full">
    <div class="grid grid-cols-2 gap-8 h-full px-20 py-16">
      <div class="col-left flex flex-col justify-start">
        <slot name="left" />
        <slot name="default" />
      </div>
      <div class="col-right flex flex-col justify-start">
        <slot name="right" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.two-cols {
  background: #FFFBF5;
  background-image: radial-gradient(circle, #E9D1BB 0.75px, transparent 0.75px);
  background-size: 12px 12px;
}
</style>
