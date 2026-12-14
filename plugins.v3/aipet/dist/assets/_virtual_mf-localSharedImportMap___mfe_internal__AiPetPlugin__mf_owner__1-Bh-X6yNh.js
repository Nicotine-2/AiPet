const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/_virtual_mf___mfe_internal__AiPetPlugin__mf_owner__6324910353405__prebuild__vuetify_mf_1_styles__prebuild__-jeKpFReK.css"])))=>i.map(i=>d[i]);
import { _ as __vitePreload } from './vite-preload-helper-BelkbqnE.js';
import './index-B1nV1cVU.js';
import './index-BB_rYZ9i.js';

const __mfNormalizeRuntimeShare = (mod) => {
            let current = mod;
            for (let i = 0; i < 5; i++) {
              const defaultExport = current?.default;
              if (!defaultExport || typeof defaultExport !== "object" || Object.keys(defaultExport).length === 0) break;
              // Only unwrap plain CJS namespaces; spreading a class instance would drop its prototype.
              const proto = Object.getPrototypeOf(defaultExport);
              if (proto !== null && proto !== Object.prototype) break;
              const namedValues = Object.keys(current).filter((key) => key !== "default").map((key) => current[key]);
              if (namedValues.length > 0 && namedValues.some((value) => value !== undefined)) break;
              current = defaultExport;
            }
            return current;
          };
    
    const importMap = {
      
        "vue": async () => {
          let pkg = await __vitePreload(() => import('./_virtual_mf___mfe_internal__AiPetPlugin__mf_owner__6324910353405__prebuild__vue__prebuild__-CVsjzBOw.js'),true?[]:void 0);
            return pkg;
        }
      ,
        "vuetify/styles": async () => {
          let pkg = await __vitePreload(() => import('./_virtual_mf___mfe_internal__AiPetPlugin__mf_owner__6324910353405__prebuild__vuetify_mf_1_styles__prebuild__-7DKoW9F5.js'),true?__vite__mapDeps([0]):void 0);
            return pkg;
        }
      ,
        "vuetify": async () => {
          let pkg = await __vitePreload(() => import('./_virtual_mf___mfe_internal__AiPetPlugin__mf_owner__6324910353405__prebuild__vuetify__prebuild__-5YvyBqod.js'),true?[]:void 0);
            return pkg;
        }
      
    };
      const usedShared = {
      
          "vue": {
            name: "vue",
            version: "3.5.47",
            scope: ["default"],
            loaded: false,
            materialize: true,
            eager: false,
            from: "AiPetPlugin",
            canLiveRebind: true,
            get () {
              // A webpack consumer built with eager: true calls get() synchronously and needs the
              // factory, not a promise: once the module is loaded, hand the same factory back directly,
              // and while it is loading hand every caller the same pending promise.
              const share = usedShared["vue"];
              if (share.lib) return share.lib
              if (share.loading) return share.loading
              share.loading = (async () => {
                try {
                  const {"vue": pkgDynamicImport} = importMap;
                  const res = await pkgDynamicImport();
                  const exportModule = false && "vue" === "react"
                    ? (res?.default ?? res)
                    : __mfNormalizeRuntimeShare({...res});
                  // All npm packages pre-built by vite will be converted to esm
                  if (exportModule.__esModule !== true) {
                    Object.defineProperty(exportModule, "__esModule", {
                      value: true,
                      enumerable: false
                    });
                  }
                  share.lib = function () {
                    return exportModule
                  };
                  share.loaded = true;
                  return share.lib
                } finally {
                  // A failed import must not pin the rejection: the next get() retries
                  share.loading = undefined;
                }
              })();
              return share.loading
            },
            shareConfig: {
              singleton: true,
              requiredVersion: false,
              strictVersion: false,
              eager: false,
              
              
              
            },
            
          }
        ,
          "vuetify/styles": {
            name: "vuetify/styles",
            version: "3.13.8",
            scope: ["default"],
            loaded: false,
            materialize: false,
            eager: false,
            from: "AiPetPlugin",
            canLiveRebind: true,
            get () {
              // A webpack consumer built with eager: true calls get() synchronously and needs the
              // factory, not a promise: once the module is loaded, hand the same factory back directly,
              // and while it is loading hand every caller the same pending promise.
              const share = usedShared["vuetify/styles"];
              if (share.lib) return share.lib
              if (share.loading) return share.loading
              share.loading = (async () => {
                try {
                  const {"vuetify/styles": pkgDynamicImport} = importMap;
                  const res = await pkgDynamicImport();
                  const exportModule = false && "vuetify/styles" === "react"
                    ? (res?.default ?? res)
                    : __mfNormalizeRuntimeShare({...res});
                  // All npm packages pre-built by vite will be converted to esm
                  if (exportModule.__esModule !== true) {
                    Object.defineProperty(exportModule, "__esModule", {
                      value: true,
                      enumerable: false
                    });
                  }
                  share.lib = function () {
                    return exportModule
                  };
                  share.loaded = true;
                  return share.lib
                } finally {
                  // A failed import must not pin the rejection: the next get() retries
                  share.loading = undefined;
                }
              })();
              return share.loading
            },
            shareConfig: {
              singleton: true,
              requiredVersion: false,
              strictVersion: false,
              eager: false,
              
              
              
            },
            
          }
        ,
          "vuetify": {
            name: "vuetify",
            version: "3.13.8",
            scope: ["default"],
            loaded: false,
            materialize: false,
            eager: false,
            from: "AiPetPlugin",
            canLiveRebind: true,
            get () {
              // A webpack consumer built with eager: true calls get() synchronously and needs the
              // factory, not a promise: once the module is loaded, hand the same factory back directly,
              // and while it is loading hand every caller the same pending promise.
              const share = usedShared["vuetify"];
              if (share.lib) return share.lib
              if (share.loading) return share.loading
              share.loading = (async () => {
                try {
                  const {"vuetify": pkgDynamicImport} = importMap;
                  const res = await pkgDynamicImport();
                  const exportModule = false && "vuetify" === "react"
                    ? (res?.default ?? res)
                    : __mfNormalizeRuntimeShare({...res});
                  // All npm packages pre-built by vite will be converted to esm
                  if (exportModule.__esModule !== true) {
                    Object.defineProperty(exportModule, "__esModule", {
                      value: true,
                      enumerable: false
                    });
                  }
                  share.lib = function () {
                    return exportModule
                  };
                  share.loaded = true;
                  return share.lib
                } finally {
                  // A failed import must not pin the rejection: the next get() retries
                  share.loading = undefined;
                }
              })();
              return share.loading
            },
            shareConfig: {
              singleton: true,
              requiredVersion: false,
              strictVersion: false,
              eager: false,
              
              
              
            },
            
          }
        
    };
      const usedRemotes = [
      ];
      // Ordered here, not in hostInit: this module is generated after the build has resolved
      // every share, alias-only ones included (#1630).
      const shareBatches = [["vue"],["vuetify/styles"],["vuetify"]];

export { shareBatches, usedRemotes, usedShared };
