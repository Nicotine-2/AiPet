import { _ as __vitePreload } from './vite-preload-helper-BelkbqnE.js';

const __mfReadSharedCache = (cache, descriptor) => {
            const value = cache[descriptor.canonical];
            if (value !== undefined) return value;
            const aliases = descriptor.aliases || [];
            for (const alias of aliases) {
              if (!Object.prototype.hasOwnProperty.call(cache, alias)) continue;
              const aliasValue = cache[alias];
              if (aliasValue !== undefined) {
                cache[descriptor.canonical] = aliasValue;
                return aliasValue;
              }
            }
            return undefined;
          };
          const __mfSharedCacheListenersKey = Symbol.for("module-federation.shared-cache-listeners");
          const __mfGetSharedCacheListeners = (cache) => {
            let listeners = cache[__mfSharedCacheListenersKey];
            if (listeners === undefined) {
              listeners = Object.create(null);
              Object.defineProperty(cache, __mfSharedCacheListenersKey, {
                value: listeners,
                enumerable: false,
                configurable: false,
                writable: false
              });
            }
            return listeners;
          };
          const __mfSubscribeSharedCache = (cache, descriptor, listener) => {
            const listeners = __mfGetSharedCacheListeners(cache);
            (listeners[descriptor.canonical] ||= new Set()).add(listener);
          };
          const __mfSharedCacheOwnersKey = Symbol.for("module-federation.shared-cache-owners");
          const __mfGetSharedCacheOwners = (cache) => {
            let owners = cache[__mfSharedCacheOwnersKey];
            if (owners === undefined) {
              owners = Object.create(null);
              Object.defineProperty(cache, __mfSharedCacheOwnersKey, {
                value: owners,
                enumerable: false,
                configurable: false,
                writable: false
              });
            }
            return owners;
          };
          const __mfGetSharedModuleIdentity = (value) => {
            const candidates = [value, value?.default];
            for (const candidate of candidates) {
              if (!candidate || typeof candidate !== "object") continue;
              for (const key of ["__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE","__TEST_INTERNALS","__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED"]) {
                const internals = candidate[key];
                if (internals && typeof internals === "object") {
                  return { internals };
                }
              }
              if (typeof candidate.useState === "function") return { hook: candidate.useState };
            }
            return undefined;
          };
          const __mfIsSameSharedModule = (current, next) => {
            if (current === next) return true;
            const currentIdentity = __mfGetSharedModuleIdentity(current);
            const nextIdentity = __mfGetSharedModuleIdentity(next);
            if (!currentIdentity || !nextIdentity) return false;
            const currentInternals = currentIdentity.internals;
            const nextInternals = nextIdentity.internals;
            // Internals identity is authoritative when either side exposes it.
            // Never treat absent fields as equal (undefined === undefined).
            if (currentInternals !== undefined || nextInternals !== undefined) {
              return (
                currentInternals !== undefined &&
                currentInternals === nextInternals
              );
            }
            // Hook identity is only a fallback when neither side exposes internals.
            return (
              typeof currentIdentity.hook === "function" &&
              currentIdentity.hook === nextIdentity.hook
            );
          };
          const __mfWriteSharedCache = (cache, descriptor, value, owner) => {
            // Rewriting the same instance is a no-op on purpose: the first
            // provider keeps ownership and subscribers are not re-notified, so
            // an already-bound renderer never sees its React rebound.
            const current = __mfReadSharedCache(cache, descriptor);
            if (current !== undefined && __mfIsSameSharedModule(current, value)) return value;
            cache[descriptor.canonical] = value;
            const aliases = descriptor.aliases || [];
            for (const alias of aliases) {
              Object.defineProperty(cache, alias, {
                value,
                enumerable: true,
                configurable: true,
                writable: true
              });
            }
            cache[__mfSharedCacheOwnersKey];
            {
              __mfGetSharedCacheOwners(cache)[descriptor.canonical] = owner;
            }
            const listeners = cache[__mfSharedCacheListenersKey]?.[descriptor.canonical];
            if (listeners) {
              for (const listener of listeners) listener(value);
            }
            return value;
          };

const __mfPromiseGlobalKey = "__mf_init__virtual:mf:__mfe_internal__AiPetPlugin__mf_owner__169972744590031__mf_v__runtimeInit__mf_v__.js__";
let __mfPromiseState = globalThis[__mfPromiseGlobalKey];
if (!__mfPromiseState) {
  let initResolve, initReject;
  const initPromise2 = new Promise((re, rj) => {
    initResolve = re;
    initReject = rj;
  });
  __mfPromiseState = globalThis[__mfPromiseGlobalKey] = {
    initPromise: initPromise2,
    initResolve,
    initReject
  };
}
const initPromise = __mfPromiseState.initPromise;
const __mfCacheGlobalKey = "__mf_module_cache__";
globalThis[__mfCacheGlobalKey] ||= { share: {}, remote: {} };
globalThis[__mfCacheGlobalKey].share ||= {};
globalThis[__mfCacheGlobalKey].remote ||= {};
const __mfModuleCache = globalThis[__mfCacheGlobalKey];
const __mfTrackPendingShareLoad = (promise) => {
  const pendingShareLoads = __mfModuleCache.pendingShareLoads ||= [];
  pendingShareLoads.push(promise);
  const cleanup = () => {
    const index = pendingShareLoads.indexOf(promise);
    if (index !== -1) pendingShareLoads.splice(index, 1);
  };
  void promise.then(cleanup, cleanup);
  return promise;
};
for (const __mfShareKey of Object.keys(__mfModuleCache.share)) {
  if (__mfShareKey.startsWith("default:")) {
    const __mfLegacyShareKey = __mfShareKey.slice("default:".length);
    if (__mfModuleCache.share[__mfLegacyShareKey] === void 0) {
      __mfModuleCache.share[__mfLegacyShareKey] = __mfModuleCache.share[__mfShareKey];
    }
  } else if (!__mfShareKey.includes(":")) {
    const __mfDefaultShareKey = "default:" + __mfShareKey;
    if (__mfModuleCache.share[__mfDefaultShareKey] === void 0) {
      __mfModuleCache.share[__mfDefaultShareKey] = __mfModuleCache.share[__mfShareKey];
    }
  }
}
const __mfNormalizeShareModule = (mod) => {
  const normalized = (() => {
    let current = mod;
    for (let i = 0; i < 5; i++) {
      const defaultExport = current?.default;
      if (!defaultExport || typeof defaultExport !== "object") break;
      const namedValues = Object.keys(current).filter((key) => key !== "default").map((key) => current[key]);
      if (namedValues.length > 0 && namedValues.some((value) => value !== void 0)) break;
      current = defaultExport;
    }
    return current;
  })();
  return normalized && Object.getPrototypeOf(normalized) === null ? Object.assign({}, normalized) : normalized;
};
let __mf_31;
let __mf_32;
let __mf_37;
let __mf_40;
let __mf_43;
let __mf_44;
let __mf_45;
let __mf_46;
let __mf_48;
let __mf_50;
let __mf_51;
let __mf_53;
let __mf_55;
let __mf_58;
let __mf_60;
let __mf_61;
let __mf_80;
let __mf_83;
let __mf_84;
let __mf_90;
let __mf_91;
let __mf_93;
let __mf_101;
let __mf_104;
let __mf_106;
let __mf_112;
let __mf_118;
let __mf_119;
let __mf_132;
let __mf_134;
let __mf_136;
let __mf_140;
let __mf_153;
let __mf_160;
let __mf_161;
let __mf_162;
let __mf_166;
const __mfApplyLazyShareExports = (mod) => {
  exportModule = mod;
  mod["compile"];
  mod["Transition"];
  mod["TransitionGroup"];
  mod["VueElement"];
  mod["createApp"];
  mod["createSSRApp"];
  mod["defineCustomElement"];
  mod["defineSSRCustomElement"];
  mod["hydrate"];
  mod["initDirectivesForSSR"];
  mod["nodeOps"];
  mod["patchProp"];
  mod["render"];
  mod["useCssModule"];
  mod["useCssVars"];
  mod["useHost"];
  mod["useShadowRoot"];
  mod["vModelCheckbox"];
  mod["vModelDynamic"];
  mod["vModelRadio"];
  mod["vModelSelect"];
  mod["vModelText"];
  mod["vShow"];
  mod["withKeys"];
  mod["withModifiers"];
  mod["EffectScope"];
  mod["ReactiveEffect"];
  mod["TrackOpTypes"];
  mod["TriggerOpTypes"];
  mod["customRef"];
  mod["effect"];
  __mf_31 = mod["effectScope"];
  __mf_32 = mod["getCurrentScope"];
  mod["getCurrentWatcher"];
  mod["isProxy"];
  mod["isReactive"];
  mod["isReadonly"];
  __mf_37 = mod["isRef"];
  mod["isShallow"];
  mod["markRaw"];
  __mf_40 = mod["onScopeDispose"];
  mod["onWatcherCleanup"];
  mod["proxyRefs"];
  __mf_43 = mod["reactive"];
  __mf_44 = mod["readonly"];
  __mf_45 = mod["ref"];
  __mf_46 = mod["shallowReactive"];
  mod["shallowReadonly"];
  __mf_48 = mod["shallowRef"];
  mod["stop"];
  __mf_50 = mod["toRaw"];
  __mf_51 = mod["toRef"];
  mod["toRefs"];
  __mf_53 = mod["toValue"];
  mod["triggerRef"];
  __mf_55 = mod["unref"];
  mod["camelize"];
  mod["capitalize"];
  __mf_58 = mod["normalizeClass"];
  mod["normalizeProps"];
  __mf_60 = mod["normalizeStyle"];
  __mf_61 = mod["toDisplayString"];
  mod["toHandlerKey"];
  mod["BaseTransition"];
  mod["BaseTransitionPropsValidators"];
  mod["Comment"];
  mod["DeprecationTypes"];
  mod["ErrorCodes"];
  mod["ErrorTypeStrings"];
  mod["Fragment"];
  mod["KeepAlive"];
  mod["Static"];
  mod["Suspense"];
  mod["Teleport"];
  mod["Text"];
  mod["assertNumber"];
  mod["callWithAsyncErrorHandling"];
  mod["callWithErrorHandling"];
  mod["cloneVNode"];
  mod["compatUtils"];
  __mf_80 = mod["computed"];
  mod["createBlock"];
  mod["createCommentVNode"];
  __mf_83 = mod["createElementBlock"];
  __mf_84 = mod["createElementVNode"];
  mod["createHydrationRenderer"];
  mod["createPropsRestProxy"];
  mod["createRenderer"];
  mod["createSlots"];
  mod["createStaticVNode"];
  __mf_90 = mod["createTextVNode"];
  __mf_91 = mod["createVNode"];
  mod["defineAsyncComponent"];
  __mf_93 = mod["defineComponent"];
  mod["defineEmits"];
  mod["defineExpose"];
  mod["defineModel"];
  mod["defineOptions"];
  mod["defineProps"];
  mod["defineSlots"];
  mod["devtools"];
  __mf_101 = mod["getCurrentInstance"];
  mod["getTransitionRawChildren"];
  mod["guardReactiveProps"];
  __mf_104 = mod["h"];
  mod["handleError"];
  __mf_106 = mod["hasInjectionContext"];
  mod["hydrateOnIdle"];
  mod["hydrateOnInteraction"];
  mod["hydrateOnMediaQuery"];
  mod["hydrateOnVisible"];
  mod["initCustomFormatter"];
  __mf_112 = mod["inject"];
  mod["isMemoSame"];
  mod["isRuntimeOnly"];
  mod["isVNode"];
  mod["mergeDefaults"];
  mod["mergeModels"];
  __mf_118 = mod["mergeProps"];
  __mf_119 = mod["nextTick"];
  mod["onActivated"];
  mod["onBeforeMount"];
  mod["onBeforeUnmount"];
  mod["onBeforeUpdate"];
  mod["onDeactivated"];
  mod["onErrorCaptured"];
  mod["onMounted"];
  mod["onRenderTracked"];
  mod["onRenderTriggered"];
  mod["onServerPrefetch"];
  mod["onUnmounted"];
  mod["onUpdated"];
  __mf_132 = mod["openBlock"];
  mod["popScopeId"];
  __mf_134 = mod["provide"];
  mod["pushScopeId"];
  __mf_136 = mod["queuePostFlushCb"];
  mod["registerRuntimeCompiler"];
  mod["renderList"];
  mod["renderSlot"];
  __mf_140 = mod["resolveComponent"];
  mod["resolveDirective"];
  mod["resolveDynamicComponent"];
  mod["resolveFilter"];
  mod["resolveTransitionHooks"];
  mod["setBlockTracking"];
  mod["setDevtoolsHook"];
  mod["setTransitionHooks"];
  mod["ssrContextKey"];
  mod["ssrUtils"];
  mod["toHandlers"];
  mod["transformVNodeArgs"];
  mod["useAttrs"];
  __mf_153 = mod["useId"];
  mod["useModel"];
  mod["useSSRContext"];
  mod["useSlots"];
  mod["useTemplateRef"];
  mod["useTransitionState"];
  mod["version"];
  __mf_160 = mod["warn"];
  __mf_161 = mod["watch"];
  __mf_162 = mod["watchEffect"];
  mod["watchPostEffect"];
  mod["watchSyncEffect"];
  mod["withAsyncContext"];
  __mf_166 = mod["withCtx"];
  mod["withDefaults"];
  mod["withDirectives"];
  mod["withMemo"];
  mod["withScopeId"];
  mod.default ?? mod;
};
__mfSubscribeSharedCache(__mfModuleCache.share, { "canonical": "default:vue"}, __mfApplyLazyShareExports);
let exportModule = __mfReadSharedCache(__mfModuleCache.share, { "canonical": "default:vue", "aliases": ["vue"] });
if (exportModule === void 0) {
  {
    __mfTrackPendingShareLoad(initPromise.then(() => {
      exportModule = __mfReadSharedCache(__mfModuleCache.share, { "canonical": "default:vue", "aliases": ["vue"] });
      if (exportModule !== void 0) {
        __mfApplyLazyShareExports(exportModule);
        return;
      }
      return __vitePreload(() => import('./_virtual_mf___mfe_internal__AiPetPlugin__mf_owner__169972744590031__prebuild__vue__prebuild__-BHOnsgFW.js'),true?[]:void 0).then((mod) => {
        exportModule = __mfNormalizeShareModule(mod);
        __mfWriteSharedCache(__mfModuleCache.share, { "canonical": "default:vue", "aliases": ["vue"] }, exportModule, "AiPetPlugin");
      });
    }));
  }
} else {
  __mfApplyLazyShareExports(exportModule);
}

export { __mf_162 as A, __mf_93 as B, __mf_58 as C, __mf_118 as D, __mf_84 as E, __mf_104 as F, __mf_31 as G, __mf_43 as H, __mf_32 as I, __mf_119 as J, __mf_132 as _, __mf_83 as a, __mf_60 as b, __mf_61 as c, __mf_45 as d, __mf_140 as e, __mf_91 as f, __mf_166 as g, __mf_90 as h, __mf_160 as i, __mf_101 as j, __mf_153 as k, __mf_112 as l, __mf_134 as m, __mf_106 as n, __mf_161 as o, __mf_46 as p, __mf_48 as q, __mf_136 as r, __mf_80 as s, __mf_53 as t, __mf_37 as u, __mf_50 as v, __mf_51 as w, __mf_55 as x, __mf_40 as y, __mf_44 as z };
