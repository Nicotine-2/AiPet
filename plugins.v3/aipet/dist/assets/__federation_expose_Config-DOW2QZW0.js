import { importShared } from './__federation_fn_import-DWuMM6dI.js';

const {createElementVNode:_createElementVNode,vModelCheckbox:_vModelCheckbox,withDirectives:_withDirectives,vModelText:_vModelText,toDisplayString:_toDisplayString,openBlock:_openBlock,createElementBlock:_createElementBlock} = await importShared('vue');


const _hoisted_1 = { style: {"padding":"20px"} };
const _hoisted_2 = { style: {"margin-bottom":"15px"} };
const _hoisted_3 = { style: {"margin-bottom":"15px"} };
const _hoisted_4 = { style: {"margin-bottom":"15px"} };
const _hoisted_5 = { style: {"margin-bottom":"15px"} };
const _hoisted_6 = { style: {"margin-bottom":"25px"} };

const {ref} = await importShared('vue');



const _sfc_main = {
  __name: 'Config',
  props: {
  initialConfig: { type: Object, default: () => ({}) },
  api: { type: Object, default: () => ({}) },
},
  emits: ['save'],
  setup(__props, { emit: __emit }) {

const props = __props;

const emit = __emit;

const config = ref({
  enabled: props.initialConfig?.enabled ?? true,
  size: props.initialConfig?.size ?? 48,
  color: props.initialConfig?.color ?? '#888888',
  text: props.initialConfig?.text ?? 'AI',
  radius: props.initialConfig?.radius ?? 50,
});

function save() {
  emit('save', {
    enabled: config.value.enabled,
    size: config.value.size,
    color: config.value.color,
    text: config.value.text,
    radius: config.value.radius,
  });
}

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _cache[10] || (_cache[10] = _createElementVNode("h3", { style: {"margin-bottom":"20px"} }, "AI 圆形助手设置", -1)),
    _createElementVNode("div", _hoisted_2, [
      _cache[5] || (_cache[5] = _createElementVNode("label", null, "启用插件：", -1)),
      _withDirectives(_createElementVNode("input", {
        type: "checkbox",
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((config.value.enabled) = $event))
      }, null, 512), [
        [_vModelCheckbox, config.value.enabled]
      ])
    ]),
    _createElementVNode("div", _hoisted_3, [
      _cache[6] || (_cache[6] = _createElementVNode("label", null, "大小 (px)：", -1)),
      _withDirectives(_createElementVNode("input", {
        type: "number",
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((config.value.size) = $event))
      }, null, 512), [
        [
          _vModelText,
          config.value.size,
          void 0,
          { number: true }
        ]
      ])
    ]),
    _createElementVNode("div", _hoisted_4, [
      _cache[7] || (_cache[7] = _createElementVNode("label", null, "背景颜色：", -1)),
      _withDirectives(_createElementVNode("input", {
        type: "color",
        "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((config.value.color) = $event))
      }, null, 512), [
        [_vModelText, config.value.color]
      ]),
      _createElementVNode("span", null, _toDisplayString(config.value.color), 1)
    ]),
    _createElementVNode("div", _hoisted_5, [
      _cache[8] || (_cache[8] = _createElementVNode("label", null, "圆角比例 (%)：", -1)),
      _withDirectives(_createElementVNode("input", {
        type: "range",
        "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((config.value.radius) = $event)),
        min: "0",
        max: "50"
      }, null, 512), [
        [
          _vModelText,
          config.value.radius,
          void 0,
          { number: true }
        ]
      ]),
      _createElementVNode("span", null, _toDisplayString(config.value.radius) + "%", 1)
    ]),
    _createElementVNode("div", _hoisted_6, [
      _cache[9] || (_cache[9] = _createElementVNode("label", null, "显示文字：", -1)),
      _withDirectives(_createElementVNode("input", {
        type: "text",
        "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((config.value.text) = $event)),
        maxlength: "4"
      }, null, 512), [
        [_vModelText, config.value.text]
      ])
    ]),
    _createElementVNode("button", {
      onClick: save,
      style: {"padding":"10px 20px","background":"#2196F3","color":"white","border":"none"}
    }, " 保存配置 ")
  ]))
}
}

};

export { _sfc_main as default };
