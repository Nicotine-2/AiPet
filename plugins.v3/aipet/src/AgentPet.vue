<script setup>
const props = defineProps({
  config: { type: Object, default: () => ({}) },
})
</script>

<template>
  <div
    class="ai-pet-box"
    :style="{
      width: (props.config.size || 48) + 'px',
      height: (props.config.size || 48) + 'px',
      backgroundColor: props.config.color || '#888',
      borderRadius: (props.config.radius ?? 50) + '%',
    }"
  >
    <span>{{ props.config.text || 'Ai' }}</span>
  </div>
</template>

<style scoped>
.ai-pet-box {
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1.2em;
  user-select: none;
  overflow: hidden;
  transition: all 0.2s ease;
}
</style>
