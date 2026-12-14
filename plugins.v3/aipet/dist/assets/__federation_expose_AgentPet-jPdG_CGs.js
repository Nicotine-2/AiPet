import { importShared } from './__federation_fn_import-DmDRQFWd.js';

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const {toDisplayString:_toDisplayString,createElementVNode:_createElementVNode,normalizeStyle:_normalizeStyle,openBlock:_openBlock,createElementBlock:_createElementBlock} = await importShared('vue');



const _sfc_main = {
  __name: 'AgentPet',
  props: {
  config: { type: Object, default: () => ({}) },
},
  setup(__props) {

const props = __props;

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("div", {
    class: "ai-pet-box",
    style: _normalizeStyle({
      width: (props.config.size || 48) + 'px',
      height: (props.config.size || 48) + 'px',
      backgroundColor: props.config.color || '#888',
      borderRadius: (props.config.radius ?? 50) + '%',
    })
  }, [
    _createElementVNode("span", null, _toDisplayString(props.config.text || 'AI'), 1)
  ], 4))
}
}

};
const AgentPet = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-802da9df"]]);

export { AgentPet as default };
