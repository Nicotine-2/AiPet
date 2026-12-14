import { _ as __mf_132, a as __mf_83, b as __mf_60, c as __mf_61 } from './_virtual_mf___mfe_internal__AiPetTestPlugin__mf_owner__78852223082538__loadShare__shared-DslSniat.js';
import './vite-preload-helper-BelkbqnE.js';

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
  return (__mf_132(), __mf_83("div", {
    class: "ai-pet-circle",
    style: __mf_60({
      width: (props.config.size || 48) + 'px',
      height: (props.config.size || 48) + 'px',
      backgroundColor: props.config.color || '#888',
    })
  }, [
    (props.config.image)
      ? (__mf_132(), __mf_83("img", {
          key: 0,
          src: props.config.image,
          class: "pet-image",
          alt: "avatar"
        }, null, 8, _hoisted_1))
      : (__mf_132(), __mf_83("span", _hoisted_2, __mf_61(props.config.text || 'AI'), 1))
  ], 4))
}
}

};
const AgentPet = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-fc020d52"]]);

export { AgentPet as default };
