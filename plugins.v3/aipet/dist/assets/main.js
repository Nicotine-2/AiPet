import { e as __mf_45, _ as __mf_132, a as __mf_83, c as __mf_84, f as __mf_168, g as __mf_21, d as __mf_61 } from '../_virtual_mf___mfe_internal__AiPetPlugin__mf_owner__169972744590031__loadShare__shared-f3kUQNS-.js';

const _hoisted_1 = { style: {"padding":"20px"} };
const _hoisted_2 = { style: {"margin-bottom":"15px"} };
const _hoisted_3 = { style: {"margin-bottom":"15px"} };
const _hoisted_4 = { style: {"margin-bottom":"15px"} };
const _hoisted_5 = { style: {"margin-bottom":"25px"} };


const _sfc_main = {
  __name: 'Config',
  props: {
  initialConfig: { type: Object, default: () => ({}) },
  api: { type: Object, default: () => ({}) },
},
  emits: ['save', 'close', 'switch'],
  setup(__props, { emit: __emit }) {

const props = __props;

const emit = __emit;

const config = __mf_45({
  size: props.initialConfig?.size || 48,
  color: props.initialConfig?.color || '#888888',
  text: props.initialConfig?.text || 'AI',
  radius: props.initialConfig?.radius ?? 50
});

function save() {
  // 确保传回宿主的也是纯净的配置对象
  const payload = { ...config.value };
  emit('save', payload);
  // 如果主程序需要，可以尝试触发 close；如果报错可以把这行注释掉
  emit('close');
}

return (_ctx, _cache) => {
  return (__mf_132(), __mf_83("div", _hoisted_1, [
    _cache[8] || (_cache[8] = __mf_84("h3", { style: {"margin-bottom":"20px"} }, "AI 圆形助手设置", -1)),
    __mf_84("div", _hoisted_2, [
      _cache[4] || (_cache[4] = __mf_84("label", { style: {"display":"block","margin-bottom":"5px"} }, "大小 (px):", -1)),
      __mf_168(__mf_84("input", {
        type: "number",
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((config.value.size) = $event)),
        style: {"padding":"5px","width":"100%"}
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
      _cache[5] || (_cache[5] = __mf_84("label", { style: {"display":"block","margin-bottom":"5px"} }, "背景颜色:", -1)),
      __mf_168(__mf_84("input", {
        type: "color",
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((config.value.color) = $event)),
        style: {"width":"100%","height":"40px"}
      }, null, 512), [
        [__mf_21, config.value.color]
      ])
    ]),
    __mf_84("div", _hoisted_4, [
      _cache[6] || (_cache[6] = __mf_84("label", { style: {"display":"block","margin-bottom":"5px"} }, "圆角比例 (%):", -1)),
      __mf_168(__mf_84("input", {
        type: "range",
        "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((config.value.radius) = $event)),
        min: "0",
        max: "50",
        style: {"width":"100%"}
      }, null, 512), [
        [
          __mf_21,
          config.value.radius,
          void 0,
          { number: true }
        ]
      ]),
      __mf_84("span", null, "当前：" + __mf_61(config.value.radius) + "%", 1)
    ]),
    __mf_84("div", _hoisted_5, [
      _cache[7] || (_cache[7] = __mf_84("label", { style: {"display":"block","margin-bottom":"5px"} }, "显示文字:", -1)),
      __mf_168(__mf_84("input", {
        type: "text",
        "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((config.value.text) = $event)),
        maxlength: "4",
        style: {"padding":"5px","width":"100%"}
      }, null, 512), [
        [__mf_21, config.value.text]
      ])
    ]),
    __mf_84("button", {
      onClick: save,
      style: {"padding":"10px 20px","background":"#2196F3","color":"white","border":"none","border-radius":"4px","cursor":"pointer"}
    }, " 保存配置 ")
  ]))
}
}

};

export { _sfc_main as default };
