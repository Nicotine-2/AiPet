<script setup>
import { ref } from 'vue'

const props = defineProps({
  initialConfig: { type: Object, default: () => ({}) },
  api: { type: Object, default: () => ({}) },
})

const emit = defineEmits(['save'])

const config = ref({
  enabled: props.initialConfig?.enabled ?? true,
  size: props.initialConfig?.size ?? 48,
  color: props.initialConfig?.color ?? '#888888',
  text: props.initialConfig?.text ?? 'AI',
  radius: props.initialConfig?.radius ?? 50,
})

function save() {
  emit('save', {
    enabled: config.value.enabled,
    size: config.value.size,
    color: config.value.color,
    text: config.value.text,
    radius: config.value.radius,
  })
}
</script>

<template>
  <div style="padding: 20px;">
    <h3 style="margin-bottom: 20px;">AI 圆形助手设置</h3>

    <div style="margin-bottom: 15px;">
      <label>启用插件：</label>
      <input type="checkbox" v-model="config.enabled" />
    </div>

    <div style="margin-bottom: 15px;">
      <label>大小 (px)：</label>
      <input type="number" v-model.number="config.size" />
    </div>

    <div style="margin-bottom: 15px;">
      <label>背景颜色：</label>
      <input type="color" v-model="config.color" />
      <span>{{ config.color }}</span>
    </div>

    <div style="margin-bottom: 15px;">
      <label>圆角比例 (%)：</label>
      <input type="range" v-model.number="config.radius" min="0" max="50" />
      <span>{{ config.radius }}%</span>
    </div>

    <div style="margin-bottom: 25px;">
      <label>显示文字：</label>
      <input type="text" v-model="config.text" maxlength="4" />
    </div>

    <button @click="save" style="padding: 10px 20px; background: #2196F3; color: white; border: none;">
      保存配置
    </button>
  </div>
</template>