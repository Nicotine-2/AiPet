import { d as __mf_0, e as __mf_8, _ as __mf_7, a as __mf_4, f as __mf_6, g as __mf_9, h as __mf_5 } from './_virtual_mf___mfe_internal__AiPetPlugin__mf_owner__165783563963303__loadShare__vue__loadShare__-CWNMOOTR.js';

const _hoisted_1 = { class: "plugin-config" };


const _sfc_main = {
  __name: 'Config',
  props: {
  initialConfig: { type: Object, default: () => ({}) },
},
  emits: ['save', 'close'],
  setup(__props, { emit: __emit }) {

const props = __props;
const emit = __emit;

const config = __mf_0({ ...props.initialConfig });

function save() {
  emit('save', config.value);
}

return (_ctx, _cache) => {
  const _component_v_text_field = __mf_8("v-text-field");
  const _component_v_btn = __mf_8("v-btn");

  return (__mf_7(), __mf_4("div", _hoisted_1, [
    __mf_6(_component_v_text_field, {
      modelValue: config.value.size,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((config.value.size) = $event)),
      modelModifiers: { number: true },
      label: "圆形大小 (px)",
      type: "number",
      class: "mb-2"
    }, null, 8, ["modelValue"]),
    __mf_6(_component_v_text_field, {
      modelValue: config.value.color,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((config.value.color) = $event)),
      label: "背景颜色 (如 #888888，有头像时被遮挡)",
      class: "mb-2"
    }, null, 8, ["modelValue"]),
    __mf_6(_component_v_text_field, {
      modelValue: config.value.text,
      "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((config.value.text) = $event)),
      label: "文字内容 (无头像时显示)",
      class: "mb-2"
    }, null, 8, ["modelValue"]),
    __mf_6(_component_v_text_field, {
      modelValue: config.value.image,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((config.value.image) = $event)),
      label: "头像图片链接 (URL)",
      hint: "填写后，图片将铺满圆形并遮挡文字",
      "persistent-hint": "",
      class: "mb-4"
    }, null, 8, ["modelValue"]),
    __mf_6(_component_v_btn, {
      color: "primary",
      block: "",
      onClick: save
    }, {
      default: __mf_9(() => [...(_cache[4] || (_cache[4] = [
        __mf_5("保存配置", -1)
      ]))]),
      _: 1
    })
  ]))
}
}

};

export { _sfc_main as default };
