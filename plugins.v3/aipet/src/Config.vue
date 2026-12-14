<script setup>
import { ref } from 'vue'

const props = defineProps({
  initialConfig: { type: Object, default: () => ({}) },
  api: { type: Object, default: () => ({}) },
})

const emit = defineEmits(['save', 'close', 'switch'])

const config = ref({
  size: props.initialConfig?.size || 48,
  color: props.initialConfig?.color || '#888888',
  text: props.initialConfig?.text || 'AI',
  radius: props.initialConfig?.radius ?? 50
})

function save() {
  // 确保传回宿主的也是纯净的配置对象
  const payload = { ...config.value }
  emit('save', payload)
  // 如果主程序需要，可以尝试触发 close；如果报错可以把这行注释掉
  emit('close')
}
</script>

<template>
  <div style="padding: 20px;">
    <h3 style="margin-bottom: 20px;">AI 圆形助手设置</h3>
    
    <div style="margin-bottom: 15px;">
      <label style="display: block; margin-bottom: 5px;">大小 (px):</label>
      <input type="number" v-model.number="config.size" style="padding: 5px; width: 100%;" />
    </div>

    <div style="margin-bottom: 15px;">
      <label style="display: block; margin-bottom: 5px;">背景颜色:</label>
      <input type="color" v-model="config.color" style="width: 100%; height: 40px;" />
    </div>

    <div style="margin-bottom: 15px;">
      <label style="display: block; margin-bottom: 5px;">圆角比例 (%):</label>
      <input type="range" v-model.number="config.radius" min="0" max="50" style="width: 100%;" />
      <span>当前：{{ config.radius }}%</span>
    </div>

    <div style="margin-bottom: 25px;">
      <label style="display: block; margin-bottom: 5px;">显示文字:</label>
      <input type="text" v-model="config.text" maxlength="4" style="padding: 5px; width: 100%;" />
    </div>

    <button @click="save" style="padding: 10px 20px; background: #2196F3; color: white; border: none; border-radius: 4px; cursor: pointer;">
      保存配置
    </button>
  </div>
</template>