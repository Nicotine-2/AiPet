import { _ as __mf_7, a as __mf_4, b as __mf_1, c as __mf_2 } from './_virtual_mf___mfe_internal__AiPetPlugin__mf_owner__165783563963303__loadShare__vue__loadShare__-CWNMOOTR.js';

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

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
  return (__mf_7(), __mf_4("div", {
    class: "ai-pet-circle",
    style: __mf_1({
      width: (props.config.size || 48) + 'px',
      height: (props.config.size || 48) + 'px',
      backgroundColor: props.config.color || '#888',
    })
  }, [
    (props.config.image)
      ? (__mf_7(), __mf_4("img", {
          key: 0,
          src: props.config.image,
          class: "pet-image",
          alt: "avatar"
        }, null, 8, _hoisted_1))
      : (__mf_7(), __mf_4("span", _hoisted_2, __mf_2(props.config.text || 'AI'), 1))
  ], 4))
}
}

};
const AgentPet = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-9be4c480"]]);

export { AgentPet as default };
