import { d as __mf_45, _ as __mf_132, a as __mf_83, e as __mf_84, f as __mf_168, g as __mf_21 } from './_virtual_mf___mfe_internal__AiPetTestPlugin__mf_owner__78852223082538__loadShare__shared-DslSniat.js';
import './vite-preload-helper-BelkbqnE.js';

const _hoisted_1 = { style: {"padding":"20px","color":"white","background":"#333","border-radius":"8px"} };
const _hoisted_2 = { style: {"margin-top":"20px"} };
const _hoisted_3 = { style: {"margin-top":"10px"} };
const _hoisted_4 = { style: {"margin-top":"10px"} };
const _hoisted_5 = { style: {"margin-top":"10px"} };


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

// 直接取默认值
const config = __mf_45({
  size: props.initialConfig?.size || 48,
  color: props.initialConfig?.color || '#888888',
  text: props.initialConfig?.text || 'AI',
  image: props.initialConfig?.image || ''
});

function save() {
  emit('save', config.value);
}

return (_ctx, _cache) => {
  return (__mf_132(), __mf_83("div", _hoisted_1, [
    _cache[8] || (_cache[8] = __mf_84("h3", null, "测试：设置面板已加载", -1)),
    _cache[9] || (_cache[9] = __mf_84("p", null, "如果你能看见这行字，说明之前是 Vuetify 组件引起的崩溃。", -1)),
    __mf_84("div", _hoisted_2, [
      _cache[4] || (_cache[4] = __mf_84("label", null, "大小：", -1)),
      __mf_168(__mf_84("input", {
        type: "number",
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((config.value.size) = $event)),
        style: {"color":"black"}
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
      _cache[5] || (_cache[5] = __mf_84("label", null, "颜色：", -1)),
      __mf_168(__mf_84("input", {
        type: "text",
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((config.value.color) = $event)),
        style: {"color":"black"}
      }, null, 512), [
        [__mf_21, config.value.color]
      ])
    ]),
    __mf_84("div", _hoisted_4, [
      _cache[6] || (_cache[6] = __mf_84("label", null, "文字：", -1)),
      __mf_168(__mf_84("input", {
        type: "text",
        "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((config.value.text) = $event)),
        style: {"color":"black"}
      }, null, 512), [
        [__mf_21, config.value.text]
      ])
    ]),
    __mf_84("div", _hoisted_5, [
      _cache[7] || (_cache[7] = __mf_84("label", null, "头像URL：", -1)),
      __mf_168(__mf_84("input", {
        type: "text",
        "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((config.value.image) = $event)),
        style: {"color":"black","width":"300px"}
      }, null, 512), [
        [__mf_21, config.value.image]
      ])
    ]),
    __mf_84("button", {
      onClick: save,
      style: {"margin-top":"20px","padding":"5px 15px","background":"#2196F3","color":"white","border":"none","cursor":"pointer"}
    }, "保存配置")
  ]))
}
}

};

export { _sfc_main as default };
