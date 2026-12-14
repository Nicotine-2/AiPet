<script setup>
import { ref } from 'vue'

const props = defineProps({
  initialConfig: { type: Object, default: () => ({}) },
  api: { type: Object, default: () => ({}) }, // 官方要求必须加上这个
})
const emit = defineEmits(['save', 'close'])

const config = ref({ ...props.initialConfig })

function save() {
  emit('save', config.value)
}
</script>

<template>
  <div class="plugin-config">
    <v-text-field v-model.number="config.size" label="圆形大小 (px)" type="number" class="mb-2" />
    <v-text-field v-model="config.color" label="背景颜色 (如 #888888，有头像时被遮挡)" class="mb-2" />
    <v-text-field v-model="config.text" label="文字内容 (无头像时显示)" class="mb-2" />
    <v-text-field 
      v-model="config.image" 
      label="头像图片链接 (URL)" 
      hint="填写后，图片将铺满圆形并遮挡文字"
      persistent-hint
      class="mb-4"
    />
    <v-btn color="primary" block @click="save">保存配置</v-btn>
  </div>
</template>