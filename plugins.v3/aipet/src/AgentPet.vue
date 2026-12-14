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
    <!-- 如果有图片URL，直接渲染图片，铺满并遮挡文字 -->
    <img 
      v-if="props.config.image" 
      :src="props.config.image" 
      class="pet-image" 
      alt="avatar"
    />
    <!-- 否则显示文字 -->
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
  overflow: hidden; /* 确保图片不会溢出圆形 */
  position: relative;
}

.pet-image {
  position: absolute; /* 绝对定位，确保盖住背景和文字 */
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover; /* 保证图片填满圆形且不变形 */
}
</style>