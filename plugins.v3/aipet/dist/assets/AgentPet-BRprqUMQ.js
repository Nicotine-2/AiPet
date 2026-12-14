import { _ as _export_sfc, a as __mf_5, b as __mf_3, c as __mf_0, d as __mf_1 } from './_plugin-vue_export-helper-hMF000e0.js';

const _hoisted_1 = ["src"];
const _hoisted_2 = { key: 1 };


const _sfc_main = {
  __name: 'AgentPet',
  props: {
  config: { type: Object, default: () => ({}) },
},
  setup(__props) {

const props = __props;

return (_ctx, _cache) => {
  return (__mf_5(), __mf_3("div", {
    class: "ai-pet-circle",
    style: __mf_0({
      width: (props.config.size || 48) + 'px',
      height: (props.config.size || 48) + 'px',
      backgroundColor: props.config.color || '#888',
    })
  }, [
    (props.config.image)
      ? (__mf_5(), __mf_3("img", {
          key: 0,
          src: props.config.image,
          class: "pet-image",
          alt: "avatar"
        }, null, 8, _hoisted_1))
      : (__mf_5(), __mf_3("span", _hoisted_2, __mf_1(props.config.text || 'AI'), 1))
  ], 4))
}
}

};
const AgentPet = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-9be4c480"]]);

export { AgentPet as default };
