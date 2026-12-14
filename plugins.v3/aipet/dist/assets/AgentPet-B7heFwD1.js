import { _ as __mf_132, a as __mf_83, b as __mf_60, c as __mf_84, d as __mf_61 } from './_virtual_mf___mfe_internal__AiPetPlugin__mf_owner__244874659518452__loadShare__shared-CL_z-8Wu.js';
import './vite-preload-helper-BelkbqnE.js';

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _sfc_main = {
  __name: 'AgentPet',
  props: {
  config: { type: Object, default: () => ({}) },
},
  setup(__props) {

const props = __props;

return (_ctx, _cache) => {
  return (__mf_132(), __mf_83("div", {
    class: "ai-pet-box",
    style: __mf_60({
      width: (props.config.size || 48) + 'px',
      height: (props.config.size || 48) + 'px',
      backgroundColor: props.config.color || '#888',
      borderRadius: (props.config.radius ?? 50) + '%',
    })
  }, [
    __mf_84("span", null, __mf_61(props.config.text || 'AI'), 1)
  ], 4))
}
}

};
const AgentPet = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-802da9df"]]);

export { AgentPet as default };
