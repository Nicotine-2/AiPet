<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  initialConfig: { type: Object, default: () => ({}) },
  api: { type: Object, default: () => ({}) },
})
const emit = defineEmits(['save', 'close'])

// 初始化配置
const config = ref({
  size: props.initialConfig?.size ?? 48,
  color: props.initialConfig?.color ?? '#888888',
  text: props.initialConfig?.text ?? 'AI',
  radius: props.initialConfig?.radius ?? 50
})

// 监听 props 变化（防止后端数据晚到）
watch(() => props.initialConfig, (newVal) => {
  if (newVal && Object.keys(newVal).length > 0) {
    config.value = {
      size: newVal.size ?? 48,
      color: newVal.color ?? '#888888',
      text: newVal.text ?? 'AI',
      radius: newVal.radius ?? 50
    }
  }
}, { deep: true })

function save() {
  emit('save', config.value)
}
</script>

<template>
  <div style="padding: 20px; color: var(--v-theme-on-surface);">
    <h3 style="margin-bottom: 20px;">AI 圆形助手设置</h3>
    
    <div style="margin-bottom: 15px; display: flex; align-items: center;">
      <label style="width: 120px; font-weight: bold;">大小 (px):</label>
      <input type="number" v-model.number="config.size" style="padding: 5px; border-radius: 4px; border: 1px solid #555; background: transparent; color: inherit;" />
    </div>

    <div style="margin-bottom: 15px; display: flex; align-items: center;">
      <label style="width: 120px; font-weight: bold;">背景颜色:</label>
      <input type="color" v-model="config.color" style="padding: 0; border: none; width: 40px; height: 30px; cursor: pointer;" />
      <span style="margin-left: 10px;">{{ config.color }}</span>
    </div>

    <div style="margin-bottom: 15px; display: flex; align-items: center;">
      <label style="width: 120px; font-weight: bold;">圆角比例 (%):</label>
      <input type="range" v-model.number="config.radius" min="0" max="50" style="width: 200px;" />
      <span style="margin-left: 10px;">{{ config.radius }}%</span>
      <span style="margin-left: 10px; font-size: 12px; opacity: 0.6;">(50%为圆形)</span>
    </div>

    <div style="margin-bottom: 25px; display: flex; align-items: center;">
      <label style="width: 120px; font-weight: bold;">显示文字:</label>
      <input type="text" v-model="config.text" maxlength="4" style="padding: 5px; border-radius: 4px; border: 1px solid #555; background: transparent; color: inherit; width: 100px;" />
    </div>

    <button @click="save" style="padding: 10px 20px; background: #2196F3; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 16px;">
      保存配置
    </button>
  </div>
</template>