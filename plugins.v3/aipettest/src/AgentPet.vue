<script setup>
const props = defineProps({
  config: { type: Object, default: () => ({}) },
})
</script>

<template>
  <div
    class="ai-pet-circle"
    :style="{
      width: (props.config.size || 48) + 'px',
      height: (props.config.size || 48) + 'px',
      backgroundColor: props.config.color || '#888',
    }"
  >
    <img 
      v-if="props.config.image" 
      :src="props.config.image" 
      class="pet-image" 
      alt="avatar"
    />
    <span v-else>{{ props.config.text || 'AI' }}</span>
  </div>
</template>

<style scoped>
.ai-pet-circle {
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  user-select: none;
  overflow: hidden;
  position: relative;
}

.pet-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>