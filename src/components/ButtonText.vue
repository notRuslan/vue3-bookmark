<script setup lang="ts"></script>

<template>
  <button class="button" :style="{ width: `${size}px`, height: `${size}px` }">
    <slot></slot>
  </button>
</template>

<style scoped>
.button {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-fg);
  cursor: pointer;
  border-radius: 50px;
  border: none;
  height: 50px;
  padding: 12px 24px;
  color: var(--color-bg);
  font-size: 18px;
}

.button-icon:hover {
  background: var(--color-fg-hover);
}
</style>
