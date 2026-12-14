import { e as __mf_45, f as __mf_161, _ as __mf_132, a as __mf_83, c as __mf_84, g as __mf_168, h as __mf_21, d as __mf_61 } from './_virtual_mf___mfe_internal__AiPetPlugin__mf_owner__244874659518452__loadShare__shared-CL_z-8Wu.js';
import './vite-preload-helper-BelkbqnE.js';

const _hoisted_1 = { style: {"padding":"20px","color":"var(--v-theme-on-surface)"} };
const _hoisted_2 = { style: {"margin-bottom":"15px","display":"flex","align-items":"center"} };
const _hoisted_3 = { style: {"margin-bottom":"15px","display":"flex","align-items":"center"} };
const _hoisted_4 = { style: {"margin-left":"10px"} };
const _hoisted_5 = { style: {"margin-bottom":"15px","display":"flex","align-items":"center"} };
const _hoisted_6 = { style: {"margin-left":"10px"} };
const _hoisted_7 = { style: {"margin-bottom":"25px","display":"flex","align-items":"center"} };


const _sfc_main = {
  __name: 'Config',
  props: {
  initialConfig: { type: Object, default: () => ({}) },
  api: { type: Object, default: () => ({}) },
},
  emits: ['save', 'close'],
  setup(__props, { emit: __emit }) {

const props = __props;
const emit = __emit;

// 初始化配置
const config = __mf_45({
  size: props.initialConfig?.size ?? 48,
  color: props.initialConfig?.color ?? '#888888',
  text: props.initialConfig?.text ?? 'AI',
  radius: props.initialConfig?.radius ?? 50
});

// 监听 props 变化（防止后端数据晚到）
__mf_161(() => props.initialConfig, (newVal) => {
  if (newVal && Object.keys(newVal).length > 0) {
    config.value = {
      size: newVal.size ?? 48,
      color: newVal.color ?? '#888888',
      text: newVal.text ?? 'AI',
      radius: newVal.radius ?? 50
    };
  }
}, { deep: true });

function save() {
  emit('save', config.value);
}

return (_ctx, _cache) => {
  return (__mf_132(), __mf_83("div", _hoisted_1, [
    _cache[9] || (_cache[9] = __mf_84("h3", { style: {"margin-bottom":"20px"} }, "AI 圆形助手设置", -1)),
    __mf_84("div", _hoisted_2, [
      _cache[4] || (_cache[4] = __mf_84("label", { style: {"width":"120px","font-weight":"bold"} }, "大小 (px):", -1)),
      __mf_168(__mf_84("input", {
        type: "number",
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((config.value.size) = $event)),
        style: {"padding":"5px","border-radius":"4px","border":"1px solid #555","background":"transparent","color":"inherit"}
      }, null, 512), [
        [
          __mf_21,
          config.value.size,
          void 0,
          { number: true }
        ]
      ])
    ]),
    __mf_84("div", _hoisted_3, [
      _cache[5] || (_cache[5] = __mf_84("label", { style: {"width":"120px","font-weight":"bold"} }, "背景颜色:", -1)),
      __mf_168(__mf_84("input", {
        type: "color",
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((config.value.color) = $event)),
        style: {"padding":"0","border":"none","width":"40px","height":"30px","cursor":"pointer"}
      }, null, 512), [
        [__mf_21, config.value.color]
      ]),
      __mf_84("span", _hoisted_4, __mf_61(config.value.color), 1)
    ]),
    __mf_84("div", _hoisted_5, [
      _cache[6] || (_cache[6] = __mf_84("label", { style: {"width":"120px","font-weight":"bold"} }, "圆角比例 (%):", -1)),
      __mf_168(__mf_84("input", {
        type: "range",
        "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((config.value.radius) = $event)),
        min: "0",
        max: "50",
        style: {"width":"200px"}
      }, null, 512), [
        [
          __mf_21,
          config.value.radius,
          void 0,
          { number: true }
        ]
      ]),
      __mf_84("span", _hoisted_6, __mf_61(config.value.radius) + "%", 1),
      _cache[7] || (_cache[7] = __mf_84("span", { style: {"margin-left":"10px","font-size":"12px","opacity":"0.6"} }, "(50%为圆形)", -1))
    ]),
    __mf_84("div", _hoisted_7, [
      _cache[8] || (_cache[8] = __mf_84("label", { style: {"width":"120px","font-weight":"bold"} }, "显示文字:", -1)),
      __mf_168(__mf_84("input", {
        type: "text",
        "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((config.value.text) = $event)),
        maxlength: "4",
        style: {"padding":"5px","border-radius":"4px","border":"1px solid #555","background":"transparent","color":"inherit","width":"100px"}
      }, null, 512), [
        [__mf_21, config.value.text]
      ])
    ]),
    __mf_84("button", {
      onClick: save,
      style: {"padding":"10px 20px","background":"#2196F3","color":"white","border":"none","border-radius":"4px","cursor":"pointer","font-size":"16px"}
    }, " 保存配置 ")
  ]))
}
}

};

export { _sfc_main as default };
