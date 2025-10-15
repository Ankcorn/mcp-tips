<template>
  <div class="slidev-layout cover w-full h-full p-8">
    <div class="hero-container-wrapper">
      <div class="hero-container">
        <div class="logo-top-left">
          <svg xmlns="http://www.w3.org/2000/svg" width="120" height="60" viewBox="0 0 66 30" fill="none" class="cf-logo">
            <path fill="currentColor" d="M52.688 13.028c-.22 0-.437.008-.654.015a.3.3 0 0 0-.102.024.37.37 0 0 0-.236.255l-.93 3.249c-.401 1.397-.252 2.687.422 3.634.618.876 1.646 1.39 2.894 1.45l5.045.306a.45.45 0 0 1 .435.41.5.5 0 0 1-.025.223.64.64 0 0 1-.547.426l-5.242.306c-2.848.132-5.912 2.456-6.987 5.29l-.378 1a.28.28 0 0 0 .248.382h18.054a.48.48 0 0 0 .464-.35c.32-1.153.482-2.344.48-3.54 0-7.22-5.79-13.072-12.933-13.072M44.807 29.578l.334-1.175c.402-1.397.253-2.687-.42-3.634-.62-.876-1.647-1.39-2.896-1.45l-23.665-.306a.47.47 0 0 1-.374-.199.5.5 0 0 1-.052-.434.64.64 0 0 1 .552-.426l23.886-.306c2.836-.131 5.9-2.456 6.975-5.29l1.362-3.6a.9.9 0 0 0 .04-.477C48.997 5.259 42.789 0 35.367 0c-6.842 0-12.647 4.462-14.73 10.665a6.92 6.92 0 0 0-4.911-1.374c-3.28.33-5.92 3.002-6.246 6.318a7.2 7.2 0 0 0 .18 2.472C4.3 18.241 0 22.679 0 28.133q0 .74.106 1.453a.46.46 0 0 0 .457.402h43.704a.57.57 0 0 0 .54-.418"></path>
          </svg>
        </div>
        <div class="hero-content">
          <div class="flex flex-col items-center gap-10 max-w-2xl">
            <slot />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cover {
  background: var(--slidev-theme-secondary) !important;
  padding: 2rem !important;
}

.hero-container-wrapper {
  width: 100%;
  max-width: 1480px;
  margin: 0 auto;
}

.hero-container {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-height: 680px;
  background: linear-gradient(135deg, var(--slidev-theme-primary) 0%, var(--slidev-theme-accent) 100%);
  border-radius: 1rem;
  border-bottom: 1px solid var(--slidev-theme-primary);
  box-shadow: 
    0 1px 2px rgba(0, 0, 0, 0.03),
    0 8px 32px rgba(255, 80, 10, 0.12),
    0 16px 48px rgba(255, 80, 10, 0.08);
}

.logo-top-left {
  position: absolute;
  padding: 2rem;
}

.hero-content {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1.5rem;
  text-align: center;
}

.cf-logo {
  color: var(--slidev-theme-secondary);
  filter: drop-shadow(0 1px 4px rgba(255, 255, 255, 0.2));
}

.cover :deep(h1) {
  color: var(--slidev-theme-secondary) !important;
  font-size: 2rem !important;
  line-height: 1.3 !important;
  max-width: 800px;
  margin: 0 auto 0 auto !important;
  font-weight: 600;
  text-wrap: balance;
}

.cover :deep(h5) {
  color: var(--slidev-theme-secondary) !important;
  font-size: 1rem !important;
  line-height: 1.5em !important;
  max-width: 600px;
  margin: 0 auto;
  font-weight: 400;
  opacity: 0.95;
}

.cover :deep(p) {
  color: var(--slidev-theme-secondary) !important;
  opacity: 0.95;
}

.cover :deep(a) {
  color: var(--slidev-theme-secondary) !important;
}

.cover :deep(.cf-button) {
  background: var(--slidev-theme-secondary);
  color: var(--slidev-theme-primary);
  font-size: 1.125rem;
  padding: 0.75rem 1.5rem;
  border-radius: 9999px;
  font-weight: 500;
  transition: all 0.2s ease-out;
  border: 1px solid var(--slidev-theme-secondary);
  cursor: pointer;
  margin-top: 1rem;
}

.cover :deep(.cf-button:hover) {
  background: transparent;
  border: 1px dashed var(--slidev-theme-secondary);
  color: var(--slidev-theme-secondary);
  transform: scale(0.98);
}
</style>
