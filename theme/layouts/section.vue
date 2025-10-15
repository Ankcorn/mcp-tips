<template>
  <div class="slidev-layout section w-full h-full flex items-center justify-center px-20 py-16">
    <div class="text-center max-w-3xl">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.section {
  background: #FFF8F0;
  background-image: radial-gradient(circle, #E9D1BB 0.75px, transparent 0.75px);
  background-size: 12px 12px;
}

.section :deep(h1) {
  font-size: 2.25rem;
  background: linear-gradient(135deg, #FF500A 0%, #FF6B00 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
}

.section :deep(p) {
  margin-top: 0.75rem;
  font-size: 1.125rem;
  color: #8B4513;
}
</style>
