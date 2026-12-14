<script setup>
import { ref } from 'vue'

const props = defineProps({
  initialConfig: { type: Object, default: () => ({}) },
  api: { type: Object, default: () => ({}) },
})
const emit = defineEmits(['save', 'close'])

// 直接取默认值
const config = ref({
  size: props.initialConfig?.size || 48,
  color: props.initialConfig?.color || '#888888',
  text: props.initialConfig?.text || 'AI',
  image: props.initialConfig?.image || ''
})

function save() {
  emit('save', config.value)
}
</script>

<template>
  <div style="padding: 20px; color: white; background: #333; border-radius: 8px;">
    <h3>测试：设置面板已加载</h3>
    <p>如果你能看见这行字，说明之前是 Vuetify 组件引起的崩溃。</p>
    
    <div style="margin-top: 20px;">
      <label>大小：</label>
      <input type="number" v-model.number="config.size" style="color: black;" />
    </div>
    <div style="margin-top: 10px;">
      <label>颜色：</label>
      <input type="text" v-model="config.color" style="color: black;" />
    </div>
    <div style="margin-top: 10px;">
      <label>文字：</label>
      <input type="text" v-model="config.text" style="color: black;" />
    </div>
    <div style="margin-top: 10px;">
      <label>头像URL：</label>
      <input type="text" v-model="config.image" style="color: black; width: 300px;" />
    </div>

    <button @click="save" style="margin-top: 20px; padding: 5px 15px; background: #2196F3; color: white; border: none; cursor: pointer;">保存配置</button>
  </div>
</template>