import { d as __mf_45, e as __mf_140, _ as __mf_132, a as __mf_83, f as __mf_91, g as __mf_166, h as __mf_90 } from './_virtual_mf___mfe_internal__AiPetPlugin__mf_owner__169972744590031__loadShare__shared-DE9Rhl-N.js';
import './vite-preload-helper-BelkbqnE.js';

const _hoisted_1 = { class: "plugin-config" };


const _sfc_main = {
  __name: 'Config',
  props: {
  initialConfig: { type: Object, default: () => ({}) },
  api: { type: Object, default: () => ({}) }, // 官方要求必须加上这个
},
  emits: ['save', 'close'],
  setup(__props, { emit: __emit }) {

const props = __props;
const emit = __emit;

const config = __mf_45({ ...props.initialConfig });

function save() {
  emit('save', config.value);
}

return (_ctx, _cache) => {
  const _component_v_text_field = __mf_140("v-text-field");
  const _component_v_btn = __mf_140("v-btn");

  return (__mf_132(), __mf_83("div", _hoisted_1, [
    __mf_91(_component_v_text_field, {
      modelValue: config.value.size,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((config.value.size) = $event)),
      modelModifiers: { number: true },
      label: "圆形大小 (px)",
      type: "number",
      class: "mb-2"
    }, null, 8, ["modelValue"]),
    __mf_91(_component_v_text_field, {
      modelValue: config.value.color,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((config.value.color) = $event)),
      label: "背景颜色 (如 #888888，有头像时被遮挡)",
      class: "mb-2"
    }, null, 8, ["modelValue"]),
    __mf_91(_component_v_text_field, {
      modelValue: config.value.text,
      "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((config.value.text) = $event)),
      label: "文字内容 (无头像时显示)",
      class: "mb-2"
    }, null, 8, ["modelValue"]),
    __mf_91(_component_v_text_field, {
      modelValue: config.value.image,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((config.value.image) = $event)),
      label: "头像图片链接 (URL)",
      hint: "填写后，图片将铺满圆形并遮挡文字",
      "persistent-hint": "",
      class: "mb-4"
    }, null, 8, ["modelValue"]),
    __mf_91(_component_v_btn, {
      color: "primary",
      block: "",
      onClick: save
    }, {
      default: __mf_166(() => [...(_cache[4] || (_cache[4] = [
        __mf_90("保存配置", -1)
      ]))]),
      _: 1
    })
  ]))
}
}

};

export { _sfc_main as default };
