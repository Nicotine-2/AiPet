import { h as __mf_160, i as __mf_101, j as __mf_153, k as __mf_112, l as __mf_134, m as __mf_106, n as __mf_161, o as __mf_46, p as __mf_48, q as __mf_136, r as __mf_80, s as __mf_53, t as __mf_37, u as __mf_50, v as __mf_51, w as __mf_55, x as __mf_40, y as __mf_44, e as __mf_45, z as __mf_162, A as __mf_93, B as __mf_91, C as __mf_58, D as __mf_118, c as __mf_84, E as __mf_104, F as __mf_31, G as __mf_43, H as __mf_32, I as __mf_119 } from './_virtual_mf___mfe_internal__AiPetPlugin__mf_owner__169972744590031__loadShare__shared-f3kUQNS-.js';

// Utilities
function consoleWarn(message) {
  __mf_160(`Vuetify: ${message}`);
}
function consoleError(message) {
  __mf_160(`Vuetify error: ${message}`);
}
function deprecate(original, replacement) {
  replacement = Array.isArray(replacement) ? replacement.slice(0, -1).map(s => `'${s}'`).join(', ') + ` or '${replacement.at(-1)}'` : `'${replacement}'`;
  __mf_160(`[Vuetify UPGRADE] '${original}' is deprecated, use ${replacement} instead.`);
}

//#region src/constants/globals.ts
const IN_BROWSER$1 = typeof window !== "undefined";
const SUPPORTS_MATCH_MEDIA$1 = IN_BROWSER$1 && "matchMedia" in window && typeof window.matchMedia === "function";
/* v8 ignore next -- build-time constant, __DEV__ short-circuits in tests */
const __LOGGER_ENABLED__ = typeof (process.env.NODE_ENV !== "production") !== "undefined" && process.env.NODE_ENV !== "production" || typeof process.env.VITE_LOGGER_ENABLED !== "undefined" && process.env.VITE_LOGGER_ENABLED === "true";

//#region src/utilities/instance.ts
const SETTER_KEY = "__VUE_INSTANCE_SETTERS__";
let seen = null;
function onInstance(value) {
	seen = /* @__PURE__ */ isNullOrUndefined(value) ? null : value;
}
function subscribe() {
	const holders = globalThis[SETTER_KEY];
	if (!/* @__PURE__ */ isArray(holders)) return;
	holders.push(onInstance);
}
subscribe();
function getInstanceCompat() {
	if (!/* @__PURE__ */ isNull(seen)) return seen;
	return __mf_101();
}
/* #__NO_SIDE_EFFECTS__ */
function instanceExists() {
	return !/* @__PURE__ */ isNull(getInstanceCompat());
}

//#region src/utilities/helpers.ts
/**
* @module utilities/helpers
*
* @remarks
* Collection of utility functions for type checking, object manipulation,
* and common transformations. All exports are tree-shakeable.
*/
/**
* Checks if a value is a function
*
* @param item The value to check
* @returns True if the value is a function
*
* @example
* ```ts
* isFunction(() => {})  // true
* isFunction('string')  // false
* ```
*/
/* #__NO_SIDE_EFFECTS__ */
function isFunction(item) {
	return typeof item === "function";
}
/**
* Checks if a value is a string
*
* @param item The value to check
* @returns True if the value is a string
*
* @example
* ```ts
* isString('hello')  // true
* isString(123)      // false
* ```
*/
/* #__NO_SIDE_EFFECTS__ */
function isString(item) {
	return typeof item === "string";
}
/**
* Checks if a value is a number
*
* @param item The value to check
* @returns True if the value is a number (including NaN)
*
* @example
* ```ts
* isNumber(123)       // true
* isNumber(NaN)       // true
* isNumber('123')     // false
* ```
*
* @see {@link isNaN} to check for NaN specifically
*/
/* #__NO_SIDE_EFFECTS__ */
function isNumber(item) {
	return typeof item === "number";
}
/**
* Checks if a value is a plain object (excludes null and arrays)
*
* @param item The value to check
* @returns True if the value is a plain object
*
* @remarks
* Returns false for null and arrays, even though `typeof null === 'object'`
* and `typeof [] === 'object'` in JavaScript.
*
* `Record<string, any>` is load-bearing: TypeScript does not grant interfaces
* an implicit index signature, so `Record<string, unknown>` destroys known
* property types on interface-typed values and fails to subtract
* `Record<string, any>` members in the negative branch.
*
* @example
* ```ts
* isObject({})        // true
* isObject({ a: 1 })  // true
* isObject(null)      // false
* isObject([])        // false
* ```
*
* @see {@link isArray} to check for arrays
* @see {@link isNull} to check for null
*/
/* #__NO_SIDE_EFFECTS__ */
function isObject(item) {
	return typeof item === "object" && item !== null && !Array.isArray(item);
}
/**
* Checks if a value is an array
*
* @param item The value to check
* @returns True if the value is an array
*
* @example
* ```ts
* isArray([])        // true
* isArray([1, 2, 3]) // true
* isArray('string')  // false
* ```
*
* @remarks The guard keeps whichever array constituents the input already had —
* element types, tuple arity and `readonly` all survive, and the `else` branch
* drops exactly those constituents. Three branches, in order:
*
* 1. `0 extends (1 & T)` detects an `any` input and yields `T[]` (`any[]`),
*    matching `Array.isArray` so callback parameters stay contextually typed.
* 2. Nothing array-shaped to extract (an `unknown` value, say) falls back to
*    `unknown[]`, reproducing the previous narrowing so mutation and assignment
*    to `unknown[]` keep compiling.
* 3. Otherwise the array constituents of `T` pass through untouched.
*
* `NoInfer<T[]>` widens the parameter just enough for TypeScript to accept the
* first branch (a predicate must be assignable to its parameter's type) without
* letting an array argument capture the inference site.
*/
/* #__NO_SIDE_EFFECTS__ */
function isArray(item) {
	return Array.isArray(item);
}
/**
* Checks if a value is a DOM Element
*
* @param item The value to check
* @returns True if the value is a DOM Element
*
* @example
* ```ts
* isElement(document.body) // true
* isElement('string')      // false
* isElement(null)          // false
* ```
*/
/* #__NO_SIDE_EFFECTS__ */
function isElement(item) {
	return typeof Element !== "undefined" && item instanceof Element;
}
/**
* Checks if a value is null
*
* @param item The value to check
* @returns True if the value is null
*
* @example
* ```ts
* isNull(null)      // true
* isNull(undefined) // false
* ```
*
* @see {@link isUndefined} to check for undefined
* @see {@link isNullOrUndefined} to check for either
*/
/* #__NO_SIDE_EFFECTS__ */
function isNull(item) {
	return item === null;
}
/**
* Checks if a value is null or undefined
*
* @param item The value to check
* @returns True if the value is null or undefined
*
* @remarks
* Uses loose equality (`== null`) which matches both null and undefined.
*
* @example
* ```ts
* isNullOrUndefined(null)      // true
* isNullOrUndefined(undefined) // true
* isNullOrUndefined(0)         // false
* isNullOrUndefined('')        // false
* ```
*
* @see {@link isNull} to check for null only
* @see {@link isUndefined} to check for undefined only
*/
/* #__NO_SIDE_EFFECTS__ */
function isNullOrUndefined(item) {
	return item == null;
}
/**
* Checks if a value is undefined
*
* @param item The value to check
* @returns True if the value is undefined
*
* @example
* ```ts
* isUndefined(undefined) // true
* isUndefined(null)      // false
* ```
*
* @see {@link isNull} to check for null
* @see {@link isNullOrUndefined} to check for either
*/
/* #__NO_SIDE_EFFECTS__ */
function isUndefined(item) {
	return item === void 0;
}
/**
* Checks if a value is a symbol
*
* @param item The value to check
* @returns True if the value is a symbol
*
* @example
* ```ts
* isSymbol(Symbol('test')) // true
* isSymbol('symbol')       // false
* ```
*/
/* #__NO_SIDE_EFFECTS__ */
function isSymbol(item) {
	return typeof item === "symbol";
}
const UNSAFE_KEYS = /* @__PURE__ */ new Set([
	"__proto__",
	"constructor",
	"prototype"
]);
function isPlainObject$1(value) {
	if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
	const proto = Object.getPrototypeOf(value);
	return proto === Object.prototype || proto === null;
}
/**
* Deeply merges source objects into a target object, returning a new object
*
* @param target The base object to merge into
* @param sources One or more source objects to merge from
* @returns A new merged object (inputs are not mutated)
*
* @remarks
* - Creates and returns a new object — inputs are never mutated
* - Nested objects are recursively merged
* - Arrays are replaced, not merged
* - Primitives from sources overwrite target values
*
* @example
* ```ts
* const target = { a: 1, b: { c: 2 } }
* const result = mergeDeep(target, { b: { d: 3 } })
* // result is { a: 1, b: { c: 2, d: 3 } }
* // target is unchanged
*
* // Multiple sources
* mergeDeep({}, { a: 1 }, { b: 2 }) // { a: 1, b: 2 }
*
* // Arrays are replaced
* mergeDeep({ arr: [1, 2] }, { arr: [3] }) // { arr: [3] }
* ```
*/
/* #__NO_SIDE_EFFECTS__ */
function mergeDeep$1(target, ...sources) {
	const out = {};
	for (const key in target) if (Object.hasOwn(target, key)) out[key] = target[key];
	for (const source of sources) {
		if (!/* @__PURE__ */ isObject(source)) continue;
		for (const key in source) {
			if (UNSAFE_KEYS.has(key)) continue;
			if (!Object.hasOwn(source, key)) continue;
			const sourceValue = source[key];
			if (/* @__PURE__ */ isUndefined(sourceValue)) continue;
			const targetValue = out[key];
			out[key] = isPlainObject$1(sourceValue) && isPlainObject$1(targetValue) ? /* @__PURE__ */ mergeDeep$1(targetValue, sourceValue) : sourceValue;
		}
	}
	return out;
}
let idCounter = 0;
/**
* Generates a unique ID, using Vue's useId when in component context
*
* @returns A unique string ID
*
* @remarks
* - In component setup/lifecycle: Uses Vue's `useId()` for SSR-safe hydration
* - Outside components: Falls back to sequential counter (`v0-0`, `v0-1`, ...)
* - Vapor mode compatible
* - IDs are sequential and predictable — intended for DOM `id`/ARIA wiring only.
*   Never use them as security tokens (CSRF tokens, session ids, capabilities).
*
* @example
* ```ts
* // In component setup - SSR safe
* const id = useId() // 'v:0', 'v:1', etc. (Vue's format)
*
* // Outside component - counter fallback
* const id = useId() // 'v0-0', 'v0-1', etc.
* ```
*/
/* #__NO_SIDE_EFFECTS__ */
function useId$1() {
	if (/* @__PURE__ */ instanceExists()) return __mf_153();
	if (typeof (process.env.NODE_ENV !== "production") !== "undefined" && process.env.NODE_ENV !== "production" && !IN_BROWSER$1) console.warn("[v0 warn] useId() called outside component context during SSR. Provide explicit ID to avoid hydration mismatch.");
	return `v0-${idCounter++}`;
}
/**
* Clamps a value between a minimum and maximum
*
* @param value The value to clamp
* @param min The minimum value (default: 0)
* @param max The maximum value (default: 1)
* @returns The clamped value
*
* @example
* ```ts
* clamp(5, 0, 10)  // 5
* clamp(-5, 0, 10) // 0
* clamp(15, 0, 10) // 10
* ```
*/
/* #__NO_SIDE_EFFECTS__ */
function clamp$1(value, min = 0, max = 1) {
	if (!Number.isFinite(value)) return min;
	return Math.max(min, Math.min(max, value));
}
/**
* Creates an array of sequential numbers
*
* @param length The length of the array to create
* @param start The starting index (default: 0)
* @returns An array of sequential numbers
*
* @example
* ```ts
* range(3)     // [0, 1, 2]
* range(3, 1)  // [1, 2, 3]
* range(5, 10) // [10, 11, 12, 13, 14]
* range(0)     // []
* ```
*/
/* #__NO_SIDE_EFFECTS__ */
function range(length, start = 0) {
	return Array.from({ length }, (_, index) => start + index);
}
/**
* Resolves an iterable of IDs to their items via a getter,
* filtering out any that return undefined.
*
* @internal
*/
/* #__NO_SIDE_EFFECTS__ */
function resolveIds(ids, getter) {
	const result = [];
	for (const id of ids) {
		const item = getter(id);
		if (!/* @__PURE__ */ isUndefined(item)) result.push(item);
	}
	return result;
}

//#region src/utilities/errors.ts
/**
* @module utilities/errors
*
* @remarks
* Structured error class thrown by v0 internals. Pattern modeled on
* tRPC's `TRPCError` and Node's built-in `Error` codes — `code` is a
* top-level discriminant field on the error, *not* a payload nested
* inside `Error.cause`. `cause` stays reserved for wrapping the
* genuine upstream error so error trackers (Sentry's `LinkedErrors`,
* Datadog RUM, Rollbar) render the chain correctly.
*
* @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/cause
* @see https://nodejs.org/api/errors.html#nodejs-error-codes
* @see https://trpc.io/docs/server/error-handling
* @see https://docs.sentry.io/platforms/javascript/configuration/integrations/linkederrors/
*/
/**
* Structured error thrown by v0 internals.
*
* @remarks
* Carries a stable {@link V0ErrorCode} discriminant on `code` so
* consumers, devtools panels, and error trackers can identify the
* error without parsing the message string. Domain context lives in
* top-level fields per code (`key` for `V0_CONTEXT_MISSING`, `plugin`
* for `V0_PLUGIN_MISSING`), populated from a {@link V0ErrorDetails}
* argument and merged onto the instance at construction time.
*
* `cause` is forwarded to `Error`'s standard `ErrorOptions.cause` slot
* and is intended to carry a wrapped upstream error, not metadata.
*
* Prefer {@link isV0Error} over manual `instanceof` checks at the
* narrowing site — the guard intersects the instance type with the
* matching {@link V0ErrorDetails} arm, so per-code fields are typed.
*
* @example Author site
* ```ts
* throw new V0Error('Context not found.', { code: 'V0_CONTEXT_MISSING', key })
* ```
*
* @example Author site with upstream wrap
* ```ts
* try {
*   JSON.parse(raw)
* } catch (err) {
*   throw new V0Error('Failed to hydrate registry.', {
*     code: 'V0_CONTEXT_MISSING',
*     key: 'v0:registry',
*     cause: err,
*   })
* }
* ```
*
* @example Consumer site
* ```ts
* try {
*   useContext(myKey)
* } catch (err) {
*   if (isV0Error(err, 'V0_CONTEXT_MISSING')) {
*     console.log(err.key)
*   }
* }
* ```
*/
var V0Error = class extends Error {
	name = "V0Error";
	code;
	key;
	plugin;
	palette;
	seed;
	variant;
	adapter;
	prefix;
	value;
	constructor(message, details) {
		const { cause, ...rest } = details;
		super(message, /* @__PURE__ */ isUndefined(cause) ? void 0 : { cause });
		this.code = details.code;
		for (const [key, value] of Object.entries(rest)) {
			if (UNSAFE_KEYS.has(key)) continue;
			this[key] = value;
		}
	}
};

//#region src/composables/createContext/index.ts
/**
* @module createContext
*
* @see https://0.vuetifyjs.com/composables/foundation/create-context
*
* @remarks
* Factory for creating type-safe Vue dependency injection contexts.
*
* Provides a wrapper around Vue's provide/inject that throws errors when context is not found,
* eliminating silent failures and improving developer experience. Supports both app-level and
* component-level provision.
*
* Supports two modes:
* - **Static key**: `createContext('my-key')` - key is fixed at creation time
* - **Dynamic key**: `createContext()` or `createContext({ suffix: 'item' })` - key provided at runtime
*
* @example
* ```ts
* import { createContext } from '@vuetify/v0'
*
* const [useTheme, provideTheme] = createContext<{ dark: boolean }>('theme')
*
* provideTheme({ dark: true })
* const theme = useTheme()
* ```
*/
/**
* Injects a context provided by an ancestor component.
*
* @param key The key of the context to inject.
* @param defaultValue Optional default value if context is not found.
* @template Z The type of the context.
* @returns The injected context.
* @throws An error if the context is not found and no default is provided.
*
* @see https://vuejs.org/api/composition-api-dependency-injection.html#inject
* @see https://0.vuetifyjs.com/composables/foundation/create-context
*
* @example
* ```ts
* // Without default value
* const context = useContext<MyContext>('my-context')
*
* // With default value
* const context = useContext<MyContext>('my-context', defaultContext)
* ```
*/
function useContext(key, defaultValue) {
	const context = __mf_112(key, defaultValue);
	if (/* @__PURE__ */ isUndefined(context)) throw new V0Error(`Context "${String(key)}" not found. Ensure it's provided by an ancestor.`, {
		code: "V0_CONTEXT_MISSING",
		key
	});
	return context;
}
/**
* Provides a context to all descendant components.
*
* @param key The key of the context to provide.
* @param context The context to provide.
* @param app Optional Vue app instance to provide the context at app level instead of component level.
* @template Z The type of the context.
* @returns The provided context.
*
* @remarks
* When `app` parameter is provided, the context is made available to all components in the app.
* When omitted, the context is provided at the current component level and available to descendants only.
*
* @see https://vuejs.org/api/composition-api-dependency-injection.html#provide
* @see https://0.vuetifyjs.com/composables/foundation/create-context
*
* @example
* ```ts
* // Component-level provision
* provideContext<MyContext>('my-context', context)
*
* // App-level provision (typically used in plugins)
* const app = createApp()
* provideContext<MyContext>('my-context', context, app)
* ```
*/
function provideContext(key, context, app) {
	if (app) app.provide(key, context);
	else __mf_134(key, context);
	return context;
}
function createContext(keyOrOptions, defaultValue) {
	if (/* @__PURE__ */ isString(keyOrOptions) || /* @__PURE__ */ isSymbol(keyOrOptions)) {
		if (process.env.NODE_ENV !== "production" && /* @__PURE__ */ isString(keyOrOptions) && !keyOrOptions.includes(":")) console.warn(`[v0:context] String key "${keyOrOptions}" has no namespace separator. Use "namespace:key" format (e.g. "v0:theme") to prevent collisions.`);
		const _key = keyOrOptions;
		function _provideContext(context, app) {
			return provideContext(_key, context, app);
		}
		function _useContext() {
			return useContext(_key, defaultValue);
		}
		return [_useContext, _provideContext];
	}
	const suffix = /* @__PURE__ */ isObject(keyOrOptions) ? keyOrOptions.suffix : void 0;
	function _provideContext(key, context, app) {
		return provideContext(suffix ? `${key}:${suffix}` : key, context, app);
	}
	function _useContext(key, defaultValue) {
		return useContext(suffix ? `${key}:${suffix}` : key, defaultValue);
	}
	return [_useContext, _provideContext];
}

//#region src/composables/createTrinity/index.ts
/**
* @module createTrinity
*
* @see https://0.vuetifyjs.com/composables/foundation/create-trinity
*
* @remarks
* Factory for creating the trinity pattern tuple used throughout the codebase.
*
* The trinity pattern returns a readonly tuple of [useContext, provideContext, defaultContext],
* enabling flexible dependency injection with sensible defaults. This pattern is fundamental
* to all registry-based composables.
*
* @example
* ```ts
* import { createTrinity } from '@vuetify/v0'
*
* const [useMyContext, provideMyContext, defaultContext] =
*   createTrinity('my-context', { foo: 'bar' })
* ```
*/
function createTrinity(keyOrUseContext, provideContextOrContext, maybeContext) {
	if (/* @__PURE__ */ isString(keyOrUseContext)) {
		const [useContext, provideContext] = createContext(keyOrUseContext);
		const context = provideContextOrContext;
		return [
			useContext,
			(_context = context, app) => provideContext(_context, app),
			context
		];
	}
	const provideContext = provideContextOrContext;
	const context = maybeContext;
	return [
		keyOrUseContext,
		(_context = context, app) => provideContext(_context, app),
		context
	];
}

//#region src/composables/createPlugin/index.ts
/**
* @module createPlugin
*
* @see https://vuejs.org/guide/reusability/plugins.html
* @see https://0.vuetifyjs.com/composables/foundation/create-plugin
*
* @remarks
* Factory for creating Vue plugins with proper context provision.
*
* Wraps the provide function in app.runWithContext() to ensure proper execution context,
* allowing plugins to safely provide dependency injection contexts at the application level.
*
* Also exports `createPluginContext` — a higher-level factory that generates the standard
* context/plugin/consumer triple for plugin composables, eliminating boilerplate.
* Supports `persist()` / `restore()` lifecycle hooks for saving and rehydrating plugin state.
*
* In development, plugins that pass `devtools: true` appear under a single "v0"
* inspector in Vue DevTools. Default is off — opt in per plugin.
*
* @example
* ```ts
* import { createPlugin } from '@vuetify/v0'
*
* const plugin = createPlugin({
*   namespace: 'v0:my-plugin',
*   provide: app => app.provide('my-key', { greet: () => 'hello' }),
* })
* // app.use(plugin)
* ```
*/
const INSTALLED = Symbol.for("v0:installed-plugins");
function getInstalled(app) {
	const ctx = app._context;
	return ctx[INSTALLED] ??= /* @__PURE__ */ new Map();
}
/**
* Attach a plugin context to the DevTools inspector record for `namespace`.
*
* `createPluginContext` calls this after provide. Plugins that wrap
* `createPlugin` directly (stack, date) must call it from `provide`.
*
* @param app The Vue app the plugin was installed on.
* @param namespace The plugin namespace, e.g. `'v0:stack'`.
* @param context The live plugin context to show in the inspector.
*
* @example
* ```ts
* return createPlugin({
*   namespace,
*   provide: app => {
*     provideStackContext(context, app)
*     bindPluginContext(app, namespace, context)
*   },
* })
* ```
*/
function bindPluginContext(app, namespace, context) {
	const record = getInstalled(app).get(namespace);
	if (record) record.context = context;
}
function notifyDevtools(app) {
	/* v8 ignore next -- __DEV__ is a build-time constant; production short-circuits */
	if (/* @__PURE__ */ isUndefined(process.env.NODE_ENV !== "production") || !(process.env.NODE_ENV !== "production") || !IN_BROWSER$1) return;
	import('./devtools-B6ZezOVN.js').then((mod) => mod.sync(app, getInstalled(app)));
}
/**
* Creates a new Vue plugin.
*
* @param options The plugin options.
* @returns A new Vue plugin.
*
* @see https://0.vuetifyjs.com/composables/foundation/create-plugin
*
* @example
* ```ts
* export const [useContext, provideContext] = createContext<MyContext>('my-plugin')
*
* const context = {}
*
* export const MyPlugin = createPlugin({
*   namespace: 'my-plugin',
*   provide: (app) => {
*     provideContext(context, app)
*   },
*   setup: (app) => {
*     // Optional setup logic
*   },
* })
*/
function createPlugin(options) {
	return { install(app) {
		app.runWithContext(() => {
			const installed = getInstalled(app);
			if (installed.has(options.namespace)) return;
			installed.set(options.namespace, {
				namespace: options.namespace,
				devtools: options.devtools === true,
				inspect: options.inspect
			});
			options.provide(app);
			options.setup?.(app);
			if (options.devtools) notifyDevtools(app);
		});
	} };
}
function deriveKey(namespace) {
	return namespace.startsWith("v0:") ? namespace.slice(3) : namespace;
}
function getPersistedStorage() {
	return useContext("v0:storage");
}
function createPluginContext(defaultNamespace, factory, config) {
	function createXContext(_options = {}) {
		const { namespace = defaultNamespace, persist: _persist, devtools: _devtools, ...options } = _options;
		const context = factory(options);
		return createTrinity(namespace, context);
	}
	function createXPlugin(_options = {}) {
		const { namespace = defaultNamespace, persist: shouldPersist, devtools, ...options } = _options;
		const enabled = devtools ?? config?.devtools ?? false;
		const inspect = config?.inspect;
		let context;
		return createPlugin({
			namespace,
			devtools: enabled,
			inspect: inspect ? (context) => inspect(context) : void 0,
			provide: (app) => {
				const [, provide, ctx] = createXContext({
					...options,
					namespace
				});
				context = ctx;
				provide(context, app);
				bindPluginContext(app, namespace, context);
				if (shouldPersist && config?.restore) {
					const storage = getPersistedStorage();
					const key = deriveKey(namespace);
					const saved = storage.get(key);
					if (!/* @__PURE__ */ isNullOrUndefined(saved.value)) config.restore(context, saved.value);
				}
			},
			setup: config?.setup || shouldPersist ? (app) => {
				const ctx = context;
				config?.setup?.(ctx, app, options);
				if (shouldPersist && config?.persist) {
					const storage = getPersistedStorage();
					const key = deriveKey(namespace);
					const stored = storage.get(key);
					const stop = __mf_161(() => config.persist(ctx), (val) => {
						stored.value = val;
					});
					app.onUnmount(stop);
				}
			} : void 0
		});
	}
	function useX(namespace = defaultNamespace) {
		if (config?.fallback) {
			if (!__mf_106()) return config.fallback(namespace);
			const provided = __mf_112(namespace, void 0);
			if (!/* @__PURE__ */ isUndefined(provided)) return provided;
			return config.fallback(namespace);
		}
		return useContext(namespace);
	}
	return [
		createXContext,
		createXPlugin,
		useX
	];
}

//#region src/composables/useLogger/adapters/adapter.ts
var LoggerAdapter = class {};

//#region src/composables/useLogger/adapters/v0.ts
/**
* V0 logger adapter implementation
*
* This adapter provides console-based logging with proper formatting,
* color coding, timestamps, and log level filtering for development
* and production environments.
*/
var V0LoggerAdapter = class extends LoggerAdapter {
	prefix;
	colors;
	timestamps;
	constructor(options = {}) {
		super();
		this.prefix = options.prefix || "v0";
		this.colors = options.colors !== false;
		this.timestamps = options.timestamps !== false;
	}
	debug(message, ...args) {
		this.log("debug", "debug", message, ...args);
	}
	info(message, ...args) {
		this.log("info", "info", message, ...args);
	}
	warn(message, ...args) {
		this.log("warn", "warn", message, ...args);
	}
	error(message, ...args) {
		this.log("error", "error", message, ...args);
	}
	trace(message, ...args) {
		this.log("trace", "trace", message, ...args);
	}
	fatal(message, ...args) {
		this.log("fatal", "error", message, ...args);
	}
	format(level, message, ...args) {
		return [[
			this.timestamps ? this.timestamp() : "",
			`[${this.prefix} ${level.toLowerCase()}]`,
			message
		].filter(Boolean).join(" "), ...args];
	}
	timestamp() {
		if (!IN_BROWSER$1) return (/* @__PURE__ */ new Date()).toISOString();
		/* v8 ignore next -- defensive fallback, toTimeString always returns valid format */
		return (/* @__PURE__ */ new Date()).toTimeString().split(" ")[0] ?? "";
	}
	style(level) {
		if (!this.colors || !IN_BROWSER$1) return "";
		/* v8 ignore next -- LogLevel union is exhaustive */
		return {
			trace: "color: #64748b",
			debug: "color: #3b82f6",
			info: "color: #10b981",
			warn: "color: #f59e0b",
			error: "color: #ef4444",
			fatal: "color: #dc2626; font-weight: bold",
			silent: ""
		}[level] || "";
	}
	log(level, method, message, ...args) {
		const [formattedMessage, ...restArgs] = this.format(level, message, ...args);
		const style = this.style(level);
		if (IN_BROWSER$1 && style && /* @__PURE__ */ isFunction(console[method])) console[method](`%c${formattedMessage}`, style, ...restArgs);
		else if (/* @__PURE__ */ isFunction(console[method])) console[method](formattedMessage, ...restArgs);
	}
};

//#region src/composables/useLogger/index.ts
/**
* @module useLogger
*
* @see https://0.vuetifyjs.com/composables/plugins/use-logger
*
* @remarks
* Logging composable with adapter pattern supporting console, consola, and pino.
*
* Key features:
* - Multiple log levels (trace, debug, info, warn, error, fatal)
* - Adapter pattern for console/consola/pino integration
* - Enable/disable logging
* - Fallback logger for undefined loggers
* - Context logging support
*
* Uses adapter pattern to abstract logging implementation.
*
* @example
* ```ts
* import { useLogger } from '@vuetify/v0'
*
* const logger = useLogger()
* logger.info('hello')
* logger.warn('careful')
* ```
*/
/**
* Creates a new logger instance.
*
* @param options The options for the logger instance.
* @returns A new logger instance.
*
* @see https://0.vuetifyjs.com/composables/plugins/use-logger
*
* @example
* ```ts
* import { createLogger } from '@vuetify/v0'
*
* const logger = createLogger({
*   level: 'debug',
*   prefix: '[MyApp]',
* })
*
* logger.info('This is an info message')
* logger.debug('This is a debug message')
* logger.error('This is an error message')
* logger.level('debug')
* logger.debug('This debug message will now be logged')
* ```
*/
function createLogger(options = {}) {
	const { adapter = new V0LoggerAdapter({ prefix: options.prefix }), level: initialLevel = "info", enabled: initialEnabled = __LOGGER_ENABLED__ } = options;
	let currentLevel = initialLevel;
	let isEnabled = initialEnabled;
	function value(level) {
		return {
			trace: 0,
			debug: 1,
			info: 2,
			warn: 3,
			error: 4,
			fatal: 5,
			silent: 6
		}[level] ?? 2;
	}
	function can(level) {
		if (!isEnabled) return false;
		return value(level) >= value(currentLevel);
	}
	function format(message) {
		return message;
	}
	function debug(message, ...args) {
		if (can("debug")) adapter.debug(format(message), ...args);
	}
	function info(message, ...args) {
		if (can("info")) adapter.info(format(message), ...args);
	}
	function warn(message, ...args) {
		if (can("warn")) adapter.warn(format(message), ...args);
	}
	function error(message, ...args) {
		if (can("error")) adapter.error(format(message), ...args);
	}
	function trace(message, ...args) {
		if (can("trace")) adapter.trace?.(format(message), ...args);
	}
	function fatal(message, ...args) {
		if (can("fatal")) adapter.fatal?.(format(message), ...args);
	}
	function level(newLevel) {
		currentLevel = newLevel;
	}
	function current() {
		return currentLevel;
	}
	function enabled() {
		return isEnabled;
	}
	function enable() {
		isEnabled = true;
	}
	function disable() {
		isEnabled = false;
	}
	return {
		debug,
		info,
		warn,
		error,
		trace,
		fatal,
		level,
		current,
		enabled,
		enable,
		disable,
		adapter
	};
}
const NAMESPACE = "v0:logger";
function createFallbackLogger(namespace = NAMESPACE) {
	function format(message, type) {
		return `[${namespace} ${type}] ${message}`;
	}
	return {
		debug: (message, ...args) => console.debug(format(message, "debug"), ...args),
		info: (message, ...args) => console.info(format(message, "info"), ...args),
		warn: (message, ...args) => console.warn(format(message, "warn"), ...args),
		error: (message, ...args) => console.error(format(message, "error"), ...args),
		trace: (message, ...args) => console.trace(format(message, "trace"), ...args),
		fatal: (message, ...args) => console.error(format(message, "fatal"), ...args),
		level: () => {},
		current: () => "info",
		enabled: () => true,
		enable: () => {},
		disable: () => {},
		adapter: new V0LoggerAdapter({ prefix: namespace })
	};
}
/**
* Creates a new logger context.
*
* @param options The options for the logger context.
* @template E The type of the logger context.
* @returns A new logger context.
*
* @see https://0.vuetifyjs.com/composables/plugins/use-logger
*
* @example
* ```ts
* import { createLoggerContext } from '@vuetify/v0'
*
* export const [useAppLogger, provideAppLogger, appLogger] = createLoggerContext({
*   namespace: 'app:logger',
*   level: 'debug',
* })
* ```
*/
const [createLoggerContext, createLoggerPlugin, useLoggerContext] = /* @__PURE__ */ createPluginContext(NAMESPACE, (options) => createLogger(options), {
	fallback: (ns) => createFallbackLogger(ns),
	inspect: (ctx) => ({
		level: ctx.current(),
		enabled: ctx.enabled(),
		adapter: ctx.adapter.constructor.name
	}),
	setup: (context, _app, _options) => {
		if (typeof (process.env.NODE_ENV !== "production") !== "undefined" && process.env.NODE_ENV !== "production" && IN_BROWSER$1) window.__v0Logger__ = context;
	}
});
function createScopedLogger(logger, scope) {
	const tag = `[${scope}]`;
	function wrap(method) {
		return (message, ...args) => method(`${tag} ${message}`, ...args);
	}
	return {
		...logger,
		debug: wrap(logger.debug),
		info: wrap(logger.info),
		warn: wrap(logger.warn),
		error: wrap(logger.error),
		trace: wrap(logger.trace),
		fatal: wrap(logger.fatal)
	};
}
/**
* Consumes the application logger provided by `createLoggerPlugin`.
*
* Call with no argument to use the configured logger as-is. Pass a scope key to get a
* logger that prefixes every message with a `[scope]` segment after the plugin prefix —
* useful for telling apart output from composables that share the app-level logger. A
* scoped logger shares the underlying logger's level, enabled state, and adapter; only
* the message prefix differs. A blank scope is treated as no scope.
*
* @param scope Optional per-caller scope key prefixed onto every message.
* @returns The application logger, or a scoped wrapper around it.
*
* @see https://0.vuetifyjs.com/composables/plugins/use-logger
*
* @example
* ```ts
* import { useLogger } from '@vuetify/v0'
*
* const logger = useLogger('createKanban')
*
* logger.warn('drop rejected')
* // → [v0 warn] [createKanban] drop rejected
* ```
*/
function useLogger(scope) {
	const logger = useLoggerContext();
	return /* @__PURE__ */ isUndefined(scope) || !scope.trim() ? logger : createScopedLogger(logger, scope);
}

//#region src/composables/createRegistry/index.ts
/**
* @module createRegistry
*
* @see https://0.vuetifyjs.com/composables/registration/create-registry
*
* @remarks
* A foundational composable for managing collections of items (tickets) with:
* - Unique ID-based access
* - Index-based ordering and reordering via `move()`
* - Value-based reverse lookup
* - `unregister()` for individual item removal
* - Automatic reindexing
* - `batch()` to coalesce event dispatch and the reactive notification across bulk operations
* - Performance-optimized caching
*
* The registry serves as the base for many other composables in the system,
* including createSelection, createForm, createTimeline, and more.
*
* @example
* ```ts
* import { createRegistry } from '@vuetify/v0'
*
* const registry = createRegistry()
* const ticket = registry.register({ value: 'item-1' })
* console.log(registry.size) // 1
* registry.unregister(ticket.id)
* ```
*/
function bound(index, max) {
	if (index === Infinity) return max;
	return /* @__PURE__ */ clamp$1(Math.trunc(index), 0, max);
}
/**
* Creates a new registry instance.
*
* @param options The options for the registry instance.
* @template Z The input ticket shape (extends RegistryTicketInput).
* @template E The resolved ticket type returned by get()/values() (extends RegistryTicket & Z).
* @returns A new registry instance.
*
* @see https://0.vuetifyjs.com/composables/registration/create-registry
*
* @example
* ```ts
* import { createRegistry } from '@vuetify/v0'
*
* const registry = createRegistry()
*
* const ticket1 = registry.register({ id: 'user-1', value: { name: 'John' } })
* const ticket2 = registry.register({ id: 'user-2', value: { name: 'Jane' } })
*
* console.log(registry.size) // 2
* console.log(registry.get('user-1')) // { id: 'user-1', index: 0, value: { name: 'John' }, ... }
* ```
*/
function createRegistry(options = {}) {
	const logger = useLogger();
	const { events = false, reactive = false } = options;
	const collection = reactive ? __mf_46(/* @__PURE__ */ new Map()) : /* @__PURE__ */ new Map();
	const catalog = /* @__PURE__ */ new Map();
	const directory = /* @__PURE__ */ new Map();
	const cache = /* @__PURE__ */ new Map();
	const listeners = /* @__PURE__ */ new Map();
	const minted = /* @__PURE__ */ new WeakSet();
	const order = [];
	const version = __mf_48(0);
	let indexDependentCount = 0;
	let needsReindex = false;
	let scheduled = false;
	let minDirtyIndex = Infinity;
	let maxDirtyIndex = -Infinity;
	let isBatching = false;
	let structural = false;
	let batched = [];
	let isDisposing = false;
	function dispatch(event, data) {
		const cbs = listeners.get(event);
		if (!cbs) return;
		for (const cb of cbs) cb(data);
	}
	function emit(event, data = void 0) {
		if (!events) return;
		if (isBatching) {
			batched.push({
				event,
				data
			});
			return;
		}
		dispatch(event, data);
	}
	function on(event, cb) {
		if (!events) {
			logger.warn(`Events are disabled. Initialize with \`createRegistry({ events: true })\` to enable.`);
			return;
		}
		if (!listeners.has(event)) listeners.set(event, /* @__PURE__ */ new Set());
		const cbs = listeners.get(event);
		cbs.add(cb);
		if (process.env.NODE_ENV !== "production" && cbs.size === 101) logger.warn(`Event "${event}" has ${cbs.size} listeners. Possible memory leak.`);
	}
	function off(event, cb) {
		if (!events) {
			logger.warn(`Events are disabled. Initialize with \`createRegistry({ events: true })\` to enable.`);
			return;
		}
		listeners.get(event)?.delete(cb);
	}
	function dispose() {
		if (isDisposing) return;
		isDisposing = true;
		try {
			clear();
		} finally {
			listeners.clear();
			isDisposing = false;
		}
	}
	function get(id) {
		return collection.get(id);
	}
	function upsert(id, patch = {}, event) {
		if (needsReindex) reindex();
		const existing = get(id);
		if (!existing) return register({
			...patch,
			id
		});
		const hasValue = Object.hasOwn(patch, "value");
		let value = existing.value;
		let valueIsIndex = existing.valueIsIndex;
		if (hasValue) {
			if (/* @__PURE__ */ isUndefined(patch.value)) {
				value = existing.index;
				valueIsIndex = true;
			} else {
				value = patch.value;
				valueIsIndex = false;
			}
			if (valueIsIndex !== existing.valueIsIndex) {
				if (valueIsIndex) indexDependentCount++;
				else indexDependentCount--;
			}
			if (!Object.is(value, existing.value)) {
				unassign(existing.value, id);
				assign(value, id);
			}
		}
		Object.assign(existing, patch, {
			id,
			index: existing.index,
			value,
			valueIsIndex,
			unregister: existing.unregister
		});
		collection.set(id, existing);
		cache.clear();
		emit("update:ticket", existing);
		if (event) emit(event, existing);
		return existing;
	}
	function browse(value) {
		if (needsReindex) reindex();
		const bucket = catalog.get(value);
		return bucket ? bucket.slice() : void 0;
	}
	function lookup(index) {
		if (needsReindex) reindex();
		return directory.get(index);
	}
	function has(id) {
		return collection.has(id);
	}
	function assign(value, id) {
		const bucket = catalog.get(value);
		if (bucket) {
			if (!bucket.includes(id)) bucket.push(id);
		} else catalog.set(value, [id]);
	}
	function unassign(value, id) {
		const bucket = catalog.get(value);
		if (!bucket) return;
		const next = bucket.filter((v) => v !== id);
		if (next.length === 0) catalog.delete(value);
		else catalog.set(value, next);
	}
	function keys() {
		if (reactive) version.value;
		const cached = cache.get("keys");
		if (!/* @__PURE__ */ isUndefined(cached)) return cached;
		const out = order.map((ticket) => ticket.id);
		cache.set("keys", out);
		return out;
	}
	function values() {
		if (reactive) version.value;
		const cached = cache.get("values");
		if (!/* @__PURE__ */ isUndefined(cached)) return cached;
		const out = order.slice();
		cache.set("values", out);
		return out;
	}
	function entries() {
		if (reactive) version.value;
		const cached = cache.get("entries");
		if (!/* @__PURE__ */ isUndefined(cached)) return cached;
		const out = order.map((ticket) => [ticket.id, ticket]);
		cache.set("entries", out);
		return out;
	}
	function clear() {
		order.length = 0;
		catalog.clear();
		directory.clear();
		indexDependentCount = 0;
		needsReindex = false;
		minDirtyIndex = Infinity;
		maxDirtyIndex = -Infinity;
		cache.clear();
		collection.clear();
		invalidate();
		emit("clear:registry");
	}
	function invalidate() {
		cache.clear();
		if (isBatching) {
			structural = true;
			return;
		}
		version.value++;
	}
	function defer() {
		needsReindex = true;
		if (isBatching || scheduled) return;
		scheduled = true;
		__mf_136(() => {
			scheduled = false;
			if (!needsReindex) return;
			try {
				reindex();
			} catch (error) {
				logger.error("deferred reindex threw", error);
			}
		});
	}
	function batch(fn) {
		if (isBatching) return fn();
		isBatching = true;
		structural = false;
		batched = [];
		try {
			return fn();
		} finally {
			try {
				if (needsReindex) reindex();
			} finally {
				isBatching = false;
				const queue = batched;
				const bump = structural;
				batched = [];
				structural = false;
				cache.clear();
				try {
					for (const { event, data } of queue) dispatch(event, data);
				} finally {
					if (bump) version.value++;
				}
			}
		}
	}
	function reindex() {
		const size = order.length;
		const start = minDirtyIndex === Infinity ? 0 : minDirtyIndex;
		const end = maxDirtyIndex === -Infinity ? size - 1 : Math.min(maxDirtyIndex, size - 1);
		const full = start === 0 && end === size - 1;
		invalidate();
		if (full) {
			catalog.clear();
			directory.clear();
		} else for (let i = start; i <= end; i++) {
			const ticket = order[i];
			directory.delete(ticket.index);
			if (ticket.valueIsIndex) unassign(ticket.value, ticket.id);
		}
		for (let i = start; i <= end; i++) {
			const ticket = order[i];
			if (ticket.valueIsIndex) {
				ticket.value = i;
				assign(ticket.value, ticket.id);
			} else if (full) assign(ticket.value, ticket.id);
			ticket.index = i;
			directory.set(i, ticket.id);
		}
		needsReindex = false;
		minDirtyIndex = Infinity;
		maxDirtyIndex = -Infinity;
		emit("reindex:registry");
	}
	function register(registration = {}) {
		if (needsReindex) reindex();
		const size = collection.size;
		const auto = /* @__PURE__ */ isNullOrUndefined(registration.id);
		const id = registration.id ?? /* @__PURE__ */ useId$1();
		if (has(id)) {
			logger.warn(`Ticket "${id}" already exists. Use \`upsert()\` to update or check \`has()\` before registering.`);
			return get(id);
		}
		const valueIsUndefined = /* @__PURE__ */ isUndefined(registration.value);
		const index = size;
		const value = valueIsUndefined ? index : registration.value;
		const valueIsIndex = registration.valueIsIndex ?? valueIsUndefined;
		if (valueIsIndex) indexDependentCount++;
		const input = {
			unregister: () => unregister(id),
			...registration,
			id,
			index,
			value,
			valueIsIndex
		};
		const ticket = reactive ? __mf_46(input) : input;
		if (auto) minted.add(ticket);
		order.push(ticket);
		directory.set(ticket.index, ticket.id);
		assign(ticket.value, ticket.id);
		cache.clear();
		collection.set(ticket.id, ticket);
		invalidate();
		emit("register:ticket", ticket);
		return ticket;
	}
	function unregister(id) {
		const ticket = collection.get(id);
		if (!ticket) return;
		if (ticket.valueIsIndex) indexDependentCount--;
		let orderPos = ticket.index;
		if (order[orderPos] !== ticket) orderPos = order.indexOf(ticket);
		if (orderPos !== -1) order.splice(orderPos, 1);
		directory.delete(ticket.index);
		unassign(ticket.value, ticket.id);
		cache.clear();
		collection.delete(ticket.id);
		const shifted = ticket.index < collection.size;
		const willReindex = indexDependentCount > 0 && shifted;
		if (!willReindex) invalidate();
		if (shifted) {
			minDirtyIndex = Math.min(minDirtyIndex, ticket.index);
			if (willReindex) reindex();
			else defer();
		}
		emit("unregister:ticket", ticket);
	}
	function onboard(registrations) {
		return batch(() => registrations.map((registration) => register(registration)));
	}
	function toInput(ticket) {
		const input = { ...ticket };
		delete input.index;
		delete input.valueIsIndex;
		delete input.unregister;
		if (minted.has(ticket)) delete input.id;
		if (ticket.valueIsIndex) delete input.value;
		return input;
	}
	function offboard(ids) {
		const removed = [];
		const removedIds = /* @__PURE__ */ new Set();
		for (const id of ids) {
			if (removedIds.has(id)) continue;
			const ticket = collection.get(id);
			if (ticket) {
				removed.push(ticket);
				removedIds.add(id);
			}
		}
		if (removed.length === 0) return [];
		batch(() => {
			let w = 0;
			for (const ticket of order) if (!removedIds.has(ticket.id)) order[w++] = ticket;
			order.length = w;
			let lowest = Infinity;
			for (const ticket of removed) {
				if (ticket.valueIsIndex) indexDependentCount--;
				lowest = Math.min(lowest, ticket.index);
				directory.delete(ticket.index);
				unassign(ticket.value, ticket.id);
			}
			invalidate();
			for (const ticket of removed) collection.delete(ticket.id);
			for (const ticket of removed) emit("unregister:ticket", ticket);
			if (lowest < collection.size) {
				minDirtyIndex = Math.min(minDirtyIndex, lowest);
				if (indexDependentCount > 0) reindex();
				else defer();
			}
		});
		return removed.map((ticket) => toInput(ticket));
	}
	function move(id, toIndex) {
		if (needsReindex) reindex();
		const ticket = collection.get(id);
		if (!ticket) return void 0;
		const size = collection.size;
		const target = bound(toIndex, size - 1);
		const from = ticket.index;
		if (from === target) return ticket;
		return batch(() => {
			order.splice(from, 1);
			order.splice(target, 0, ticket);
			minDirtyIndex = Math.min(from, target);
			maxDirtyIndex = Math.max(from, target);
			reindex();
			emit("update:ticket", ticket);
			return ticket;
		});
	}
	function reorder(ids) {
		if (needsReindex) reindex();
		if (ids.length !== collection.size) return;
		const seen = /* @__PURE__ */ new Set();
		const next = [];
		for (const id of ids) {
			if (seen.has(id)) return;
			const ticket = collection.get(id);
			if (!ticket) return;
			seen.add(id);
			next.push(ticket);
		}
		batch(() => {
			for (const [i, ticket] of next.entries()) order[i] = ticket;
			minDirtyIndex = 0;
			maxDirtyIndex = -Infinity;
			reindex();
		});
	}
	function seek(direction = "first", from, predicate) {
		if (collection.size === 0) return void 0;
		if (needsReindex) reindex();
		const n = order.length;
		if (!predicate && /* @__PURE__ */ isUndefined(from)) return direction === "first" ? order[0] : order.at(-1);
		const index = /* @__PURE__ */ isUndefined(from) ? void 0 : bound(from, n - 1);
		if (direction === "last") {
			const start = /* @__PURE__ */ isUndefined(index) ? n - 1 : index;
			for (let i = start; i >= 0; i--) {
				const ticket = order[i];
				if (!predicate || predicate(ticket)) return ticket;
			}
		} else {
			const start = /* @__PURE__ */ isUndefined(index) ? 0 : index;
			for (let i = start; i < n; i++) {
				const ticket = order[i];
				if (!predicate || predicate(ticket)) return ticket;
			}
		}
	}
	return {
		collection,
		emit,
		on,
		off,
		dispose,
		has,
		keys,
		clear,
		browse,
		entries,
		values,
		lookup,
		get,
		upsert,
		register,
		unregister,
		reindex,
		move,
		reorder,
		seek,
		batch,
		onboard,
		offboard,
		get size() {
			return collection.size;
		}
	};
}

//#region src/composables/createModel/index.ts
/**
* @module createModel
*
* @see https://0.vuetifyjs.com/composables/selection/create-model
*
* @remarks
* Value store layer that extends createRegistry with a reactive Set of
* selected IDs, disabled guards, and an `apply` bridge for useProxyModel sync.
*
* Think of it as a creative way to store a single value — more like
* `defineModel` than `createSelection`. Selection-specific concepts
* (mandatory) belong in createSelection. The `multiple` option here
* controls whether `select()` accumulates or replaces. The `enroll` option
* auto-selects items on register.
*
* Both Selection and Slider extend this layer:
* - createRegistry → createModel → createSelection → createSingle/createGroup/createStep
* - createRegistry → createModel → createSlider (values override)
*
* @example
* ```ts
* import { createModel } from '@vuetify/v0'
*
* const model = createModel({ multiple: false })
* model.register({ value: 'apple' })
* model.select(model.values()[0]!.id)
* ```
*/
/**
* Creates a new model instance for storing a single value.
*
* @param options The options for the model instance.
* @template Z The input ticket type. Extend {@link ModelTicketInput} to add custom properties.
* @template E The output ticket type. Automatically includes `disabled` and `isSelected`.
* @template R The context type. Defaults to {@link ModelContext}<Z, E>.
* @returns A new model instance with selection tracking and disabled guards.
*
* @remarks
* Extends createRegistry with value tracking via a reactive Set of selected IDs.
* Provides the shared model-value concept used by both Selection and Slider.
*
* **Enrollment**: Tickets are auto-selected on registration by default (`enroll: true`).
* With single-value semantics, only the most recently registered ticket is active.
* Pass `enroll: false` to opt out. `createSelection` overrides this to `false`.
*
* **Apply bridge**: `useProxyModel` calls `apply()` to sync a ref with the model.
* When the active ticket's value is a ref, `apply` writes to it directly. Otherwise,
* it resolves via `registry.browse()`.
*
* @see https://0.vuetifyjs.com/composables/selection/create-model
*
* @example
* ```ts
* import { shallowRef } from 'vue'
* import { createModel, useProxyModel } from '@vuetify/v0'
*
* const value = shallowRef('Apple')
* const model = createModel({ events: true })
*
* model.register({ id: 'fruit', value })
* useProxyModel(model, value)
*
* // value and model stay in sync bidirectionally
* ```
*
* @example
* ```ts
* // Disabled model — all selection operations are no-ops
* const model = createModel({ disabled: true })
* model.register({ id: 'a', value: shallowRef('Apple') })
* model.select('a') // no-op
* ```
*/
function createModel(_options = {}) {
	const { disabled = false, enroll = true, multiple = false, ...options } = _options;
	const registry = createRegistry(options);
	const selectedIds = __mf_46(/* @__PURE__ */ new Set());
	const selectedItems = __mf_80(() => new Set(/* @__PURE__ */ resolveIds(selectedIds, registry.get)));
	const selectedValues = __mf_80(() => {
		const out = /* @__PURE__ */ new Set();
		for (const item of selectedItems.value) out.add(__mf_53(item.value));
		return out;
	});
	function select(id) {
		if (__mf_53(disabled)) return;
		const item = registry.get(id);
		if (!item || __mf_53(item.disabled)) return;
		if (!__mf_53(multiple)) selectedIds.clear();
		selectedIds.add(id);
	}
	function unselect(id) {
		if (__mf_53(disabled)) return;
		const item = registry.get(id);
		if (!item || __mf_53(item.disabled)) return;
		selectedIds.delete(id);
	}
	function toggle(id) {
		if (__mf_53(disabled)) return;
		if (selected(id)) unselect(id);
		else select(id);
	}
	function selected(id) {
		return selectedIds.has(id);
	}
	function apply(values, _options) {
		const value = values[0];
		let written = false;
		for (const id of selectedIds) {
			const item = registry.get(id);
			if (!item || !__mf_37(item.value)) continue;
			if (!/* @__PURE__ */ isUndefined(value)) item.value.value = value;
			written = true;
		}
		if (written) return;
		if (!__mf_53(multiple)) selectedIds.clear();
		if (/* @__PURE__ */ isUndefined(value)) return;
		const id = registry.browse(__mf_50(value))?.values().next().value;
		if (!/* @__PURE__ */ isUndefined(id)) select(id);
	}
	function register(registration = {}) {
		const id = registration.id ?? /* @__PURE__ */ useId$1();
		const item = {
			disabled: false,
			unregister: () => unregister(id),
			...registration,
			isSelected: __mf_51(() => selected(id)),
			id
		};
		const ticket = registry.register(item);
		if (__mf_53(enroll) && !__mf_53(disabled) && !__mf_53(ticket.disabled)) select(id);
		return ticket;
	}
	function unregister(id) {
		selectedIds.delete(id);
		registry.unregister(id);
	}
	function onboard(registrations) {
		return registry.batch(() => registrations.map((r) => register(r)));
	}
	function offboard(ids) {
		for (const id of ids) selectedIds.delete(id);
		return registry.offboard(ids);
	}
	function reset() {
		selectedIds.clear();
	}
	function clear() {
		reset();
		registry.clear();
	}
	function dispose() {
		reset();
		registry.dispose();
	}
	return {
		...registry,
		disabled,
		selectedIds,
		selectedItems,
		selectedValues,
		register,
		onboard,
		unregister,
		offboard,
		clear,
		dispose,
		reset,
		select,
		unselect,
		toggle,
		selected,
		apply,
		get size() {
			return registry.size;
		}
	};
}

//#region src/composables/createSelection/index.ts
/**
* @module createSelection
*
* @see https://0.vuetifyjs.com/composables/selection/create-selection
*
* @remarks
* Selection composable that extends createModel with multi-select,
* mandatory enforcement, auto-enrollment, and ticket self-methods.
*
* Key features:
* - Set-based selectedIds for O(1) selection checks
* - Single or multi-select mode
* - Mandatory selection mode (prevents deselecting last item)
* - Auto-enrollment option (selects non-disabled items on register)
* - `MaybeRefOrGetter` support for `mandatory`, `multiple`, and `enroll` options
* - Disabled item filtering
* - Computed selectedItems and selectedValues Sets
* - Ticket self-methods: select(), unselect(), toggle()
*
* Extends createModel and serves as the base for createSingle, createGroup, createStep, and useFeatures.
*
* @example
* ```ts
* import { createSelection } from '@vuetify/v0'
*
* const selection = createSelection({ multiple: true })
* const a = selection.register({ value: 'a' })
* const b = selection.register({ value: 'b' })
* selection.select([a.id, b.id])
* ```
*/
/**
* Creates a new selection instance for managing multiple selected items.
*
* Extends `createModel` with multi-select, mandatory enforcement,
* auto-enrollment, and ticket self-methods.
* Supports disabled items, mandatory selection enforcement, and auto-enrollment.
*
* @param options The options for the selection instance.
* @template Z The input ticket type - what users provide to register(). Extend SelectionTicketInput to add custom properties.
* @template E The output ticket type - what users receive from get(). Automatically includes selection methods.
* @template R The context type. Defaults to SelectionContext<Z, E>.
* @returns A new selection instance with selection management methods.
*
* @remarks
* **Key Features:**
* - Multi-selection support (unlike `createSingle` which enforces single selection)
* - Set-based `selectedIds` tracking for efficient lookups
* - Computed `selectedItems` and `selectedValues` for reactive access
* - Each ticket gets `isSelected`, `select()`, `unselect()`, and `toggle()` methods
* - Disabled items cannot be selected
* - Mandatory mode prevents deselecting the last item
* - Force mode auto-selects first non-disabled item on registration
* - Enroll option auto-selects all non-disabled items on registration
*
* **Inheritance Chain:**
* `createRegistry` → `createModel` → `createSelection` → `createSingle`/`createGroup` → `createStep`
*
* @see https://0.vuetifyjs.com/composables/selection/create-selection
*
* @example
* ```ts
* import { createSelection } from '@vuetify/v0'
*
* // Basic usage
* const selection = createSelection({ mandatory: true })
*
* selection.onboard([
*   { id: 'item-1', value: 'Item 1' },
*   { id: 'item-2', value: 'Item 2', disabled: true },
*   { id: 'item-3', value: 'Item 3' },
* ])
*
* selection.select('item-1')
* selection.select('item-3')
*
* console.log(selection.selectedIds) // Set { 'item-1', 'item-3' }
* console.log(Array.from(selection.selectedValues.value)) // ['Item 1', 'Item 3']
* ```
*
* @example
* ```ts
* // With custom ticket type
* interface MyTicket extends SelectionTicketInput {
*   label: string
*   icon?: string
* }
*
* const tabs = createSelection<MyTicket>()
*
* tabs.register({ label: 'Home', icon: 'mdi-home' })
* tabs.register({ label: 'Settings' })
*
* const ticket = tabs.get('...')
* // ticket has: label, icon, isSelected, select(), unselect(), toggle()
* ```
*/
function createSelection(_options = {}) {
	const { enroll = false, mandatory = false, multiple = false, ...options } = _options;
	const model = createModel({
		...options,
		multiple,
		enroll: false
	});
	function seek(direction = "first", from) {
		return model.seek(direction, from, (ticket) => !__mf_53(ticket.disabled));
	}
	function mandate() {
		if (!__mf_53(mandatory) || model.size === 0 || model.selectedIds.size > 0) return;
		const ticket = seek("first");
		if (ticket) model.select(ticket.id);
	}
	function drain(id) {
		if (__mf_53(model.disabled)) return;
		if (__mf_53(mandatory) && model.selectedIds.size === 1) return;
		model.selectedIds.delete(id);
	}
	function unselect(id) {
		if (__mf_53(model.disabled)) return;
		const item = model.get(id);
		if (!item || __mf_53(item.disabled)) return;
		drain(id);
	}
	function toggle(id) {
		if (__mf_53(model.disabled)) return;
		if (model.selectedIds.has(id)) unselect(id);
		else model.select(id);
	}
	function apply(values, options) {
		const isMultiple = options?.multiple ?? __mf_53(multiple);
		const currentIds = new Set(model.selectedIds);
		const targetIds = /* @__PURE__ */ new Set();
		if (isMultiple) {
			for (const value of values) {
				const ids = model.browse(__mf_50(value));
				if (/* @__PURE__ */ isUndefined(ids)) continue;
				for (const id of ids) {
					const ticket = model.get(id);
					if (!ticket || __mf_53(ticket.disabled)) continue;
					targetIds.add(id);
				}
			}
			if (__mf_53(mandatory) && targetIds.size === 0) return;
			for (const id of currentIds) if (!targetIds.has(id)) model.selectedIds.delete(id);
			for (const id of targetIds) model.selectedIds.add(id);
		} else {
			for (const value of values) {
				const ids = model.browse(__mf_50(value));
				if (/* @__PURE__ */ isUndefined(ids)) continue;
				for (const id of ids) targetIds.add(id);
			}
			const next = targetIds.values().next().value;
			const last = currentIds.values().next().value;
			if (!/* @__PURE__ */ isUndefined(last)) drain(last);
			if (!/* @__PURE__ */ isUndefined(next)) model.select(next);
		}
	}
	function register(registration = {}) {
		const id = registration.id ?? /* @__PURE__ */ useId$1();
		const decorated = {
			select: () => model.select(id),
			unselect: () => unselect(id),
			toggle: () => toggle(id),
			...registration,
			id
		};
		const ticket = model.register(decorated);
		if (__mf_53(enroll) && !__mf_53(model.disabled) && !__mf_53(ticket.disabled)) model.select(ticket.id);
		if (__mf_53(mandatory) === "force") mandate();
		return ticket;
	}
	function onboard(registrations) {
		const tickets = model.batch(() => registrations.map((registration) => register(registration)));
		if (__mf_53(mandatory) === "force") mandate();
		return tickets;
	}
	function offboard(ids) {
		return model.offboard(ids).map((input) => {
			const rest = { ...input };
			delete rest.select;
			delete rest.unselect;
			delete rest.toggle;
			return rest;
		});
	}
	return {
		...model,
		multiple,
		register,
		onboard,
		offboard,
		unselect,
		toggle,
		apply,
		mandate,
		seek,
		get size() {
			return model.size;
		}
	};
}

//#region src/composables/createSingle/index.ts
/**
* @module createSingle
*
* @see https://0.vuetifyjs.com/composables/selection/create-single
*
* @remarks
* Single-selection composable that extends createSelection to enforce only one selected item.
*
* Key features:
* - Auto-clears previous selection when selecting new item
* - Singular computed properties (selectedId, selectedItem, selectedIndex, selectedValue)
* - Perfect for tabs, radio buttons, theme selectors
*
* Inheritance chain: createRegistry → createSelection → createSingle
*
* @example
* ```ts
* import { createSingle } from '@vuetify/v0'
*
* const single = createSingle()
* const ticket = single.register({ value: 'tab-1' })
* single.select(ticket.id)
* console.log(single.selectedValue.value) // 'tab-1'
* ```
*/
/**
* Creates a new single selection instance that enforces only one selected item at a time.
*
* Extends `createSelection` by automatically clearing previous selections when a new item is selected.
* Adds computed singular properties: `selectedId`, `selectedItem`, `selectedIndex`, `selectedValue`.
*
* @param options The options for the single selection instance.
* @template Z The input ticket type - what users provide to register().
* @template E The output ticket type - what users receive from get().
* @template R The context type.
* @returns A new single selection instance with single-selection enforcement.
*
* @remarks
* **Key Differences from `createSelection`:**
* - Automatically clears `selectedIds` before selecting a new item (enforces single selection)
* - Provides singular computed properties instead of plural sets
* - Perfect for tabs, radio buttons, theme selectors, and other single-choice UI components
*
* **Computed Properties:**
* - `selectedId`: The ID of the selected item (undefined if none selected)
* - `selectedItem`: The selected ticket object (undefined if none selected)
* - `selectedIndex`: The index of the selected item (-1 if none selected)
* - `selectedValue`: The value of the selected item (undefined if none selected)
*
* **Inheritance Chain:**
* `createRegistry` → `createSelection` → `createSingle` → `createStep`
*
* @see https://0.vuetifyjs.com/composables/selection/create-single
*
* @example
* ```ts
* import { createSingle } from '@vuetify/v0'
*
* const tabs = createSingle({ mandatory: true })
*
* tabs.onboard([
*   { id: 'home', value: 'Home' },
*   { id: 'about', value: 'About' },
*   { id: 'contact', value: 'Contact' },
* ])
*
* tabs.first() // Select first tab
*
* console.log(tabs.selectedId.value) // 'home'
* console.log(tabs.selectedIndex.value) // 0
*
* tabs.select('about') // Switch to about tab
* console.log(tabs.selectedId.value) // 'about'
* console.log(tabs.selectedIds.size) // 1 (always enforces single selection)
* ```
*
* @example
* ```ts
* // With custom ticket type
* interface TabTicket extends SingleTicketInput {
*   label: string
*   icon?: string
* }
*
* const tabs = createSingle<TabTicket>()
* tabs.register({ label: 'Home', icon: 'mdi-home' })
* ```
*/
function createSingle(_options = {}) {
	const { mandatory = false, ...options } = _options;
	const registry = createSelection({
		...options,
		mandatory,
		multiple: false
	});
	const selectedId = __mf_51(() => registry.selectedIds.values().next().value);
	const selectedItem = __mf_51(() => registry.selectedItems.value.values().next().value);
	const selectedIndex = __mf_51(() => selectedItem.value?.index ?? -1);
	const selectedValue = __mf_51(() => selectedItem.value?.value);
	return {
		...registry,
		selectedId,
		selectedItem,
		selectedIndex,
		selectedValue,
		get size() {
			return registry.size;
		}
	};
}

//#region src/composables/createTokens/index.ts
/**
* @module createTokens
*
* @see https://0.vuetifyjs.com/composables/registration/create-tokens
*
* @remarks
* Design token registry with alias resolution and W3C Design Tokens format support.
*
* Key features:
* - Alias resolution with circular reference detection
* - Nested token flattening with dot notation
* - W3C Design Tokens format ($value, $type, $description, $extensions)
* - Path-based resolution (e.g., {colors.blue.500} or colors.blue.500)
* - Resolution caching for performance
*
* Used by useTheme, useLocale, useFeatures, and usePermissions for token-based configuration.
*
* @example
* ```ts
* import { createTokens } from '@vuetify/v0'
*
* const tokens = createTokens({
*   colors: { primary: '#1976d2' },
* })
* console.log(tokens.resolve('{colors.primary}'))
* ```
*/
/**
* Creates a new token instance.
*
* @param tokens The tokens to use.
* @param options The options for the token instance.
* @template Z The type of the token ticket.
* @template E The type of the token context.
* @returns A new token instance.
*
* @see https://www.designtokens.org/tr/drafts/format/
* @see https://0.vuetifyjs.com/composables/registration/create-tokens
*
* @example
* ```ts
* import { createTokens } from '@vuetify/v0'
*
* const tokens = createTokens({
*   colors: {
*     primary: '#3b82f6',
*     secondary: '{colors.primary}', // Alias reference
*   },
* })
*
* console.log(tokens.resolve('{colors.primary}')) // '#3b82f6'
* console.log(tokens.resolve('{colors.secondary}')) // '#3b82f6'
* ```
*/
function createTokens(tokens = {}, options = {}) {
	const logger = useLogger();
	const registry = createRegistry({
		...options,
		events: true
	});
	const cache = /* @__PURE__ */ new Map();
	function invalidate() {
		cache.clear();
	}
	registry.on("register:ticket", invalidate);
	registry.on("unregister:ticket", invalidate);
	registry.on("update:ticket", invalidate);
	registry.on("reindex:registry", invalidate);
	registry.on("clear:registry", invalidate);
	registry.onboard(/* @__PURE__ */ flatten(tokens, options.prefix, !!options.flat));
	function isAlias(token) {
		return /* @__PURE__ */ isString(token) && token.length > 2 && token[0] === "{" && token.at(-1) === "}";
	}
	function isTokenAlias(value) {
		return /* @__PURE__ */ isObject(value) && "$value" in value;
	}
	function resolve(token, visited = /* @__PURE__ */ new Set()) {
		const cacheKey = /* @__PURE__ */ isString(token) ? token : JSON.stringify(token);
		if (cache.has(cacheKey)) return cache.get(cacheKey);
		const reference = isTokenAlias(token) ? token.$value : token;
		const isAliasReference = /* @__PURE__ */ isString(reference) && isAlias(reference);
		if (isTokenAlias(token) && !isAliasReference) {
			cache.set(cacheKey, reference);
			return reference;
		}
		const clean = isAliasReference ? reference.slice(1, -1) : String(reference);
		if (visited.has(clean)) {
			logger.warn(`Circular alias detected for "${clean}"`);
			cache.set(cacheKey, void 0);
			return;
		}
		visited.add(clean);
		let found = registry.get(clean);
		let segments = [];
		if (!found && clean.includes(".")) {
			const parts = clean.split(".");
			for (let i = parts.length - 1; i > 0; i--) {
				const prefix = parts.slice(0, i).join(".");
				const suffix = parts.slice(i);
				const candidate = registry.get(prefix);
				if (!/* @__PURE__ */ isUndefined(candidate?.value)) {
					found = candidate;
					segments = suffix;
					break;
				}
			}
		}
		if (/* @__PURE__ */ isUndefined(found?.value)) {
			if (isAliasReference) logger.warn(`Alias not found for "${String(reference)}"`);
			cache.set(cacheKey, void 0);
			return;
		}
		let current = found.value;
		if (segments.length > 0) {
			if (isTokenAlias(current)) current = current.$value;
			for (const segment of segments) {
				if (!/* @__PURE__ */ isObject(current) || UNSAFE_KEYS.has(segment) || !Object.prototype.hasOwnProperty.call(current, segment)) {
					current = void 0;
					break;
				}
				current = current[segment];
				if (isTokenAlias(current)) current = current.$value;
			}
			if (/* @__PURE__ */ isUndefined(current)) {
				logger.warn(`Path not found inside "${clean}": ${segments.join(".")}`);
				cache.set(cacheKey, void 0);
				return;
			}
		} else if (isTokenAlias(current)) current = current.$value;
		const result = /* @__PURE__ */ isString(current) && isAlias(current) ? resolve(current, visited) : current;
		cache.set(cacheKey, result);
		return result;
	}
	return {
		...registry,
		resolve,
		isAlias,
		get size() {
			return registry.size;
		}
	};
}
/**
* Flattens a nested collection of tokens into a flat array of tokens.
* Each token is represented by an object containing its ID & value.
* @param tokens The collection of tokens to flatten.
* @param prefix An optional prefix to prepend to each token ID.
* @returns An array of flattened tokens, each with an ID and value.
*/
/* #__NO_SIDE_EFFECTS__ */
function flatten(tokens, prefix = "", flat = false) {
	const flattened = [];
	const stack = [{
		tokens,
		prefix,
		flat
	}];
	while (stack.length > 0) {
		const { tokens: currentTokens, prefix: currentPrefix, flat } = stack.pop();
		const meta = {};
		for (const k in currentTokens) {
			if (!Object.hasOwn(currentTokens, k)) continue;
			if (k.startsWith("$")) meta[k] = currentTokens[k];
		}
		if (Object.keys(meta).length > 0 && currentPrefix) flattened.push({
			id: currentPrefix,
			value: meta
		});
		for (const key in currentTokens) {
			if (!Object.hasOwn(currentTokens, key)) continue;
			if (UNSAFE_KEYS.has(key)) continue;
			if (key.startsWith("$")) continue;
			const value = currentTokens[key];
			const id = currentPrefix ? `${currentPrefix}.${key}` : key;
			if (!/* @__PURE__ */ isObject(value)) {
				flattened.push({
					id,
					value
				});
				continue;
			}
			if ("$value" in value) {
				flattened.push({
					id,
					value
				});
				const inner = value.$value;
				if (/* @__PURE__ */ isObject(inner) && !flat) for (const innerKey in inner) {
					if (!Object.hasOwn(inner, innerKey)) continue;
					if (UNSAFE_KEYS.has(innerKey)) continue;
					if (innerKey.startsWith("$")) continue;
					const child = inner[innerKey];
					const childId = `${id}.${innerKey}`;
					if (!/* @__PURE__ */ isObject(child)) flattened.push({
						id: childId,
						value: child
					});
					else if ("$value" in child) flattened.push({
						id: childId,
						value: child
					});
					else stack.push({
						tokens: child,
						prefix: childId,
						flat
					});
				}
				continue;
			}
			if (flat) {
				flattened.push({
					id,
					value
				});
				continue;
			}
			stack.push({
				tokens: value,
				prefix: id,
				flat
			});
		}
	}
	return flattened;
}

//#region src/composables/useLocale/adapters/adapter.ts
var LocaleAdapter = class {};

//#region src/composables/useLocale/adapters/v0.ts
const REJECTED = /* @__PURE__ */ new Set();
/**
* Default locale adapter for @vuetify/v0.
*
* Handles the full translation pipeline: key lookup via tokens,
* fallback chain, token reference resolution, and placeholder interpolation.
*/
var V0LocaleAdapter = class extends LocaleAdapter {
	context;
	constructor(context) {
		super();
		this.context = context;
	}
	t(key, ...params) {
		const found = this.lookup(key, params);
		return /* @__PURE__ */ isUndefined(found) ? this.interpolate(key, params) : found;
	}
	ti(key, ...params) {
		return this.lookup(key, params);
	}
	n(value) {
		const locale = this.context.selectedId.value;
		if (!locale) return value.toString();
		try {
			return new Intl.NumberFormat(String(locale)).format(value);
		} catch {
			if (process.env.NODE_ENV !== "production" && !REJECTED.has(locale)) {
				REJECTED.add(locale);
				useLogger().warn(`useLocale: locale "${String(locale)}" is not a language tag Intl.NumberFormat accepts; n() returns the number unformatted`);
			}
			return value.toString();
		}
	}
	lookup(key, params) {
		const locale = this.context.selectedId.value;
		if (!locale) return void 0;
		const message = this.context.tokens.get(`${locale}.${key}`)?.value;
		if (/* @__PURE__ */ isString(message)) return this.interpolate(this.resolve(locale, message), params);
		if (this.context.fallbackLocale) {
			const fb = this.context.tokens.get(`${this.context.fallbackLocale}.${key}`)?.value;
			if (/* @__PURE__ */ isString(fb)) return this.interpolate(this.resolve(this.context.fallbackLocale, fb), params);
		}
	}
	resolve(locale, str, visited = /* @__PURE__ */ new Set()) {
		return str.replace(/{([a-zA-Z0-9.\-_]+)}/g, (match, key) => {
			const [prefix, ...rest] = key.split(".");
			const target = this.context.has(prefix) ? prefix : locale;
			const path = `${target}.${this.context.has(prefix) ? rest.join(".") : key}`;
			if (visited.has(path)) return match;
			const resolved = this.context.tokens.get(path)?.value;
			if (/* @__PURE__ */ isString(resolved)) return this.resolve(target, resolved, new Set(visited).add(path));
			return match;
		});
	}
	interpolate(message, args) {
		let result = message;
		let rest = args;
		if (rest.length > 0 && /* @__PURE__ */ isObject(rest[0])) {
			const variables = rest[0];
			result = result.replace(/{([a-zA-Z][a-zA-Z0-9_]*)}/g, (match, name) => {
				return /* @__PURE__ */ isUndefined(variables[name]) ? match : String(variables[name]);
			});
			rest = rest.slice(1);
		}
		result = result.replace(/\{(\d+)\}/g, (match, index) => {
			const i = Number.parseInt(index, 10);
			if (!/* @__PURE__ */ isUndefined(rest[i])) return String(rest[i]);
			return match;
		});
		return result;
	}
};

//#region src/composables/useLocale/index.ts
/**
* @module useLocale
*
* @see https://0.vuetifyjs.com/composables/plugins/use-locale
*
* @remarks
* Internationalization (i18n) composable with adapter pattern for message translation.
*
* Key features:
* - Locale selection with createSingle
* - Token-based message storage with createTokens
* - Numbered and named placeholder support ({0}, {name})
* - Number formatting with Intl.NumberFormat
* - Adapter pattern for integration with i18n providers (VueI18nLocaleAdapter included)
*
* Integrates with createSingle for locale selection and createTokens for message resolution.
*
* @example
* ```ts
* import { useLocale } from '@vuetify/v0'
*
* const { t, n } = useLocale()
* console.log(t('$v0.greeting', { name: 'World' }))
* console.log(n(1234.56))
* ```
*/
/**
* Creates a new locale instance.
*
* @param options The options for the locale instance.
* @returns A new locale instance.
*
* @see https://0.vuetifyjs.com/composables/plugins/use-locale
*/
function createLocale$1(_options = {}) {
	const { adapter: externalAdapter, messages = {}, fallback: fallbackLocale, ...options } = _options;
	const tokens = createTokens(messages);
	const registry = createSingle({
		...options,
		reactive: true
	});
	for (const id in messages) {
		registry.register({ id });
		if (id === options.default && !registry.selectedId.value) registry.select(id);
	}
	const adapter = externalAdapter ?? new V0LocaleAdapter({
		tokens,
		selectedId: registry.selectedId,
		fallbackLocale,
		has: (id) => registry.has(id)
	});
	function t(key, ...params) {
		return adapter.t(key, ...params);
	}
	function ti(key, ...params) {
		return adapter.ti(key, ...params);
	}
	function n(value) {
		return adapter.n(value);
	}
	function register(registration = {}) {
		const { messages: msgs, ...rest } = registration;
		if (msgs && rest.id && !registry.has(rest.id)) tokens.onboard(/* @__PURE__ */ flatten({ [rest.id]: msgs }));
		return registry.register(rest);
	}
	return {
		...registry,
		t,
		ti,
		n,
		register,
		adapter,
		get size() {
			return registry.size;
		}
	};
}

//#region src/composables/toArray/index.ts
/**
* @module toArray
*
* @see https://0.vuetifyjs.com/composables/transformers/to-array
*
* @remarks
* Utility function to normalize single values and arrays into arrays.
*
* Converts single values into single-element arrays, passes arrays through unchanged,
* and handles null/undefined by returning empty arrays. Perfect for functions that
* accept both single values and arrays as input (e.g., ID | ID[]).
*
* @example
* ```ts
* import { toArray } from '@vuetify/v0'
*
* toArray('hello') // ['hello']
* toArray(['a', 'b']) // ['a', 'b']
* toArray(null) // []
* ```
*/
/**
* Converts a value to an array.
*
* @param value The value to convert.
* @template Z The type of the value.
* @returns The converted array.
*
* @see https://0.vuetifyjs.com/composables/transformers/to-array
*
* @example
* ```ts
* import { toArray } from '@vuetify/v0'
*
* const value = 'Example Value'
* const valueAsArray = toArray(value)
*
* console.log(valueAsArray) // ['Example Value']
* ```
*/
/* #__NO_SIDE_EFFECTS__ */
function toArray(value) {
	return /* @__PURE__ */ isNullOrUndefined(value) ? [] : /* @__PURE__ */ isArray(value) ? value : [value];
}

//#region src/composables/useEventListener/index.ts
/**
* @module useEventListener
*
* @see https://0.vuetifyjs.com/composables/system/use-event-listener
*
* @remarks
* Event listener composable with automatic cleanup on scope disposal.
*
* Key features:
* - Supports Window, Document, and HTMLElement targets
* - Reactive targets, events, and listeners
* - Event options support (capture, passive, once)
* - Automatic removeEventListener on unmount
* - Multiple overloads for type safety
*
* Perfect for safely managing event listeners in Vue components.
*
* @example
* ```ts
* import { useEventListener } from '@vuetify/v0'
*
* useEventListener(window, 'resize', () => {
*   console.log('window resized')
* })
* ```
*/
/**
* Attaches an event listener to a target.
*
* @param target The target to attach the event listener to.
* @param event The event to listen for.
* @param listener The event listener.
* @param options The event listener options.
* @returns A function to remove the event listener.
*
* @see https://0.vuetifyjs.com/composables/system/use-event-listener
*/
function useEventListener(target, event, listener, options) {
	const cleanups = [];
	function cleanup() {
		for (const fn of cleanups) fn();
		cleanups.length = 0;
	}
	function register(el, event, listener, options) {
		el.addEventListener(event, listener, options);
		return () => el.removeEventListener(event, listener, options);
	}
	const stopWatcher = __mf_161(() => [
		__mf_53(target),
		__mf_53(event),
		__mf_55(listener),
		__mf_53(options)
	], ([el, events, listeners, opts]) => {
		cleanup();
		if (!el) return;
		const eventList = /* @__PURE__ */ toArray(events);
		const listenerList = /* @__PURE__ */ toArray(listeners);
		for (const event of eventList) for (const listenerFn of listenerList) cleanups.push(register(el, event, listenerFn, opts));
	}, {
		immediate: true,
		flush: "post"
	});
	function stop() {
		stopWatcher();
		cleanup();
	}
	__mf_40(stop, true);
	return stop;
}
/**
* Attaches an event listener to the window.
*
* @param event The event to listen for.
* @param listener The event listener.
* @param options The event listener options.
* @template E The event type.
* @returns A function to remove the event listener.
*
* @see https://0.vuetifyjs.com/composables/system/use-event-listener
*/
function useWindowEventListener(event, listener, options) {
	return IN_BROWSER$1 ? useEventListener(window, event, listener, options) : () => {};
}

//#region src/composables/useBreakpoints/index.ts
/**
* @module useBreakpoints
*
* @see https://0.vuetifyjs.com/composables/plugins/use-breakpoints
*
* @remarks
* Responsive breakpoint detection composable with window resize handling.
*
* Key features:
* - matchMedia-based detection for zoom-accurate breakpoints
* - Six built-in breakpoints (xs, sm, md, lg, xl, xxl) with Vuetify 4 default widths
* - `isMobile` flag and configurable `mobileBreakpoint`
* - Automatic resize listener with cleanup
* - SSR-safe with hydration flush
* - Custom breakpoint configuration
*
* Perfect for responsive layouts and conditional rendering based on screen size.
*
* @example
* ```ts
* import { useBreakpoints } from '@vuetify/v0'
*
* const { current, isMobile, smAndUp } = useBreakpoints()
* console.log(current.value) // 'md'
* ```
*/
const BREAKPOINT_ORDER = [
	"xs",
	"sm",
	"md",
	"lg",
	"xl",
	"xxl"
];
/**
* Creates default breakpoint configuration.
*
* @returns The default breakpoint configuration object.
*/
function createDefaultBreakpoints() {
	return {
		mobileBreakpoint: "lg",
		breakpoints: {
			xs: 0,
			sm: 600,
			md: 840,
			lg: 1145,
			xl: 1545,
			xxl: 2138
		}
	};
}
/**
* Creates a new breakpoints instance.
*
* @param options The options for the breakpoints instance.
* @returns A new breakpoints instance.
*
* @see https://0.vuetifyjs.com/composables/plugins/use-breakpoints
*
* @example
* ```ts
* import { createBreakpoints } from '@vuetify/v0'
*
* const breakpoints = createBreakpoints({
*   namespace: 'v0:breakpoints',
*   mobileBreakpoint: 'md',
*   breakpoints: {
*     xs: 0,
*     sm: 600,
*     md: 840,
*     lg: 1145,
*     xl: 1545,
*     xxl: 2138,
*   },
* })
* ```
*/
function createBreakpoints(_options = {}) {
	const { ssr, ...options } = _options;
	const defaults = createDefaultBreakpoints();
	const { mobileBreakpoint, breakpoints } = /* @__PURE__ */ mergeDeep$1(defaults, options);
	const sorted = Object.entries(breakpoints).toSorted((a, b) => a[1] - b[1]);
	const names = sorted.map(([n]) => n);
	const mb = /* @__PURE__ */ isNumber(mobileBreakpoint) ? mobileBreakpoint : breakpoints[mobileBreakpoint] ?? breakpoints.md;
	const initialWidth = ssr ? ssr.clientWidth : IN_BROWSER$1 ? window.innerWidth : 0;
	const initialHeight = ssr ? ssr.clientHeight ?? 0 : IN_BROWSER$1 ? window.innerHeight : 0;
	const name = __mf_48("xs");
	const width = __mf_48(initialWidth);
	const height = __mf_48(initialHeight);
	const isMobile = __mf_48(false);
	const xs = __mf_48(false);
	const sm = __mf_48(false);
	const md = __mf_48(false);
	const lg = __mf_48(false);
	const xl = __mf_48(false);
	const xxl = __mf_48(false);
	const smAndUp = __mf_48(false);
	const mdAndUp = __mf_48(false);
	const lgAndUp = __mf_48(false);
	const xlAndUp = __mf_48(false);
	const smAndDown = __mf_48(false);
	const mdAndDown = __mf_48(false);
	const lgAndDown = __mf_48(false);
	const xlAndDown = __mf_48(false);
	function resolve(value, media) {
		let current = "xs";
		for (let i = sorted.length - 1; i >= 0; i--) {
			const px = sorted[i][1];
			if (media ? window.matchMedia(`(min-width: ${px}px)`).matches : value >= px) {
				current = sorted[i][0];
				break;
			}
		}
		const index = names.indexOf(current);
		/* v8 ignore next 3 -- alternate arm is defensive: mb always resolves to a number via `?? breakpoints.md` */
		const mobile = /* @__PURE__ */ isNumber(mb) ? media ? !window.matchMedia(`(min-width: ${mb}px)`).matches : value < mb : index < names.indexOf(mobileBreakpoint);
		return {
			current,
			index,
			mobile
		};
	}
	function apply({ current, mobile }) {
		const index = BREAKPOINT_ORDER.indexOf(current);
		name.value = current;
		isMobile.value = mobile;
		xs.value = current === "xs";
		sm.value = current === "sm";
		md.value = current === "md";
		lg.value = current === "lg";
		xl.value = current === "xl";
		xxl.value = current === "xxl";
		smAndUp.value = index >= 1;
		mdAndUp.value = index >= 2;
		lgAndUp.value = index >= 3;
		xlAndUp.value = index >= 4;
		smAndDown.value = index <= 1;
		mdAndDown.value = index <= 2;
		lgAndDown.value = index <= 3;
		xlAndDown.value = index <= 4;
	}
	apply(resolve(initialWidth, !ssr && IN_BROWSER$1 && SUPPORTS_MATCH_MEDIA$1));
	let listening = false;
	function listen() {
		if (listening || !IN_BROWSER$1) return;
		listening = true;
		useWindowEventListener("resize", () => {
			update();
		}, { passive: true });
	}
	function update() {
		if (!IN_BROWSER$1) return;
		listen();
		width.value = window.innerWidth;
		height.value = window.innerHeight;
		apply(resolve(width.value, SUPPORTS_MATCH_MEDIA$1));
	}
	if (!ssr) listen();
	return {
		breakpoints,
		mobileBreakpoint,
		name: __mf_44(name),
		width: __mf_44(width),
		height: __mf_44(height),
		isMobile: __mf_44(isMobile),
		xs: __mf_44(xs),
		sm: __mf_44(sm),
		md: __mf_44(md),
		lg: __mf_44(lg),
		xl: __mf_44(xl),
		xxl: __mf_44(xxl),
		smAndUp: __mf_44(smAndUp),
		mdAndUp: __mf_44(mdAndUp),
		lgAndUp: __mf_44(lgAndUp),
		xlAndUp: __mf_44(xlAndUp),
		smAndDown: __mf_44(smAndDown),
		mdAndDown: __mf_44(mdAndDown),
		lgAndDown: __mf_44(lgAndDown),
		xlAndDown: __mf_44(xlAndDown),
		ssr: !!ssr,
		update
	};
}

//#region src/composables/useRtl/adapters/adapter.ts
var RtlAdapter = class {
	/**
	* Teardown registered by `setup`. Called once via `app.onUnmount` on the
	* plugin path and available as a reachable handle on standalone paths.
	*/
	dispose;
};

//#region src/composables/useRtl/adapters/v0.ts
var V0RtlAdapter = class extends RtlAdapter {
	setup(app, context, target) {
		if (IN_BROWSER$1) {
			if (/* @__PURE__ */ isNull(target)) return;
			const targetEl = target instanceof HTMLElement ? target : /* @__PURE__ */ isString(target) ? document.querySelector(target) : document.documentElement;
			if (!targetEl) return;
			targetEl.dir = context.isRtl.value ? "rtl" : "ltr";
			this.dispose = __mf_161(context.isRtl, (value) => {
				targetEl.dir = value ? "rtl" : "ltr";
			});
		} else {
			const head = app._context?.provides?.usehead ?? app._context?.provides?.head;
			if (head?.push) {
				const entry = head.push({ htmlAttrs: { dir: context.isRtl.value ? "rtl" : "ltr" } });
				const stop = __mf_161(context.isRtl, (rtl) => entry.patch?.({ htmlAttrs: { dir: rtl ? "rtl" : "ltr" } }));
				this.dispose = () => {
					stop();
					entry.dispose?.();
				};
			}
		}
	}
};

//#region src/composables/useRtl/index.ts
/**
* @module useRtl
*
* @see https://0.vuetifyjs.com/composables/plugins/use-rtl
*
* @remarks
* RTL (right-to-left) direction composable with adapter pattern.
*
* Key features:
* - Reactive boolean direction state
* - Plugin trinity pattern (createRtlContext, createRtlPlugin, useRtl)
* - Adapter pattern for DOM integration (dir attribute)
* - Subtree overrides via context provision
*
* Independent from useLocale — Vuetify connects them via adapter.
*
* @example
* ```ts
* import { useRtl } from '@vuetify/v0'
*
* const { isRtl, toggle } = useRtl()
* toggle() // flip direction
* ```
*/
/**
* Creates a new RTL direction instance.
*
* @param options The options for the RTL instance.
* @returns A new RTL context with reactive direction state.
*
* @see https://0.vuetifyjs.com/composables/plugins/use-rtl
*/
function createRtl$1(options = {}) {
	const adapter = options.adapter ?? new V0RtlAdapter();
	const isRtl = __mf_48(options.default ?? false);
	function toggle() {
		isRtl.value = !isRtl.value;
	}
	return {
		isRtl,
		toggle,
		adapter,
		dispose: () => adapter.dispose?.()
	};
}

const IN_BROWSER = typeof window !== 'undefined';
const SUPPORTS_TOUCH = IN_BROWSER && ('ontouchstart' in window || window.navigator.maxTouchPoints > 0);
const SUPPORTS_MATCH_MEDIA = IN_BROWSER && 'matchMedia' in window && isFunction(window.matchMedia);
const PREFERS_REDUCED_MOTION = () => SUPPORTS_MATCH_MEDIA && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
IN_BROWSER && CSS?.supports?.('-webkit-backdrop-filter', 'none');
IN_BROWSER && CSS?.supports?.('field-sizing', 'content');

// Utilities
function isPlainObject(obj) {
  let proto;
  return !!obj && typeof obj === 'object' && ((proto = Object.getPrototypeOf(obj)) === Object.prototype || !proto);
}
function refElement(obj) {
  if (obj && '$el' in obj) {
    const el = obj.$el;
    if (el?.nodeType === Node.TEXT_NODE) {
      // Multi-root component, use the first element
      return el.nextElementSibling;
    }
    return el;
  }
  return obj;
}
function has(obj, key) {
  return key.every(k => Object.hasOwn(obj, k));
}
// Array of keys
function pick(obj, paths) {
  const found = {};
  for (const key of paths) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      found[key] = obj[key];
    }
  }
  return found;
}
function clamp(value, min = 0, max = 1) {
  return Math.max(min, Math.min(max, value));
}
function padEnd(str, length, char = '0') {
  return str + char.repeat(Math.max(0, length - str.length));
}
function padStart(str, length, char = '0') {
  return char.repeat(Math.max(0, length - str.length)) + str;
}
function chunk(str, size = 1) {
  const chunked = [];
  let index = 0;
  while (index < str.length) {
    chunked.push(str.substr(index, size));
    index += size;
  }
  return chunked;
}
function mergeDeep(source = {}, target = {}, arrayFn, targetCondition) {
  const out = {};
  for (const key in source) {
    out[key] = source[key];
  }
  for (const key in target) {
    const targetProperty = target[key];
    const sourceProperty = source[key];

    // Only continue deep merging if
    // both properties are plain objects
    if (isPlainObject(sourceProperty) && isPlainObject(targetProperty)) {
      out[key] = mergeDeep(sourceProperty, targetProperty);
      continue;
    }
    out[key] = targetProperty;
  }
  return out;
}
function toKebabCase(str = '') {
  if (toKebabCase.cache.has(str)) return toKebabCase.cache.get(str);
  const kebab = str.replace(/[^a-z]/gi, '-').replace(/\B([A-Z])/g, '-$1').toLowerCase();
  toKebabCase.cache.set(str, kebab);
  return kebab;
}
toKebabCase.cache = new Map();

/** Array.includes but value can be any type */
function includes(arr, val) {
  return arr.includes(val);
}
function getActiveElement() {
  let active = document.activeElement;
  while (active?.shadowRoot?.activeElement) {
    active = active.shadowRoot.activeElement;
  }
  return active;
}

class Box {
  constructor(args) {
    if (isElement(args)) {
      const pageScale = document.body.currentCSSZoom ?? 1;
      const factor = 1 + (1 - pageScale) / pageScale;
      const {
        x,
        y,
        width,
        height
      } = args.getBoundingClientRect();
      this.x = x * factor;
      this.y = y * factor;
      this.width = width * factor;
      this.height = height * factor;
    } else {
      this.x = args.x;
      this.y = args.y;
      this.width = args.width;
      this.height = args.height;
    }
  }
  get top() {
    return this.y;
  }
  get bottom() {
    return this.y + this.height;
  }
  get left() {
    return this.x;
  }
  get right() {
    return this.x + this.width;
  }
}

/**
 * WCAG 3.0 APCA perceptual contrast algorithm from https://github.com/Myndex/SAPC-APCA
 * @licence https://www.w3.org/Consortium/Legal/2015/copyright-software-and-document
 * @see https://www.w3.org/WAI/GL/task-forces/silver/wiki/Visual_Contrast_of_Text_Subgroup
 */
// Types

// MAGICAL NUMBERS

// sRGB Conversion to Relative Luminance (Y)

// Transfer Curve (aka "Gamma") for sRGB linearization
// Simple power curve vs piecewise described in docs
// Essentially, 2.4 best models actual display
// characteristics in combination with the total method
const mainTRC = 2.4;
const Rco = 0.2126729; // sRGB Red Coefficient (from matrix)
const Gco = 0.7151522; // sRGB Green Coefficient (from matrix)
const Bco = 0.0721750; // sRGB Blue Coefficient (from matrix)

// For Finding Raw SAPC Contrast from Relative Luminance (Y)

// Constants for SAPC Power Curve Exponents
// One pair for normal text, and one for reverse
// These are the "beating heart" of SAPC
const normBG = 0.55;
const normTXT = 0.58;
const revTXT = 0.57;
const revBG = 0.62;

// For Clamping and Scaling Values

const blkThrs = 0.03; // Level that triggers the soft black clamp
const blkClmp = 1.45; // Exponent for the soft black clamp curve
const deltaYmin = 0.0005; // Lint trap
const scaleBoW = 1.25; // Scaling for dark text on light
const scaleWoB = 1.25; // Scaling for light text on dark
const loConThresh = 0.078; // Threshold for new simple offset scale
const loConFactor = 12.82051282051282; // = 1/0.078,
const loConOffset = 0.06; // The simple offset
const loClip = 0.001; // Output clip (lint trap #2)

function APCAcontrast(text, background) {
  // Linearize sRGB
  const Rtxt = (text.r / 255) ** mainTRC;
  const Gtxt = (text.g / 255) ** mainTRC;
  const Btxt = (text.b / 255) ** mainTRC;
  const Rbg = (background.r / 255) ** mainTRC;
  const Gbg = (background.g / 255) ** mainTRC;
  const Bbg = (background.b / 255) ** mainTRC;

  // Apply the standard coefficients and sum to Y
  let Ytxt = Rtxt * Rco + Gtxt * Gco + Btxt * Bco;
  let Ybg = Rbg * Rco + Gbg * Gco + Bbg * Bco;

  // Soft clamp Y when near black.
  // Now clamping all colors to prevent crossover errors
  if (Ytxt <= blkThrs) Ytxt += (blkThrs - Ytxt) ** blkClmp;
  if (Ybg <= blkThrs) Ybg += (blkThrs - Ybg) ** blkClmp;

  // Return 0 Early for extremely low ∆Y (lint trap #1)
  if (Math.abs(Ybg - Ytxt) < deltaYmin) return 0.0;

  // SAPC CONTRAST

  let outputContrast; // For weighted final values
  if (Ybg > Ytxt) {
    // For normal polarity, black text on white
    // Calculate the SAPC contrast value and scale

    const SAPC = (Ybg ** normBG - Ytxt ** normTXT) * scaleBoW;

    // NEW! SAPC SmoothScale™
    // Low Contrast Smooth Scale Rollout to prevent polarity reversal
    // and also a low clip for very low contrasts (lint trap #2)
    // much of this is for very low contrasts, less than 10
    // therefore for most reversing needs, only loConOffset is important
    outputContrast = SAPC < loClip ? 0.0 : SAPC < loConThresh ? SAPC - SAPC * loConFactor * loConOffset : SAPC - loConOffset;
  } else {
    // For reverse polarity, light text on dark
    // WoB should always return negative value.

    const SAPC = (Ybg ** revBG - Ytxt ** revTXT) * scaleWoB;
    outputContrast = SAPC > -loClip ? 0.0 : SAPC > -loConThresh ? SAPC - SAPC * loConFactor * loConOffset : SAPC + loConOffset;
  }
  return outputContrast * 100;
}

// Types

const delta = 0.20689655172413793; // 6÷29

const cielabForwardTransform = t => t > delta ** 3 ? Math.cbrt(t) : t / (3 * delta ** 2) + 4 / 29;
const cielabReverseTransform = t => t > delta ? t ** 3 : 3 * delta ** 2 * (t - 4 / 29);
function fromXYZ$1(xyz) {
  const transform = cielabForwardTransform;
  const transformedY = transform(xyz[1]);
  return [116 * transformedY - 16, 500 * (transform(xyz[0] / 0.95047) - transformedY), 200 * (transformedY - transform(xyz[2] / 1.08883))];
}
function toXYZ$1(lab) {
  const transform = cielabReverseTransform;
  const Ln = (lab[0] + 16) / 116;
  return [transform(Ln + lab[1] / 500) * 0.95047, transform(Ln), transform(Ln - lab[2] / 200) * 1.08883];
}

// Utilities
// For converting XYZ to sRGB
const srgbForwardMatrix = [[3.2406, -1.5372, -0.4986], [-0.9689, 1.8758, 0.0415], [0.0557, -0.204, 1.0570]];

// Forward gamma adjust
const srgbForwardTransform = C => C <= 0.0031308 ? C * 12.92 : 1.055 * C ** (1 / 2.4) - 0.055;

// For converting sRGB to XYZ
const srgbReverseMatrix = [[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]];

// Reverse gamma adjust
const srgbReverseTransform = C => C <= 0.04045 ? C / 12.92 : ((C + 0.055) / 1.055) ** 2.4;
function fromXYZ(xyz) {
  const rgb = Array(3);
  const transform = srgbForwardTransform;
  const matrix = srgbForwardMatrix;

  // Matrix transform, then gamma adjustment
  for (let i = 0; i < 3; ++i) {
    // Rescale back to [0, 255]
    rgb[i] = Math.round(clamp(transform(matrix[i][0] * xyz[0] + matrix[i][1] * xyz[1] + matrix[i][2] * xyz[2])) * 255);
  }
  return {
    r: rgb[0],
    g: rgb[1],
    b: rgb[2]
  };
}
function toXYZ({
  r,
  g,
  b
}) {
  const xyz = [0, 0, 0];
  const transform = srgbReverseTransform;
  const matrix = srgbReverseMatrix;

  // Rescale from [0, 255] to [0, 1] then adjust sRGB gamma to linear RGB
  r = transform(r / 255);
  g = transform(g / 255);
  b = transform(b / 255);

  // Matrix color space transform
  for (let i = 0; i < 3; ++i) {
    xyz[i] = matrix[i][0] * r + matrix[i][1] * g + matrix[i][2] * b;
  }
  return xyz;
}

// Utilities
const cssColorRe = /^(?<fn>(?:rgb|hsl)a?)\((?<values>.+)\)/;
const mappers = {
  rgb: (r, g, b, a) => ({
    r,
    g,
    b,
    a
  }),
  rgba: (r, g, b, a) => ({
    r,
    g,
    b,
    a
  }),
  hsl: (h, s, l, a) => HSLtoRGB({
    h,
    s,
    l,
    a
  }),
  hsla: (h, s, l, a) => HSLtoRGB({
    h,
    s,
    l,
    a
  }),
  hsv: (h, s, v, a) => HSVtoRGB({
    h,
    s,
    v,
    a
  }),
  hsva: (h, s, v, a) => HSVtoRGB({
    h,
    s,
    v,
    a
  })
};
function parseColor(color) {
  if (isNumber(color)) {
    if (isNaN(color) || color < 0 || color > 0xFFFFFF) {
      // int can't have opacity
      consoleWarn(`'${color}' is not a valid hex color`);
    }
    return {
      r: (color & 0xFF0000) >> 16,
      g: (color & 0xFF00) >> 8,
      b: color & 0xFF
    };
  } else if (isString(color) && cssColorRe.test(color)) {
    const {
      groups
    } = color.match(cssColorRe);
    const {
      fn,
      values
    } = groups;
    const realValues = values.split(/,\s*|\s*\/\s*|\s+/).map((v, i) => {
      if (v.endsWith('%') ||
      // unitless slv are %
      i > 0 && i < 3 && ['hsl', 'hsla', 'hsv', 'hsva'].includes(fn)) {
        return parseFloat(v) / 100;
      } else {
        return parseFloat(v);
      }
    });
    return mappers[fn](...realValues);
  } else if (isString(color)) {
    let hex = color.startsWith('#') ? color.slice(1) : color;
    if ([3, 4].includes(hex.length)) {
      hex = hex.split('').map(char => char + char).join('');
    } else if (![6, 8].includes(hex.length)) {
      consoleWarn(`'${color}' is not a valid hex(a) color`);
    }
    const int = parseInt(hex, 16);
    if (isNaN(int) || int < 0 || int > 0xFFFFFFFF) {
      consoleWarn(`'${color}' is not a valid hex(a) color`);
    }
    return HexToRGB(hex);
  } else if (isObject(color)) {
    if (has(color, ['r', 'g', 'b'])) {
      return color;
    } else if (has(color, ['h', 's', 'l'])) {
      return HSVtoRGB(HSLtoHSV(color));
    } else if (has(color, ['h', 's', 'v'])) {
      return HSVtoRGB(color);
    }
  }
  throw new TypeError(`Invalid color: ${isNullOrUndefined(color) ? color : String(color) || color.constructor.name}\nExpected #hex, #hexa, rgb(), rgba(), hsl(), hsla(), object or number`);
}

/** Converts HSVA to RGBA. Based on formula from https://en.wikipedia.org/wiki/HSL_and_HSV */
function HSVtoRGB(hsva) {
  const {
    h,
    s,
    v,
    a
  } = hsva;
  const f = n => {
    const k = (n + h / 60) % 6;
    return v - v * s * Math.max(Math.min(k, 4 - k, 1), 0);
  };
  const rgb = [f(5), f(3), f(1)].map(v => Math.round(v * 255));
  return {
    r: rgb[0],
    g: rgb[1],
    b: rgb[2],
    a
  };
}
function HSLtoRGB(hsla) {
  return HSVtoRGB(HSLtoHSV(hsla));
}
function HSLtoHSV(hsl) {
  const {
    h,
    s,
    l,
    a
  } = hsl;
  const v = l + s * Math.min(l, 1 - l);
  const sprime = v === 0 ? 0 : 2 - 2 * l / v;
  return {
    h,
    s: sprime,
    v,
    a
  };
}
function toHex(v) {
  const h = Math.round(v).toString(16);
  return ('00'.substr(0, 2 - h.length) + h).toUpperCase();
}
function RGBtoHex({
  r,
  g,
  b,
  a
}) {
  return `#${[toHex(r), toHex(g), toHex(b), isNumber(a) ? toHex(Math.round(a * 255)) : ''].join('')}`;
}
function HexToRGB(hex) {
  hex = parseHex(hex);
  let [r, g, b, a] = chunk(hex, 2).map(c => parseInt(c, 16));
  a = isNumber(a) ? a / 255 : a;
  return {
    r,
    g,
    b,
    a
  };
}
function parseHex(hex) {
  if (hex.startsWith('#')) {
    hex = hex.slice(1);
  }
  hex = hex.replace(/([^0-9a-f])/gi, 'F');
  if (hex.length === 3 || hex.length === 4) {
    hex = hex.split('').map(x => x + x).join('');
  }
  if (hex.length !== 6) {
    hex = padEnd(padEnd(hex, 6), 8, 'F');
  }
  return hex;
}
function lighten(value, amount) {
  const lab = fromXYZ$1(toXYZ(value));
  lab[0] = lab[0] + amount * 10;
  return fromXYZ(toXYZ$1(lab));
}
function darken(value, amount) {
  const lab = fromXYZ$1(toXYZ(value));
  lab[0] = lab[0] - amount * 10;
  return fromXYZ(toXYZ$1(lab));
}

/**
 * Calculate the relative luminance of a given color
 * @see https://www.w3.org/TR/WCAG20/#relativeluminancedef
 */
function getLuma(color) {
  const rgb = parseColor(color);
  return toXYZ(rgb)[1];
}
function hasLightForeground(color) {
  const blackContrast = Math.abs(APCAcontrast(parseColor(0), parseColor(color)));
  const whiteContrast = Math.abs(APCAcontrast(parseColor(0xffffff), parseColor(color)));

  // TODO: warn about poor color selections
  // const contrastAsText = Math.abs(APCAcontrast(colorVal, colorToInt(theme.colors.background)))
  // const minContrast = Math.max(blackContrast, whiteContrast)
  // if (minContrast < 60) {
  //   consoleInfo(`${key} theme color ${color} has poor contrast (${minContrast.toFixed()}%)`)
  // } else if (contrastAsText < 60 && !['background', 'surface'].includes(color)) {
  //   consoleInfo(`${key} theme color ${color} has poor contrast as text (${contrastAsText.toFixed()}%)`)
  // }

  // Prefer white text if both have an acceptable contrast ratio
  return whiteContrast > Math.min(blackContrast, 50);
}

// Types
/**
 * Creates a factory function for props definitions.
 * This is used to define props in a composable then override
 * default values in an implementing component.
 *
 * @example Simplified signature
 * (props: Props) => (defaults?: Record<keyof props, any>) => Props
 *
 * @example Usage
 * const makeProps = propsFactory({
 *   foo: String,
 * })
 *
 * defineComponent({
 *   props: {
 *     ...makeProps({
 *       foo: 'a',
 *     }),
 *   },
 *   setup (props) {
 *     // would be "string | undefined", now "string" because a default has been provided
 *     props.foo
 *   },
 * }
 */
function propsFactory(props, source) {
  return defaults => {
    return Object.keys(props).reduce((obj, prop) => {
      const isObjectDefinition = isObject(props[prop]);
      const definition = isObjectDefinition ? props[prop] : {
        type: props[prop]
      };
      if (defaults && prop in defaults) {
        obj[prop] = {
          ...definition,
          default: defaults[prop]
        };
      } else {
        obj[prop] = definition;
      }
      if (source && !obj[prop].source) {
        obj[prop].source = source;
      }
      return obj;
    }, {});
  };
}

/**
 * Like `Partial<T>` but doesn't care what the value is
 */

// Copied from Vue

// Utilities
function getCurrentInstance(name, message) {
  const vm = __mf_101();
  if (!vm) {
    throw new Error(`[Vuetify] ${name} ${'must be called from inside a setup function'}`);
  }
  return vm;
}
function getCurrentInstanceName(name = 'composables') {
  const vm = getCurrentInstance(name).type;
  return toKebabCase(vm?.aliasName || vm?.name);
}

// Utilities
function injectSelf(key, vm = getCurrentInstance('injectSelf')) {
  const {
    provides
  } = vm;
  if (provides && key in provides) {
    // TS doesn't allow symbol as index type
    return provides[key];
  }
  return undefined;
}

// Utilities
const DefaultsSymbol = Symbol.for('vuetify:defaults');
const RootDefaultsSymbol = Symbol.for('vuetify:defaults:root');
function createDefaults(options) {
  return __mf_45(options);
}
function injectDefaults() {
  const defaults = __mf_112(DefaultsSymbol);
  if (!defaults) throw new Error('[Vuetify] Could not find defaults instance');
  return defaults;
}
function propIsDefined(vnode, prop) {
  return vnode.props && (typeof vnode.props[prop] !== 'undefined' || typeof vnode.props[toKebabCase(prop)] !== 'undefined');
}
function internalUseDefaults(props = {}, name, defaults = injectDefaults()) {
  const vm = getCurrentInstance('useDefaults');
  name = name ?? vm.type.name ?? vm.type.__name;
  if (!name) {
    throw new Error('[Vuetify] Could not determine component name');
  }
  const componentDefaults = __mf_80(() => defaults.value?.[props._as ?? name]);
  const _props = new Proxy(props, {
    get(target, prop) {
      const propValue = Reflect.get(target, prop);
      if (prop === 'class' || prop === 'style') {
        return [componentDefaults.value?.[prop], propValue].filter(v => v != null);
      }
      if (propIsDefined(vm.vnode, prop)) return propValue;
      const _componentDefault = componentDefaults.value?.[prop];
      if (_componentDefault !== undefined) return _componentDefault;
      const _globalDefault = defaults.value?.global?.[prop];
      if (_globalDefault !== undefined) return _globalDefault;
      return propValue;
    }
  });
  const _subcomponentDefaults = __mf_48();
  __mf_162(() => {
    if (componentDefaults.value) {
      const subComponents = Object.entries(componentDefaults.value).filter(([key]) => key.startsWith(key[0].toUpperCase()));
      _subcomponentDefaults.value = subComponents.length ? Object.fromEntries(subComponents) : undefined;
    } else {
      _subcomponentDefaults.value = undefined;
    }
  });
  function provideSubDefaults() {
    const injected = injectSelf(DefaultsSymbol, vm);
    __mf_134(DefaultsSymbol, __mf_80(() => {
      return _subcomponentDefaults.value ? mergeDeep(injected?.value ?? {}, _subcomponentDefaults.value) : injected?.value;
    }));
  }
  return {
    props: _props,
    provideSubDefaults
  };
}
function useDefaults(props = {}, name) {
  const {
    props: _props,
    provideSubDefaults
  } = internalUseDefaults(props, name);
  provideSubDefaults();
  return _props;
}

// Composables
// No props
// Object Props
// Implementation
function defineComponent(options) {
  options._setup = options._setup ?? options.setup;
  if (!options.name) {
    consoleWarn('The component is missing an explicit name, unable to generate default prop value');
    return options;
  }
  if (options._setup) {
    options.props = propsFactory(options.props ?? {}, options.name)();
    const propKeys = Object.keys(options.props).filter(key => key !== 'class' && key !== 'style');
    options.filterProps = function filterProps(props) {
      return pick(props, propKeys);
    };
    options.props._as = String;
    options.setup = function setup(props, ctx) {
      const defaults = injectDefaults();

      // Skip props proxy if defaults are not provided
      if (!defaults.value) return options._setup(props, ctx);
      const {
        props: _props,
        provideSubDefaults
      } = internalUseDefaults(props, props._as ?? options.name, defaults);
      const setupBindings = options._setup(_props, ctx);
      provideSubDefaults();
      return setupBindings;
    };
  }
  return options;
}

// No argument - simple default slot

// Generic constructor argument - generic props and slots

// Slots argument - simple slots

// Implementation
function genericComponent(exposeDefaults = true) {
  return options => (exposeDefaults ? defineComponent : __mf_93)(options);
}

// Adds a filterProps method to the component options

// https://github.com/vuejs/core/pull/10557

// not a vue Component

// Utilities

const easingPatterns = {
  linear: t => t,
  easeInQuad: t => t ** 2,
  easeOutQuad: t => t * (2 - t),
  easeInOutQuad: t => t < 0.5 ? 2 * t ** 2 : -1 + (4 - 2 * t) * t,
  easeInCubic: t => t ** 3,
  easeOutCubic: t => --t ** 3 + 1,
  easeInOutCubic: t => t < 0.5 ? 4 * t ** 3 : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1,
  easeInQuart: t => t ** 4,
  easeOutQuart: t => 1 - --t ** 4,
  easeInOutQuart: t => t < 0.5 ? 8 * t ** 4 : 1 - 8 * --t ** 4,
  easeInQuint: t => t ** 5,
  easeOutQuint: t => 1 + --t ** 5,
  easeInOutQuint: t => t < 0.5 ? 16 * t ** 5 : 1 + 16 * --t ** 5,
  instant: t => 1
};

// Utilities
const IconValue = [String, Function, Object, Array];
const IconSymbol = Symbol.for('vuetify:icons');
const makeIconProps = propsFactory({
  icon: {
    type: IconValue
  },
  // Could not remove this and use makeTagProps, types complained because it is not required
  tag: {
    type: [String, Object, Function],
    required: true
  }
}, 'icon');
genericComponent()({
  name: 'VComponentIcon',
  props: makeIconProps(),
  setup(props, {
    slots
  }) {
    return () => {
      const Icon = props.icon;
      return __mf_91(props.tag, null, {
        default: () => [props.icon ? __mf_91(Icon, null, null) : slots.default?.()]
      });
    };
  }
});
const VSvgIcon = defineComponent({
  name: 'VSvgIcon',
  inheritAttrs: false,
  props: makeIconProps(),
  setup(props, {
    attrs
  }) {
    return () => {
      return __mf_91(props.tag, __mf_118(attrs, {
        "style": null
      }), {
        default: () => [__mf_84("svg", {
          "class": "v-icon__svg",
          "xmlns": "http://www.w3.org/2000/svg",
          "viewBox": "0 0 24 24",
          "role": "img",
          "aria-hidden": "true"
        }, [Array.isArray(props.icon) ? props.icon.map(path => Array.isArray(path) ? __mf_84("path", {
          "d": path[0],
          "fill-opacity": path[1]
        }, null) : __mf_84("path", {
          "d": path
        }, null)) : __mf_84("path", {
          "d": props.icon
        }, null)])]
      });
    };
  }
});
defineComponent({
  name: 'VLigatureIcon',
  props: makeIconProps(),
  setup(props) {
    return () => {
      return __mf_91(props.tag, null, {
        default: () => [props.icon]
      });
    };
  }
});
const VClassIcon = defineComponent({
  name: 'VClassIcon',
  props: makeIconProps(),
  setup(props) {
    return () => {
      return __mf_91(props.tag, {
        "class": __mf_58(props.icon)
      }, null);
    };
  }
});

// Composables

// Types

const aliases = {
  collapse: 'mdi-chevron-up',
  complete: 'mdi-check',
  cancel: 'mdi-close-circle',
  close: 'mdi-close',
  delete: 'mdi-close-circle',
  // delete (e.g. v-chip close)
  clear: 'mdi-close-circle',
  success: 'mdi-check-circle',
  info: 'mdi-information',
  warning: 'mdi-alert-circle',
  error: 'mdi-close-circle',
  prev: 'mdi-chevron-left',
  next: 'mdi-chevron-right',
  checkboxOn: 'mdi-checkbox-marked',
  checkboxOff: 'mdi-checkbox-blank-outline',
  checkboxIndeterminate: 'mdi-minus-box',
  delimiter: 'mdi-circle',
  // for carousel
  sortAsc: 'mdi-arrow-up',
  sortDesc: 'mdi-arrow-down',
  expand: 'mdi-chevron-down',
  menu: 'mdi-menu',
  subgroup: 'mdi-menu-down',
  dropdown: 'mdi-menu-down',
  radioOn: 'mdi-radiobox-marked',
  radioOff: 'mdi-radiobox-blank',
  edit: 'mdi-pencil',
  ratingEmpty: 'mdi-star-outline',
  ratingFull: 'mdi-star',
  ratingHalf: 'mdi-star-half-full',
  loading: 'mdi-cached',
  first: 'mdi-page-first',
  last: 'mdi-page-last',
  unfold: 'mdi-unfold-more-horizontal',
  file: 'mdi-paperclip',
  plus: 'mdi-plus',
  minus: 'mdi-minus',
  calendar: 'mdi-calendar',
  clock: 'mdi-clock-outline',
  treeviewCollapse: 'mdi-menu-down',
  treeviewExpand: 'mdi-menu-right',
  tableGroupCollapse: 'mdi-chevron-down',
  tableGroupExpand: 'mdi-chevron-right',
  eyeDropper: 'mdi-eyedropper',
  upload: 'mdi-cloud-upload',
  color: 'mdi-palette',
  command: 'mdi-apple-keyboard-command',
  ctrl: 'mdi-apple-keyboard-control',
  space: 'mdi-keyboard-space',
  shift: 'mdi-apple-keyboard-shift',
  alt: 'mdi-apple-keyboard-option',
  enter: 'mdi-keyboard-return',
  arrowup: 'mdi-arrow-up',
  arrowdown: 'mdi-arrow-down',
  arrowleft: 'mdi-arrow-left',
  arrowright: 'mdi-arrow-right',
  backspace: 'mdi-backspace',
  play: 'mdi-play',
  pause: 'mdi-pause',
  fullscreen: 'mdi-fullscreen',
  fullscreenExit: 'mdi-fullscreen-exit',
  volumeHigh: 'mdi-volume-high',
  volumeMedium: 'mdi-volume-medium',
  volumeLow: 'mdi-volume-low',
  volumeOff: 'mdi-volume-variant-off',
  search: 'mdi-magnify',
  eye: 'mdi-eye',
  eyeOff: 'mdi-eye-off'
};
const mdi = {
  // Not using mergeProps here, functional components merge props by default (?)
  component: props => __mf_104(VClassIcon, {
    ...props,
    class: 'mdi'
  })
};

// Composables
function genDefaults$3() {
  return {
    svg: {
      component: VSvgIcon
    },
    class: {
      component: VClassIcon
    }
  };
}
function createIcons(options) {
  const sets = genDefaults$3();
  const defaultSet = options?.defaultSet ?? 'mdi';
  if (defaultSet === 'mdi' && !sets.mdi) {
    sets.mdi = mdi;
  }
  return mergeDeep({
    defaultSet,
    sets,
    aliases: {
      ...aliases,
      /* eslint-disable max-len */
      vuetify: ['M8.2241 14.2009L12 21L22 3H14.4459L8.2241 14.2009Z', ['M7.26303 12.4733L7.00113 12L2 3H12.5261C12.5261 3 12.5261 3 12.5261 3L7.26303 12.4733Z', 0.6]],
      'vuetify-outline': 'svg:M7.26 12.47 12.53 3H2L7.26 12.47ZM14.45 3 8.22 14.2 12 21 22 3H14.45ZM18.6 5 12 16.88 10.51 14.2 15.62 5ZM7.26 8.35 5.4 5H9.13L7.26 8.35Z',
      'vuetify-play': ['m6.376 13.184-4.11-7.192C1.505 4.66 2.467 3 4.003 3h8.532l-.953 1.576-.006.01-.396.677c-.429.732-.214 1.507.194 2.015.404.503 1.092.878 1.869.806a3.72 3.72 0 0 1 1.005.022c.276.053.434.143.523.237.138.146.38.635-.25 2.09-.893 1.63-1.553 1.722-1.847 1.677-.213-.033-.468-.158-.756-.406a4.95 4.95 0 0 1-.8-.927c-.39-.564-1.04-.84-1.66-.846-.625-.006-1.316.27-1.693.921l-.478.826-.911 1.506Z', ['M9.093 11.552c.046-.079.144-.15.32-.148a.53.53 0 0 1 .43.207c.285.414.636.847 1.046 1.2.405.35.914.662 1.516.754 1.334.205 2.502-.698 3.48-2.495l.014-.028.013-.03c.687-1.574.774-2.852-.005-3.675-.37-.391-.861-.586-1.333-.676a5.243 5.243 0 0 0-1.447-.044c-.173.016-.393-.073-.54-.257-.145-.18-.127-.316-.082-.392l.393-.672L14.287 3h5.71c1.536 0 2.499 1.659 1.737 2.992l-7.997 13.996c-.768 1.344-2.706 1.344-3.473 0l-3.037-5.314 1.377-2.278.004-.006.004-.007.481-.831Z', 0.6]]
      /* eslint-enable max-len */
    }
  }, options);
}

// Utilities

// Types

function useToggleScope(source, fn) {
  let scope;
  function start() {
    scope = __mf_31();
    scope.run(() => fn.length ? fn(() => {
      scope?.stop();
      start();
    }) : fn());
  }
  __mf_161(source, active => {
    if (active && !scope) {
      start();
    } else if (!active) {
      scope?.stop();
      scope = undefined;
    }
  }, {
    immediate: true
  });
  __mf_40(() => {
    scope?.stop();
  });
}

// Composables
const ExternalValueSymbol = Symbol('vuetify:external-value');
function getExternalValue() {
  return this[ExternalValueSymbol]();
}

// Composables
function useProxiedModel(props, prop, defaultValue, transformIn = v => v, transformOut = v => v) {
  const vm = getCurrentInstance('useProxiedModel');
  const internal = __mf_45(!isUndefined(props[prop]) ? props[prop] : defaultValue);
  const kebabProp = toKebabCase(prop);
  const checkKebab = kebabProp !== prop;
  function hasProp(key) {
    return Object.hasOwn(vm.vnode.props ?? {}, key);
  }
  const isControlled = checkKebab ? __mf_80(() => {
    void props[prop];
    return (hasProp(prop) || hasProp(kebabProp)) && (hasProp(`onUpdate:${prop}`) || hasProp(`onUpdate:${kebabProp}`));
  }) : __mf_80(() => {
    void props[prop];
    return hasProp(prop) && hasProp(`onUpdate:${prop}`);
  });
  useToggleScope(() => !isControlled.value, () => {
    __mf_161(() => props[prop], val => {
      internal.value = val;
    });
  });
  const model = __mf_80({
    get() {
      const externalValue = props[prop];
      return transformIn(isControlled.value ? externalValue : internal.value);
    },
    set(internalValue) {
      const newValue = transformOut(internalValue);
      const value = __mf_50(isControlled.value ? props[prop] : internal.value);
      if (value === newValue || transformIn(value) === internalValue) {
        return;
      }
      internal.value = newValue;
      vm?.emit(`update:${prop}`, newValue);
    }
  });
  Object.defineProperties(model, {
    [ExternalValueSymbol]: {
      value: () => isControlled.value ? props[prop] : internal.value
    },
    externalValue: {
      get: getExternalValue
    }
  });
  return model;
}

const en = {
  badge: 'Badge',
  open: 'Open',
  close: 'Close',
  dismiss: 'Dismiss',
  confirmEdit: {
    ok: 'OK',
    cancel: 'Cancel'
  },
  dataIterator: {
    noResultsText: 'No matching records found',
    loadingText: 'Loading items...'
  },
  dataTable: {
    itemsPerPageText: 'Rows per page:',
    ariaLabel: {
      sortDescending: 'Sorted descending.',
      sortAscending: 'Sorted ascending.',
      sortNone: 'Not sorted.',
      activateNone: 'Activate to remove sorting.',
      activateDescending: 'Activate to sort descending.',
      activateAscending: 'Activate to sort ascending.',
      selectRow: 'Select row',
      selectAll: 'Select all',
      selectGroup: 'Select group'
    },
    sortBy: 'Sort by'
  },
  dataFooter: {
    itemsPerPageText: 'Items per page:',
    itemsPerPageAll: 'All',
    nextPage: 'Next page',
    prevPage: 'Previous page',
    firstPage: 'First page',
    lastPage: 'Last page',
    pageText: '{0}-{1} of {2}'
  },
  dateRangeInput: {
    divider: 'to'
  },
  monthPicker: {
    title: 'Select month',
    itemsSelected: '{0} selected',
    header: 'Enter month',
    range: {
      title: 'Select months',
      header: 'Enter months'
    },
    ariaLabel: {
      previousYear: 'Previous year',
      nextYear: 'Next year',
      selectYear: 'Select year',
      currentMonth: 'Current month, {0}'
    }
  },
  datePicker: {
    itemsSelected: '{0} selected',
    range: {
      title: 'Select dates',
      header: 'Enter dates'
    },
    title: 'Select date',
    header: 'Enter date',
    input: {
      placeholder: 'Enter date'
    },
    ariaLabel: {
      previousMonth: 'Previous month',
      nextMonth: 'Next month',
      selectYear: 'Select year',
      previousYear: 'Previous year',
      nextYear: 'Next year',
      selectMonth: 'Select month',
      selectDate: '{0}',
      // Full date format
      currentDate: 'Today, {0}'
    }
  },
  noDataText: 'No data available',
  carousel: {
    prev: 'Previous visual',
    next: 'Next visual',
    ariaLabel: {
      delimiter: 'Carousel slide {0} of {1}'
    }
  },
  calendar: {
    moreEvents: '{0} more',
    today: 'Today'
  },
  heatmap: {
    less: 'Less',
    more: 'More'
  },
  input: {
    clear: 'Clear {0}',
    prependAction: '{0} prepended action',
    appendAction: '{0} appended action',
    otp: 'Enter verification code'
  },
  fileInput: {
    counter: '{0} files',
    counterSize: '{0} files ({1} in total)'
  },
  fileUpload: {
    title: 'Drag and drop files here',
    divider: 'or',
    browse: 'Browse Files'
  },
  timePicker: {
    am: 'AM',
    pm: 'PM',
    title: 'Select Time',
    hour: 'Hour',
    minute: 'Minute',
    second: 'Second',
    notAllowed: 'Value is not allowed'
  },
  passwordInput: {
    toggle: 'Show password'
  },
  pagination: {
    ariaLabel: {
      root: 'Pagination Navigation',
      next: 'Next page',
      previous: 'Previous page',
      page: 'Go to page {0}',
      currentPage: 'Page {0}, Current page',
      first: 'First page',
      last: 'Last page'
    }
  },
  stepper: {
    next: 'Next',
    prev: 'Previous'
  },
  rating: {
    ariaLabel: {
      item: 'Rating {0} of {1}'
    }
  },
  rangeSlider: {
    ariaLabel: {
      start: 'Minimum',
      end: 'Maximum'
    }
  },
  splitBtn: {
    menu: 'More options'
  },
  loading: 'Loading...',
  infiniteScroll: {
    loadMore: 'Load more',
    empty: 'No more'
  },
  rules: {
    required: 'This field is required',
    email: 'Please enter a valid email',
    number: 'This field can only contain numbers',
    integer: 'This field can only contain integer values',
    capital: 'This field can only contain uppercase letters',
    maxLength: 'You must enter a maximum of {0} characters',
    minLength: 'You must enter a minimum of {0} characters',
    strictLength: 'The length of the entered field is invalid',
    exclude: 'The {0} character is not allowed',
    notEmpty: 'Please choose at least one value',
    pattern: 'Invalid format'
  },
  command: {
    search: 'Type a command or search...'
  },
  hotkey: {
    then: 'then',
    ctrl: 'Ctrl',
    command: 'Command',
    space: 'Space',
    shift: 'Shift',
    alt: 'Alt',
    enter: 'Enter',
    escape: 'Escape',
    upArrow: 'Up Arrow',
    downArrow: 'Down Arrow',
    leftArrow: 'Left Arrow',
    rightArrow: 'Right Arrow',
    backspace: 'Backspace',
    option: 'Option',
    plus: 'plus',
    shortcut: 'Keyboard shortcut, {0}',
    or: 'or'
  },
  media: {
    play: 'Play',
    pause: 'Pause',
    seek: 'Seek',
    volume: 'Volume',
    mute: 'Mute',
    unmute: 'Unmute',
    enterFullscreen: 'Full screen',
    exitFullscreen: 'Exit full screen'
  },
  colorPicker: {
    ariaLabel: {
      eyedropper: 'Select color with eyedropper',
      hueSlider: 'Hue',
      alphaSlider: 'Alpha',
      redInput: 'Red value',
      greenInput: 'Green value',
      blueInput: 'Blue value',
      alphaInput: 'Alpha value',
      hueInput: 'Hue value',
      saturationInput: 'Saturation value',
      lightnessInput: 'Lightness value',
      hexInput: 'HEX value',
      hexaInput: 'HEX with alpha value',
      changeFormat: 'Change color format'
    }
  }
};

// Composables
const LANG_PREFIX = '$vuetify.';
const replace = (str, params) => {
  return str.replace(/\{(\d+)\}/g, (match, index) => {
    return String(params[Number(index)]);
  });
};
function selectLocale(bundle, locale) {
  if (!bundle.has(locale)) bundle.register({
    id: locale
  });
  if (bundle.selectedId.value !== locale) bundle.select(locale);
}
function createBundle(locale, fallbackLocale, catalogs) {
  const bundle = createLocale$1({
    fallback: fallbackLocale,
    messages: catalogs
  });
  selectLocale(bundle, locale);
  return bundle;
}
const createTranslateFunction = (current, fallback, messages) => {
  // keep computed instead of watch to avoid server-side memory leak
  // since createBundle writes reactive state it reads, we caching + hacks for computed to act like watch
  let lastEditCount = 0;
  const snapshot = __mf_80(() => ({
    key: ++lastEditCount,
    current: current.value,
    fallback: fallback.value,
    messages: JSON.parse(JSON.stringify(messages.value)) // hack for deep tracking
  }));
  let cache;
  const bundle = __mf_80(() => {
    const {
      key,
      current,
      fallback,
      messages
    } = snapshot.value;
    if (cache?.key !== key) {
      cache = {
        key,
        bundle: createBundle(current, fallback, messages)
      };
    }
    return cache.bundle;
  });
  return (key, ...params) => {
    if (!key.startsWith(LANG_PREFIX)) {
      return replace(key, params);
    }
    const found = bundle.value.ti(key.slice(LANG_PREFIX.length), ...params);
    if (!isString(found)) {
      consoleError(`Translation key "${key}" not found in fallback`);
      return key;
    }
    return found;
  };
};

// v0's n() drops Intl options, ignores the fallback locale, and skips Intl
// when there is no window. Pagination renders these numbers on the server.
function createNumberFunction(current, fallback) {
  return (value, options) => {
    const numberFormat = new Intl.NumberFormat([current.value, fallback.value], options);
    return numberFormat.format(value);
  };
}
function inferDecimalSeparator(current, fallback) {
  const format = createNumberFunction(current, fallback);
  return format(0.1).includes(',') ? ',' : '.';
}
function inferNumericGroupSeparator(current, fallback) {
  return new Intl.NumberFormat([current.value, fallback.value], {
    useGrouping: true
  }).formatToParts(10000).find(p => p.type === 'group')?.value ?? ' ';
}
function useProvided(props, prop, provided) {
  const internal = useProxiedModel(props, prop, props[prop] ?? provided.value);

  // TODO: Remove when defaultValue works
  internal.value = props[prop] ?? provided.value;
  __mf_161(provided, v => {
    if (props[prop] == null) {
      internal.value = provided.value;
    }
  });
  return internal;
}
function createProvideFunction(state) {
  return props => {
    const current = useProvided(props, 'locale', state.current);
    const fallback = useProvided(props, 'fallback', state.fallback);
    const messages = useProvided(props, 'messages', state.messages);
    return {
      name: 'vuetify',
      current,
      fallback,
      messages,
      decimalSeparator: __mf_51(() => inferDecimalSeparator(current, fallback)),
      numericGroupSeparator: __mf_51(() => inferNumericGroupSeparator(current, fallback)),
      t: createTranslateFunction(current, fallback, messages),
      n: createNumberFunction(current, fallback),
      provide: createProvideFunction({
        current,
        fallback,
        messages
      })
    };
  };
}
function createVuetifyAdapter(options) {
  const current = __mf_48(options?.locale ?? 'en');
  const fallback = __mf_48(options?.fallback ?? 'en');
  const messages = __mf_45({
    en,
    ...options?.messages
  });
  return {
    name: 'vuetify',
    current,
    fallback,
    messages,
    decimalSeparator: __mf_51(() => options?.decimalSeparator ?? inferDecimalSeparator(current, fallback)),
    numericGroupSeparator: __mf_51(() => options?.numericGroupSeparator ?? inferNumericGroupSeparator(current, fallback)),
    t: createTranslateFunction(current, fallback, messages),
    n: createNumberFunction(current, fallback),
    provide: createProvideFunction({
      current,
      fallback,
      messages
    })
  };
}

// Utilities
const LocaleSymbol = Symbol.for('vuetify:locale');
function createLocale(options) {
  const i18n = options?.adapter?.name ? options.adapter : createVuetifyAdapter(options);
  const rtl = createRtl(i18n, options);
  return {
    ...i18n,
    ...rtl
  };
}
function useLocale() {
  const locale = __mf_112(LocaleSymbol);
  if (!locale) throw new Error('[Vuetify] Could not find injected locale instance');
  return locale;
}
function genDefaults$2() {
  return {
    af: false,
    ar: true,
    bg: false,
    ca: false,
    ckb: true,
    cs: false,
    de: false,
    el: false,
    en: false,
    es: false,
    et: false,
    fa: true,
    fi: false,
    fr: false,
    hr: false,
    hu: false,
    he: true,
    id: false,
    it: false,
    ja: false,
    km: false,
    ko: false,
    lv: false,
    lt: false,
    nl: false,
    no: false,
    pl: false,
    pt: false,
    ro: false,
    ru: false,
    sk: false,
    sl: false,
    srCyrl: false,
    srLatn: false,
    sv: false,
    tg: false,
    th: false,
    tr: false,
    az: false,
    uk: false,
    uz: false,
    vi: false,
    zhHans: false,
    zhHant: false
  };
}
function createRtl(i18n, options) {
  // spread/copy to avoid server-side memory leak when options.rtl is shared between requests
  const rtl = __mf_45(options?.rtl ? {
    ...options.rtl
  } : genDefaults$2());
  const direction = createRtl$1();

  // The locale map stays the driver. Sync flush keeps isRtl current in the
  // same tick as a locale change. createRtlPlugin is not installed: it would
  // write `dir` on documentElement, and Vuetify exposes the v-locale class.
  __mf_161(() => rtl.value[i18n.current.value] ?? false, value => {
    direction.isRtl.value = value;
  }, {
    flush: 'sync',
    immediate: true
  });
  return {
    isRtl: __mf_44(direction.isRtl),
    rtl,
    rtlClasses: __mf_51(() => `v-locale--is-${direction.isRtl.value ? 'rtl' : 'ltr'}`)
  };
}
function useRtl() {
  const locale = __mf_112(LocaleSymbol);
  if (!locale) throw new Error('[Vuetify] Could not find injected rtl instance');
  return {
    isRtl: locale.isRtl,
    rtlClasses: locale.rtlClasses
  };
}

// Utilities
function weekInfo(locale) {
  // https://simplelocalize.io/data/locales/
  // then `new Intl.Locale(...).getWeekInfo()`
  const code = locale.slice(-2).toUpperCase();
  switch (true) {
    case locale === 'GB-alt-variant':
      {
        return {
          firstDay: 0,
          firstWeekSize: 4
        };
      }
    case locale === '001':
      {
        return {
          firstDay: 1,
          firstWeekSize: 1
        };
      }
    case `AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE
    KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PY SA SG SV TH TT TW UM US
    VE VI WS YE ZA ZW`.includes(code):
      {
        return {
          firstDay: 0,
          firstWeekSize: 1
        };
      }
    case `AI AL AM AR AU AZ BA BM BN BY CL CM CN CR CY EC GE HR KG KZ LB LK LV
    MD ME MK MN MY NZ RO RS SI TJ TM TR UA UY UZ VN XK`.includes(code):
      {
        return {
          firstDay: 1,
          firstWeekSize: 1
        };
      }
    case `AD AN AT AX BE BG CH CZ DE DK EE ES FI FJ FO FR GB GF GP GR HU IE IS
    IT LI LT LU MC MQ NL NO PL RE RU SE SK SM VA`.includes(code):
      {
        return {
          firstDay: 1,
          firstWeekSize: 4
        };
      }
    case `AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.includes(code):
      {
        return {
          firstDay: 6,
          firstWeekSize: 1
        };
      }
    case code === 'MV':
      {
        return {
          firstDay: 5,
          firstWeekSize: 1
        };
      }
    case code === 'PT':
      {
        return {
          firstDay: 0,
          firstWeekSize: 4
        };
      }
    default:
      return null;
  }
}
function withWeekFallback(adapter, locales) {
  // TODO: replace with toPlainDate when adopting Temporal
  function toUTCDate(date) {
    return new Date(Date.UTC(adapter.getYear(date), adapter.getMonth(date), adapter.getDate(date)));
  }
  function getWeekday(date) {
    return toUTCDate(date).getUTCDay();
  }
  function getLocale() {
    const code = isString(adapter.locale) ? adapter.locale : adapter.locale?.code;
    try {
      return code && (locales[code] ?? new Intl.Locale(code).maximize().toString());
    } catch {
      consoleWarn(`Invalid locale "${code}", expected BCP 47 tag`);
      return undefined;
    }
  }
  const ownFirstDay = getWeekday(adapter.startOfWeek(adapter.date()));
  const probe = (ownFirstDay + 1) % 7; // 2nd day of the week
  if (getWeekday(adapter.startOfWeek(adapter.date(), probe)) === probe) {
    return adapter; // adapter is fine, bail
  }
  function startOfWeek(date, firstDayOfWeek) {
    if (isNullOrUndefined(firstDayOfWeek)) return adapter.startOfWeek(date);
    let first = Number(firstDayOfWeek) % 7;
    if (![0, 1, 2, 3, 4, 5, 6].includes(first)) {
      consoleWarn('Invalid firstDayOfWeek, expected discrete number in range [0-6]');
      first = 0;
    }
    const offset = (getWeekday(date) - first + 7) % 7;
    return adapter.addDays(adapter.startOfDay(date), -offset);
  }
  function getWeekArray(date, firstDayOfWeek) {
    if (isNullOrUndefined(firstDayOfWeek)) return adapter.getWeekArray(date);
    const end = adapter.endOfMonth(date);
    const weeks = [];
    let start = startOfWeek(adapter.startOfMonth(date), firstDayOfWeek);
    while (adapter.isBefore(start, end)) {
      const weekStart = start;
      weeks.push(range(7).map(day => adapter.addDays(weekStart, day)));
      start = adapter.addDays(start, 7);
    }
    return weeks;
  }
  function getWeekdays(firstDayOfWeek, weekdayFormat) {
    const start = startOfWeek(adapter.date(), firstDayOfWeek);
    const days = range(7).map(day => adapter.addDays(start, day));
    switch (weekdayFormat) {
      case 'long':
        return days.map(day => adapter.format(day, 'weekday'));
      case 'short':
        return days.map(day => adapter.format(day, 'weekdayShort'));
      case 'narrow':
        {
          // date-io has no unified name for narrow format, so we need a fallback to Intl
          const formatter = new Intl.DateTimeFormat(getLocale(), {
            weekday: 'narrow',
            timeZone: 'UTC'
          });
          return days.map(day => formatter.format(toUTCDate(day)));
        }
    }
    const names = adapter.getWeekdays();
    const shift = (getWeekday(start) - getWeekday(adapter.startOfWeek(adapter.date())) + 7) % 7;
    return [...names.slice(shift), ...names.slice(0, shift)];
  }
  function getWeek(date, firstDayOfWeek, firstDayOfYear) {
    if (isNullOrUndefined(firstDayOfWeek) && isNullOrUndefined(firstDayOfYear)) return adapter.getWeek(date);
    const start = startOfWeek(date, firstDayOfWeek);
    const locale = getLocale();
    const minWeekSize = isNullOrUndefined(firstDayOfYear) ? locale && weekInfo(locale)?.firstWeekSize || 1 : 7 - (Number(firstDayOfYear) - getWeekday(start) + 7) % 7;
    const anchor = toUTCDate(adapter.addDays(start, 7 - minWeekSize));
    const year = anchor.getUTCFullYear();
    const dayOfYear = (anchor.getTime() - Date.UTC(year, 0, 1)) / 864e5;
    return Math.floor(dayOfYear / 7) + 1;
  }
  const overrides = new Map([['startOfWeek', startOfWeek], ['getWeekArray', getWeekArray], ['getWeekdays', getWeekdays], ['getWeek', getWeek]]);
  return new Proxy(adapter, {
    get: (target, key, receiver) => overrides.get(key) ?? Reflect.get(target, key, receiver)
  });
}

// Utilities
function getWeekArray(date, locale, firstDayOfWeek) {
  const weeks = [];
  let currentWeek = [];
  const firstDayOfMonth = startOfMonth(date);
  const lastDayOfMonth = endOfMonth(date);
  const first = firstDayOfWeek ?? weekInfo(locale)?.firstDay ?? 0;
  const firstDayWeekIndex = (firstDayOfMonth.getDay() - first + 7) % 7;
  const lastDayWeekIndex = (lastDayOfMonth.getDay() - first + 7) % 7;
  for (let i = 0; i < firstDayWeekIndex; i++) {
    const adjacentDay = new Date(firstDayOfMonth);
    adjacentDay.setDate(adjacentDay.getDate() - (firstDayWeekIndex - i));
    currentWeek.push(adjacentDay);
  }
  for (let i = 1; i <= lastDayOfMonth.getDate(); i++) {
    const day = new Date(date.getFullYear(), date.getMonth(), i);

    // Add the day to the current week
    currentWeek.push(day);

    // If the current week has 7 days, add it to the weeks array and start a new week
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  for (let i = 1; i < 7 - lastDayWeekIndex; i++) {
    const adjacentDay = new Date(lastDayOfMonth);
    adjacentDay.setDate(adjacentDay.getDate() + i);
    currentWeek.push(adjacentDay);
  }
  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }
  return weeks;
}
function startOfWeek(date, locale, firstDayOfWeek) {
  let day = (firstDayOfWeek ?? weekInfo(locale)?.firstDay ?? 0) % 7;

  // prevent infinite loop
  if (![0, 1, 2, 3, 4, 5, 6].includes(day)) {
    consoleWarn('Invalid firstDayOfWeek, expected discrete number in range [0-6]');
    day = 0;
  }
  const d = new Date(date);
  while (d.getDay() !== day) {
    d.setDate(d.getDate() - 1);
  }
  return d;
}
function endOfWeek(date, locale) {
  const d = new Date(date);
  const lastDay = ((weekInfo(locale)?.firstDay ?? 0) + 6) % 7;
  while (d.getDay() !== lastDay) {
    d.setDate(d.getDate() + 1);
  }
  return d;
}
function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}
function endOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}
function parseLocalDate(value) {
  const parts = value.split('-').map(Number);

  // new Date() uses local time zone when passing individual date component values
  return new Date(parts[0], parts[1] - 1, parts[2]);
}
const _YYYMMDD = /^([12]\d{3}-([1-9]|0[1-9]|1[0-2])-([1-9]|0[1-9]|[12]\d|3[01]))$/;
function date(value) {
  if (value == null) return new Date();
  if (value instanceof Date) return value;
  if (typeof value === 'string') {
    let parsed;
    if (_YYYMMDD.test(value)) {
      return parseLocalDate(value);
    } else {
      parsed = Date.parse(value);
    }
    if (!isNaN(parsed)) return new Date(parsed);
  }
  return null;
}
const dateFormatters = new Map();
const numberFormatters = new Map();
function dateFormatter(locale, options) {
  const key = locale + JSON.stringify(options);
  if (!dateFormatters.has(key)) dateFormatters.set(key, new Intl.DateTimeFormat(locale, options));
  return dateFormatters.get(key);
}
function numberFormatter(locale) {
  if (!numberFormatters.has(locale)) numberFormatters.set(locale, new Intl.NumberFormat(locale));
  return numberFormatters.get(locale);
}
const sundayJanuarySecond2000 = new Date(2000, 0, 2);
function getWeekdays(locale, firstDayOfWeek, weekdayFormat) {
  const daysFromSunday = firstDayOfWeek ?? weekInfo(locale)?.firstDay ?? 0;
  return range(7).map(i => {
    const weekday = new Date(sundayJanuarySecond2000);
    weekday.setDate(sundayJanuarySecond2000.getDate() + daysFromSunday + i);
    return dateFormatter(locale, {
      weekday: weekdayFormat ?? 'narrow'
    }).format(weekday);
  });
}
function format(value, formatString, locale, formats) {
  const newDate = date(value) ?? new Date();
  const customFormat = formats?.[formatString];
  if (typeof customFormat === 'function') {
    return customFormat(newDate, formatString, locale);
  }
  let options = {};
  switch (formatString) {
    case 'fullDate':
      options = {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      };
      break;
    case 'fullDateWithWeekday':
      options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      };
      break;
    case 'normalDate':
      const day = newDate.getDate();
      const month = dateFormatter(locale, {
        month: 'long'
      }).format(newDate);
      return `${day} ${month}`;
    case 'normalDateWithWeekday':
      options = {
        weekday: 'short',
        day: 'numeric',
        month: 'short'
      };
      break;
    case 'shortDate':
      options = {
        month: 'short',
        day: 'numeric'
      };
      break;
    case 'year':
      options = {
        year: 'numeric'
      };
      break;
    case 'month':
      options = {
        month: 'long'
      };
      break;
    case 'monthShort':
      options = {
        month: 'short'
      };
      break;
    case 'monthAndYear':
      options = {
        month: 'long',
        year: 'numeric'
      };
      break;
    case 'monthAndDate':
      options = {
        month: 'long',
        day: 'numeric'
      };
      break;
    case 'weekday':
      options = {
        weekday: 'long'
      };
      break;
    case 'weekdayShort':
      options = {
        weekday: 'short'
      };
      break;
    case 'dayOfMonth':
      return numberFormatter(locale).format(newDate.getDate());
    case 'hours12h':
      options = {
        hour: 'numeric',
        hour12: true
      };
      break;
    case 'hours24h':
      options = {
        hour: 'numeric',
        hour12: false
      };
      break;
    case 'minutes':
      options = {
        minute: 'numeric'
      };
      break;
    case 'seconds':
      options = {
        second: 'numeric'
      };
      break;
    case 'fullTime':
      options = {
        hour: 'numeric',
        minute: 'numeric'
      };
      break;
    case 'fullTime12h':
      options = {
        hour: 'numeric',
        minute: 'numeric',
        hour12: true
      };
      break;
    case 'fullTime24h':
      options = {
        hour: 'numeric',
        minute: 'numeric',
        hour12: false
      };
      break;
    case 'fullDateTime':
      options = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric'
      };
      break;
    case 'fullDateTime12h':
      options = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true
      };
      break;
    case 'fullDateTime24h':
      options = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hour12: false
      };
      break;
    case 'keyboardDate':
      options = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      };
      break;
    case 'keyboardDateTime':
      options = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: 'numeric',
        minute: 'numeric'
      };
      return dateFormatter(locale, options).format(newDate).replace(/, /g, ' ');
    case 'keyboardDateTime12h':
      options = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true
      };
      return dateFormatter(locale, options).format(newDate).replace(/, /g, ' ');
    case 'keyboardDateTime24h':
      options = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: 'numeric',
        minute: 'numeric',
        hour12: false
      };
      return dateFormatter(locale, options).format(newDate).replace(/, /g, ' ');
    default:
      options = customFormat ?? {
        timeZone: 'UTC',
        timeZoneName: 'short'
      };
  }
  return dateFormatter(locale, options).format(newDate);
}
function toISO(adapter, value) {
  const date = adapter.toJsDate(value);
  const year = date.getFullYear();
  const month = padStart(String(date.getMonth() + 1), 2, '0');
  const day = padStart(String(date.getDate()), 2, '0');
  return `${year}-${month}-${day}`;
}
function parseISO(value) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}
function addMinutes(date, amount) {
  const d = new Date(date);
  d.setMinutes(d.getMinutes() + amount);
  return d;
}
function addHours(date, amount) {
  const d = new Date(date);
  d.setHours(d.getHours() + amount);
  return d;
}
function addDays(date, amount) {
  const d = new Date(date);
  d.setDate(d.getDate() + amount);
  return d;
}
function addWeeks(date, amount) {
  const d = new Date(date);
  d.setDate(d.getDate() + amount * 7);
  return d;
}
function addMonths(date, amount) {
  const d = new Date(date);
  d.setDate(1);
  d.setMonth(d.getMonth() + amount);
  return d;
}
function getYear(date) {
  return date.getFullYear();
}
function getMonth(date) {
  return date.getMonth();
}
function getWeek(date, locale, firstDayOfWeek, firstDayOfYear) {
  const weekInfoFromLocale = weekInfo(locale);
  const weekStart = firstDayOfWeek ?? weekInfoFromLocale?.firstDay ?? 0;
  const minWeekSize = weekInfoFromLocale?.firstWeekSize ?? 1;
  return firstDayOfYear !== undefined ? calculateWeekWithFirstDayOfYear(date, locale, weekStart, firstDayOfYear) : calculateWeekWithMinWeekSize(date, locale, weekStart, minWeekSize);
}
function calculateWeekWithFirstDayOfYear(date, locale, weekStart, firstDayOfYear) {
  const firstDayOfYearOffset = (7 + firstDayOfYear - weekStart) % 7;
  const currentWeekStart = startOfWeek(date, locale, weekStart);
  const currentWeekEnd = addDays(currentWeekStart, 6);
  function yearStartWeekdayOffset(year) {
    return (7 + new Date(year, 0, 1).getDay() - weekStart) % 7;
  }
  let year = getYear(currentWeekStart);
  if (year < getYear(currentWeekEnd) && yearStartWeekdayOffset(year + 1) <= firstDayOfYearOffset) {
    year++;
  }
  const yearStart = new Date(year, 0, 1);
  const offset = yearStartWeekdayOffset(year);
  const d1w1 = offset <= firstDayOfYearOffset ? addDays(yearStart, -offset) : addDays(yearStart, 7 - offset);
  return 1 + getDiff(endOfDay(currentWeekStart), startOfDay(d1w1), 'weeks');
}
function calculateWeekWithMinWeekSize(date, locale, weekStart, minWeekSize) {
  const currentWeekStart = startOfWeek(date, locale, weekStart);
  const currentWeekEnd = addDays(startOfWeek(date, locale, weekStart), 6);
  function firstWeekSize(year) {
    const yearStart = new Date(year, 0, 1);
    return 7 - getDiff(yearStart, startOfWeek(yearStart, locale, weekStart), 'days');
  }
  let year = getYear(currentWeekStart);
  if (year < getYear(currentWeekEnd) && firstWeekSize(year + 1) >= minWeekSize) {
    year++;
  }
  const yearStart = new Date(year, 0, 1);
  const size = firstWeekSize(year);
  const d1w1 = size >= minWeekSize ? addDays(yearStart, size - 7) : addDays(yearStart, size);
  return 1 + getDiff(endOfDay(currentWeekStart), startOfDay(d1w1), 'weeks');
}
function getDate(date) {
  return date.getDate();
}
function getNextMonth(date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 1);
}
function getPreviousMonth(date) {
  return new Date(date.getFullYear(), date.getMonth() - 1, 1);
}
function getHours(date) {
  return date.getHours();
}
function getMinutes(date) {
  return date.getMinutes();
}
function startOfYear(date) {
  return new Date(date.getFullYear(), 0, 1);
}
function endOfYear(date) {
  return new Date(date.getFullYear(), 11, 31);
}
function isWithinRange(date, range) {
  return isEqual(date, range[0]) || isEqual(date, range[1]) || isAfter(date, range[0]) && isBefore(date, range[1]);
}
function isValid(date) {
  const d = new Date(date);
  return d instanceof Date && !isNaN(d.getTime());
}
function isAfter(date, comparing) {
  return date.getTime() > comparing.getTime();
}
function isAfterDay(date, comparing) {
  return isAfter(startOfDay(date), startOfDay(comparing));
}
function isBefore(date, comparing) {
  return date.getTime() < comparing.getTime();
}
function isEqual(date, comparing) {
  return date.getTime() === comparing.getTime();
}
function isSameDay(date, comparing) {
  return date.getDate() === comparing.getDate() && date.getMonth() === comparing.getMonth() && date.getFullYear() === comparing.getFullYear();
}
function isSameMonth(date, comparing) {
  return date.getMonth() === comparing.getMonth() && date.getFullYear() === comparing.getFullYear();
}
function isSameYear(date, comparing) {
  return date.getFullYear() === comparing.getFullYear();
}
function getDiff(date, comparing, unit) {
  const d = new Date(date);
  const c = new Date(comparing);
  // days and weeks count wall-clock time, so a DST shift must not shorten or stretch the span
  const localDiff = d.getTime() - d.getTimezoneOffset() * 60000 - (c.getTime() - c.getTimezoneOffset() * 60000);
  switch (unit) {
    case 'years':
      return d.getFullYear() - c.getFullYear();
    case 'quarters':
      return Math.trunc((d.getMonth() - c.getMonth() + (d.getFullYear() - c.getFullYear()) * 12) / 3) || 0;
    case 'months':
      return d.getMonth() - c.getMonth() + (d.getFullYear() - c.getFullYear()) * 12;
    case 'weeks':
      return Math.floor(localDiff / (1000 * 60 * 60 * 24 * 7));
    case 'days':
      return Math.floor(localDiff / (1000 * 60 * 60 * 24));
    case 'hours':
      return Math.floor((d.getTime() - c.getTime()) / (1000 * 60 * 60));
    case 'minutes':
      return Math.floor((d.getTime() - c.getTime()) / (1000 * 60));
    case 'seconds':
      return Math.floor((d.getTime() - c.getTime()) / 1000);
    default:
      {
        return d.getTime() - c.getTime();
      }
  }
}
function setHours(date, count) {
  const d = new Date(date);
  d.setHours(count);
  return d;
}
function setMinutes(date, count) {
  const d = new Date(date);
  d.setMinutes(count);
  return d;
}
function setMonth(date, count) {
  const d = new Date(date);
  d.setMonth(count);
  return d;
}
function setDate(date, day) {
  const d = new Date(date);
  d.setDate(day);
  return d;
}
function setYear(date, year) {
  const d = new Date(date);
  d.setFullYear(year);
  return d;
}
function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 0, 0, 0, 0);
}
function endOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999);
}
class VuetifyDateAdapter {
  constructor(options) {
    this.locale = options.locale;
    this.formats = options.formats;
  }
  date(value) {
    return date(value);
  }
  toJsDate(date) {
    return date;
  }
  toISO(date) {
    return toISO(this, date);
  }
  parseISO(date) {
    return parseISO(date);
  }
  addMinutes(date, amount) {
    return addMinutes(date, amount);
  }
  addHours(date, amount) {
    return addHours(date, amount);
  }
  addDays(date, amount) {
    return addDays(date, amount);
  }
  addWeeks(date, amount) {
    return addWeeks(date, amount);
  }
  addMonths(date, amount) {
    return addMonths(date, amount);
  }
  getWeekArray(date, firstDayOfWeek) {
    const firstDay = firstDayOfWeek !== undefined ? Number(firstDayOfWeek) : undefined;
    return getWeekArray(date, this.locale, firstDay);
  }
  startOfWeek(date, firstDayOfWeek) {
    const firstDay = firstDayOfWeek !== undefined ? Number(firstDayOfWeek) : undefined;
    return startOfWeek(date, this.locale, firstDay);
  }
  endOfWeek(date) {
    return endOfWeek(date, this.locale);
  }
  startOfMonth(date) {
    return startOfMonth(date);
  }
  endOfMonth(date) {
    return endOfMonth(date);
  }
  format(date, formatString) {
    return format(date, formatString, this.locale, this.formats);
  }
  isEqual(date, comparing) {
    return isEqual(date, comparing);
  }
  isValid(date) {
    return isValid(date);
  }
  isWithinRange(date, range) {
    return isWithinRange(date, range);
  }
  isAfter(date, comparing) {
    return isAfter(date, comparing);
  }
  isAfterDay(date, comparing) {
    return isAfterDay(date, comparing);
  }
  isBefore(date, comparing) {
    return !isAfter(date, comparing) && !isEqual(date, comparing);
  }
  isSameDay(date, comparing) {
    return isSameDay(date, comparing);
  }
  isSameMonth(date, comparing) {
    return isSameMonth(date, comparing);
  }
  isSameYear(date, comparing) {
    return isSameYear(date, comparing);
  }
  setMinutes(date, count) {
    return setMinutes(date, count);
  }
  setHours(date, count) {
    return setHours(date, count);
  }
  setMonth(date, count) {
    return setMonth(date, count);
  }
  setDate(date, day) {
    return setDate(date, day);
  }
  setYear(date, year) {
    return setYear(date, year);
  }
  getDiff(date, comparing, unit) {
    return getDiff(date, comparing, unit);
  }
  getWeekdays(firstDayOfWeek, weekdayFormat) {
    const firstDay = firstDayOfWeek !== undefined ? Number(firstDayOfWeek) : undefined;
    return getWeekdays(this.locale, firstDay, weekdayFormat);
  }
  getYear(date) {
    return getYear(date);
  }
  getMonth(date) {
    return getMonth(date);
  }
  getWeek(date, firstDayOfWeek, firstDayOfYear) {
    const firstDay = firstDayOfWeek !== undefined ? Number(firstDayOfWeek) : undefined;
    const firstWeekStart = firstDayOfYear !== undefined ? Number(firstDayOfYear) : undefined;
    return getWeek(date, this.locale, firstDay, firstWeekStart);
  }
  getDate(date) {
    return getDate(date);
  }
  getNextMonth(date) {
    return getNextMonth(date);
  }
  getPreviousMonth(date) {
    return getPreviousMonth(date);
  }
  getHours(date) {
    return getHours(date);
  }
  getMinutes(date) {
    return getMinutes(date);
  }
  startOfDay(date) {
    return startOfDay(date);
  }
  endOfDay(date) {
    return endOfDay(date);
  }
  startOfYear(date) {
    return startOfYear(date);
  }
  endOfYear(date) {
    return endOfYear(date);
  }
}

// Composables
const DateOptionsSymbol = Symbol.for('vuetify:date-options');
const DateAdapterSymbol = Symbol.for('vuetify:date-adapter');
const defaultLocales = {
  af: 'af-ZA',
  ar: 'ar-DZ',
  // bare 'ar' would resolve to Argentina in weekInfo
  bg: 'bg-BG',
  ca: 'ca-ES',
  ckb: 'ckb-IQ',
  cs: 'cs-CZ',
  da: 'da-DK',
  de: 'de-DE',
  el: 'el-GR',
  en: 'en-US',
  // es: '', # not the same value for all variants
  et: 'et-EE',
  fa: 'fa-IR',
  fi: 'fi-FI',
  // fr: '', #not the same value for all variants
  hr: 'hr-HR',
  hu: 'hu-HU',
  he: 'he-IL',
  id: 'id-ID',
  it: 'it-IT',
  ja: 'ja-JP',
  km: 'km-KH',
  ko: 'ko-KR',
  lv: 'lv-LV',
  lt: 'lt-LT',
  nl: 'nl-NL',
  no: 'no-NO',
  pl: 'pl-PL',
  pt: 'pt-PT',
  ro: 'ro-RO',
  ru: 'ru-RU',
  sk: 'sk-SK',
  sl: 'sl-SI',
  srCyrl: 'sr-Cyrl-RS',
  srLatn: 'sr-Latn-RS',
  sv: 'sv-SE',
  tg: 'tg-TJ',
  th: 'th-TH',
  tr: 'tr-TR',
  az: 'az-AZ',
  uk: 'uk-UA',
  uz: 'uz-UZ',
  vi: 'vi-VN',
  zhHans: 'zh-CN',
  zhHant: 'zh-TW'
};
function createDate(options, locale) {
  const _options = mergeDeep({
    adapter: VuetifyDateAdapter,
    locale: defaultLocales
  }, options);
  return {
    options: _options,
    instance: createInstance(_options, locale)
  };
}
function createInstance(options, locale) {
  const instance = __mf_43(isFunction(options.adapter)
  // eslint-disable-next-line new-cap
  ? new options.adapter({
    locale: options.locale[locale.current.value] ?? locale.current.value,
    formats: options.formats
  }) : options.adapter);
  __mf_161(locale.current, value => {
    instance.locale = options.locale[value] ?? value ?? instance.locale;
  });
  return withWeekFallback(instance, defaultLocales);
}
function useDate() {
  const options = __mf_112(DateOptionsSymbol);
  if (!options) throw new Error('[Vuetify] Could not find injected date options');
  const locale = useLocale();
  return createInstance(options, locale);
}

// Utilities

const DisplaySymbol = Symbol.for('vuetify:display');
const defaultDisplayOptions = {
  mobileBreakpoint: 'lg',
  thresholds: {
    xs: 0,
    sm: 600,
    md: 840,
    lg: 1145,
    xl: 1545,
    xxl: 2138
  }
};
const parseDisplayOptions = (options = defaultDisplayOptions) => {
  return mergeDeep(defaultDisplayOptions, options);
};
function getPlatform(ssr) {
  const userAgent = IN_BROWSER && !ssr ? window.navigator.userAgent : 'ssr';
  function match(regexp) {
    return Boolean(userAgent.match(regexp));
  }
  const android = match(/android/i);
  const ios = match(/iphone|ipad|ipod/i);
  const cordova = match(/cordova/i);
  const electron = match(/electron/i);
  const chrome = match(/chrome/i);
  const edge = match(/edge/i);
  const firefox = match(/firefox/i);
  const opera = match(/opera/i);
  const win = match(/win/i);
  const mac = match(/mac/i);
  const linux = match(/linux/i);
  return {
    android,
    ios,
    cordova,
    electron,
    chrome,
    edge,
    firefox,
    opera,
    win,
    mac,
    linux,
    touch: SUPPORTS_TOUCH,
    ssr: userAgent === 'ssr'
  };
}
function createDisplay(options, ssr) {
  const {
    thresholds,
    mobileBreakpoint
  } = parseDisplayOptions(options);

  // `ssr: true` is the boolean form; createBreakpoints only accepts a size.
  const ssrSize = isObject(ssr) ? ssr : ssr ? {
    clientWidth: 0,
    clientHeight: 0
  } : undefined;
  const screen = createBreakpoints({
    breakpoints: thresholds,
    mobileBreakpoint,
    ssr: ssrSize
  });
  const platform = __mf_48(getPlatform(ssr));

  // ssr defers the listener until update(), and that call happens after
  // createVuetify's scope has returned. The child scope is still stopped
  // with it, so unmount removes the listener.
  const resizeScope = ssrSize ? __mf_31() : undefined;
  function update() {
    if (resizeScope) resizeScope.run(() => screen.update());else screen.update();
    platform.value = getPlatform();
  }
  return {
    xs: screen.xs,
    sm: screen.sm,
    md: screen.md,
    lg: screen.lg,
    xl: screen.xl,
    xxl: screen.xxl,
    smAndUp: screen.smAndUp,
    mdAndUp: screen.mdAndUp,
    lgAndUp: screen.lgAndUp,
    xlAndUp: screen.xlAndUp,
    smAndDown: screen.smAndDown,
    mdAndDown: screen.mdAndDown,
    lgAndDown: screen.lgAndDown,
    xlAndDown: screen.xlAndDown,
    name: screen.name,
    height: screen.height,
    width: screen.width,
    mobile: screen.isMobile,
    mobileBreakpoint: __mf_48(mobileBreakpoint),
    platform,
    thresholds: __mf_48(thresholds),
    ssr: !!ssr,
    update
  };
}
function useDisplay(props = {
  mobile: null
}, name = getCurrentInstanceName()) {
  const display = __mf_112(DisplaySymbol);
  if (!display) throw new Error('Could not find Vuetify display injection');
  function isBelow(px, width, matchWithMediaQuery) {
    return matchWithMediaQuery ? !window.matchMedia(`(min-width: ${px}px)`).matches : width < px;
  }
  const mobile = __mf_80(() => {
    // Reactivity triggers, do not remove. matchMedia() does not subscribe.
    const width = display.width.value;
    // Hydration must match the server's width comparison until update()
    const matchWithMediaQuery = SUPPORTS_MATCH_MEDIA && !display.platform.value.ssr;
    if (props.mobile) {
      return true;
    } else if (isNumber(props.mobileBreakpoint)) {
      return isBelow(props.mobileBreakpoint, width, matchWithMediaQuery);
    } else if (props.mobileBreakpoint) {
      return isBelow(display.thresholds.value[props.mobileBreakpoint], width, matchWithMediaQuery);
    } else if (isNull(props.mobile)) {
      return display.mobile.value;
    } else {
      return false;
    }
  });
  const displayClasses = __mf_51(() => {
    if (!name) return {};
    return {
      [`${name}--mobile`]: mobile.value
    };
  });
  return {
    ...display,
    displayClasses,
    mobile
  };
}

// Utilities
const GoToSymbol = Symbol.for('vuetify:goto');
function genDefaults$1() {
  return {
    container: undefined,
    duration: 300,
    layout: false,
    offset: 0,
    easing: 'easeInOutCubic',
    patterns: easingPatterns
  };
}
function getContainer(el) {
  return getTarget(el) ?? (document.scrollingElement || document.body);
}
function getTarget(el) {
  return isString(el) ? document.querySelector(el) : refElement(el);
}
function getOffset(target, horizontal, rtl) {
  if (isNumber(target)) return horizontal && rtl ? -target : target;
  let el = getTarget(target);
  let totalOffset = 0;
  while (el) {
    totalOffset += horizontal ? el.offsetLeft : el.offsetTop;
    el = el.offsetParent;
  }
  return totalOffset;
}
function createGoTo(options, locale) {
  return {
    rtl: locale.isRtl,
    options: mergeDeep(genDefaults$1(), options)
  };
}
async function scrollTo(_target, _options, horizontal, goTo) {
  const property = horizontal ? 'scrollLeft' : 'scrollTop';
  const options = mergeDeep(goTo?.options ?? genDefaults$1(), _options);
  const rtl = goTo?.rtl.value;
  const target = (isNumber(_target) ? _target : getTarget(_target)) ?? 0;
  const container = options.container === 'parent' && target instanceof HTMLElement ? target.parentElement : getContainer(options.container);
  const ease = PREFERS_REDUCED_MOTION() ? options.patterns.instant : isFunction(options.easing) ? options.easing : options.patterns[options.easing];
  if (!ease) throw new TypeError(`Easing function "${options.easing}" not found.`);
  let targetLocation;
  if (isNumber(target)) {
    targetLocation = getOffset(target, horizontal, rtl);
  } else {
    targetLocation = getOffset(target, horizontal, rtl) - getOffset(container, horizontal, rtl);
    if (options.layout) {
      const styles = window.getComputedStyle(target);
      const layoutOffset = styles.getPropertyValue('--v-layout-top');
      if (layoutOffset) targetLocation -= parseInt(layoutOffset, 10);
    }
  }
  targetLocation += options.offset;
  targetLocation = clampTarget(container, targetLocation, !!rtl, !!horizontal);
  const startLocation = container[property] ?? 0;
  if (targetLocation === startLocation) return Promise.resolve(targetLocation);
  const startTime = performance.now();
  return new Promise(resolve => requestAnimationFrame(function step(currentTime) {
    const timeElapsed = currentTime - startTime;
    const progress = timeElapsed / options.duration;
    const location = Math.floor(startLocation + (targetLocation - startLocation) * ease(clamp(progress, 0, 1)));
    container[property] = location;

    // Allow for some jitter if target time has elapsed
    if (progress >= 1 && Math.abs(location - container[property]) < 10) {
      return resolve(targetLocation);
    } else if (progress > 2) {
      // The target might not be reachable
      consoleWarn('Scroll target is not reachable');
      return resolve(container[property]);
    }
    requestAnimationFrame(step);
  }));
}
function useGoTo(_options = {}) {
  const goToInstance = __mf_112(GoToSymbol);
  const {
    isRtl
  } = useRtl();
  if (!goToInstance) throw new Error('[Vuetify] Could not find injected goto instance');
  const goTo = {
    ...goToInstance,
    // can be set via VLocaleProvider
    rtl: __mf_51(() => goToInstance.rtl.value || isRtl.value)
  };
  async function go(target, options) {
    return scrollTo(target, mergeDeep(_options, options), false, goTo);
  }
  go.horizontal = async (target, options) => {
    return scrollTo(target, mergeDeep(_options, options), true, goTo);
  };
  return go;
}

/**
 * Clamp target value to achieve a smooth scroll animation
 * when the value goes outside the scroll container size
 */
function clampTarget(container, value, rtl, horizontal) {
  const {
    scrollWidth,
    scrollHeight
  } = container;
  const [containerWidth, containerHeight] = container === document.scrollingElement ? [window.innerWidth, window.innerHeight] : [container.offsetWidth, container.offsetHeight];
  let min;
  let max;
  if (horizontal) {
    if (rtl) {
      min = -(scrollWidth - containerWidth);
      max = 0;
    } else {
      min = 0;
      max = scrollWidth - containerWidth;
    }
  } else {
    min = 0;
    max = scrollHeight + -containerHeight;
  }
  return clamp(value, min, max);
}

// Utilities
const ThemeSymbol = Symbol.for('vuetify:theme');
function genDefaults() {
  return {
    defaultTheme: 'system',
    prefix: 'v-',
    variations: {
      colors: [],
      lighten: 0,
      darken: 0
    },
    themes: {
      light: {
        dark: false,
        colors: {
          background: '#FFFFFF',
          surface: '#FFFFFF',
          'surface-bright': '#FFFFFF',
          'surface-light': '#EEEEEE',
          'surface-variant': '#424242',
          'on-surface-variant': '#EEEEEE',
          primary: '#1867C0',
          'primary-darken-1': '#1F5592',
          secondary: '#48A9A6',
          'secondary-darken-1': '#018786',
          error: '#B00020',
          info: '#2196F3',
          success: '#4CAF50',
          warning: '#FB8C00'
        },
        variables: {
          'border-color': '#000000',
          'border-opacity': 0.12,
          'shadow-color': '#000000',
          'high-emphasis-opacity': 0.87,
          'medium-emphasis-opacity': 0.60,
          'disabled-opacity': 0.38,
          'idle-opacity': 0.04,
          'hover-opacity': 0.04,
          'focus-opacity': 0.12,
          'selected-opacity': 0.08,
          'activated-opacity': 0.12,
          'pressed-opacity': 0.12,
          'dragged-opacity': 0.08,
          'theme-kbd': '#EEEEEE',
          'theme-on-kbd': '#000000',
          'theme-code': '#F5F5F5',
          'theme-on-code': '#000000',
          'theme-on-dark': '#FFF',
          'theme-on-light': '#000',
          'elevation-overlay-color': 'black',
          'elevation-overlay-opacity-step': '2%',
          'highlight-opacity': '8%'
        }
      },
      dark: {
        dark: true,
        colors: {
          background: '#121212',
          surface: '#212121',
          'surface-bright': '#ccbfd6',
          'surface-light': '#424242',
          'surface-variant': '#c8c8c8',
          'on-surface-variant': '#000000',
          primary: '#2196F3',
          'primary-darken-1': '#277CC1',
          secondary: '#54B6B2',
          'secondary-darken-1': '#48A9A6',
          error: '#CF6679',
          info: '#2196F3',
          success: '#4CAF50',
          warning: '#FB8C00'
        },
        variables: {
          'border-color': '#FFFFFF',
          'border-opacity': 0.12,
          'shadow-color': '#000000',
          'high-emphasis-opacity': 1,
          'medium-emphasis-opacity': 0.70,
          'disabled-opacity': 0.50,
          'idle-opacity': 0.10,
          'hover-opacity': 0.04,
          'focus-opacity': 0.12,
          'selected-opacity': 0.08,
          'activated-opacity': 0.12,
          'pressed-opacity': 0.16,
          'dragged-opacity': 0.08,
          'theme-kbd': '#424242',
          'theme-on-kbd': '#FFFFFF',
          'theme-code': '#343434',
          'theme-on-code': '#CCCCCC',
          'theme-on-dark': '#FFF',
          'theme-on-light': '#000',
          'elevation-overlay-color': 'white',
          'elevation-overlay-opacity-step': '2%',
          'highlight-opacity': '20%'
        }
      }
    },
    stylesheetId: 'vuetify-theme-stylesheet',
    scoped: false,
    utilities: true,
    transition: false
  };
}
function parseThemeOptions(options = genDefaults()) {
  const defaults = genDefaults();
  if (!options) return {
    ...defaults,
    isDisabled: true
  };
  return mergeDeep(defaults, options);
}
function createCssClass(lines, selector, content, scope) {
  lines.push(`${getScopedSelector(selector, scope)} {\n`, ...content.map(line => `  ${line};\n`), '}\n');
}
function genCssVariables(theme, prefix) {
  const lightOverlay = theme.dark ? 2 : 1;
  const darkOverlay = theme.dark ? 1 : 2;
  const variables = [];
  for (const [key, value] of Object.entries(theme.colors)) {
    const rgb = parseColor(value);
    variables.push(`--${prefix}theme-${key}: ${rgb.r},${rgb.g},${rgb.b}` + (isNumber(rgb.a) ? `,${rgb.a}` : ''));
    if (!key.startsWith('on-')) {
      variables.push(`--${prefix}theme-${key}-overlay-multiplier: ${getLuma(value) > 0.18 ? lightOverlay : darkOverlay}`);
    }
  }
  for (const [key, value] of Object.entries(theme.variables)) {
    const color = isString(value) && value.startsWith('#') ? parseColor(value) : undefined;
    const rgb = color ? `${color.r}, ${color.g}, ${color.b}` + (isNumber(color.a) ? `, ${color.a}` : '') : undefined;
    variables.push(`--${prefix}${key}: ${rgb ?? value}`);
  }
  return variables;
}
function genVariation(name, color, variations) {
  const object = {};
  if (variations) {
    for (const variation of ['lighten', 'darken']) {
      const fn = variation === 'lighten' ? lighten : darken;
      for (const amount of range(variations[variation], 1)) {
        object[`${name}-${variation}-${amount}`] = RGBtoHex(fn(parseColor(color), amount));
      }
    }
  }
  return object;
}
function genVariations(colors, variations) {
  if (!variations) return {};
  let variationColors = {};
  for (const name of variations.colors) {
    const color = colors[name];
    if (!color) continue;
    variationColors = {
      ...variationColors,
      ...genVariation(name, color, variations)
    };
  }
  return variationColors;
}
function genOnColors(colors, variables) {
  const onColors = {};
  for (const color of Object.keys(colors)) {
    if (color.startsWith('on-') || colors[`on-${color}`]) continue;
    const onColor = `on-${color}`;
    const colorVal = parseColor(colors[color]);
    onColors[onColor] = hasLightForeground(colorVal) ? variables['theme-on-dark'] : variables['theme-on-light'];
  }
  return onColors;
}
function getScopedSelector(selector, scope) {
  if (!scope) return selector;
  const scopeSelector = `:where(${scope})`;
  return selector === ':root' ? scopeSelector : `${scopeSelector} ${selector}`;
}
function upsertStyles(id, cspNonce, styles) {
  const styleEl = getOrCreateStyleElement(id, cspNonce);
  if (!styleEl) return;
  styleEl.innerHTML = styles;
}
function getOrCreateStyleElement(id, cspNonce) {
  if (!IN_BROWSER) return null;
  let style = document.getElementById(id);
  if (!style) {
    style = document.createElement('style');
    style.id = id;
    style.type = 'text/css';
    if (cspNonce) style.setAttribute('nonce', cspNonce);
    document.head.appendChild(style);
  }
  return style;
}

// Composables
function createTheme(options) {
  const parsedOptions = parseThemeOptions(options);
  const _name = __mf_48(parsedOptions.defaultTheme);
  const themes = __mf_45(parsedOptions.themes);
  const systemName = __mf_48('light');
  const name = __mf_80({
    get() {
      return _name.value === 'system' ? systemName.value : _name.value;
    },
    set(val) {
      _name.value = val;
    }
  });
  const computedThemes = __mf_80(() => {
    const acc = {};
    for (const [name, original] of Object.entries(themes.value)) {
      const defaultTheme = original.dark || name === 'dark' ? themes.value.dark : themes.value.light;
      const merged = mergeDeep(defaultTheme, original);
      const colors = {
        ...merged.colors,
        ...genVariations(merged.colors, parsedOptions.variations)
      };
      acc[name] = {
        ...merged,
        colors: {
          ...colors,
          ...genOnColors(colors, merged.variables)
        }
      };
    }
    return acc;
  });
  const current = __mf_51(() => computedThemes.value[name.value]);
  const isSystem = __mf_51(() => _name.value === 'system');
  const styles = __mf_80(() => {
    const lines = [];
    const scoped = parsedOptions.scoped ? parsedOptions.prefix : '';
    lines.push('@layer theme-base {\n');
    createCssClass(lines, ':root', [`color-scheme: ${current.value?.dark ? 'dark' : 'light'}`], parsedOptions.scope);
    createCssClass(lines, ':root', genCssVariables(current.value, parsedOptions.prefix), parsedOptions.scope);
    for (const [themeName, theme] of Object.entries(computedThemes.value)) {
      createCssClass(lines, `.${parsedOptions.prefix}theme--${themeName}`, [`color-scheme: ${theme.dark ? 'dark' : 'light'}`, ...genCssVariables(theme, parsedOptions.prefix)], parsedOptions.scope);
    }
    lines.push('}\n');
    if (parsedOptions.utilities) {
      const bgLines = [];
      const fgLines = [];
      const colors = new Set(Object.values(computedThemes.value).flatMap(theme => Object.keys(theme.colors)));
      for (const key of colors) {
        if (key.startsWith('on-')) {
          createCssClass(fgLines, `.${key}`, [`color: rgb(var(--${parsedOptions.prefix}theme-${key}))`], parsedOptions.scope);
        } else {
          createCssClass(bgLines, `.${scoped}bg-${key}`, [`--${parsedOptions.prefix}theme-overlay-multiplier: var(--${parsedOptions.prefix}theme-${key}-overlay-multiplier)`, `background-color: rgb(var(--${parsedOptions.prefix}theme-${key}))`, `color: rgb(var(--${parsedOptions.prefix}theme-on-${key}))`], parsedOptions.scope);
          createCssClass(fgLines, `.${scoped}text-${key}`, [`color: rgb(var(--${parsedOptions.prefix}theme-${key}))`], parsedOptions.scope);
          createCssClass(fgLines, `.${scoped}border-${key}`, [`--${parsedOptions.prefix}border-color: var(--${parsedOptions.prefix}theme-${key})`], parsedOptions.scope);
        }
      }
      lines.push('@layer theme-background {\n', ...bgLines.map(v => `  ${v}`), '}\n', '@layer theme-foreground {\n', ...fgLines.map(v => `  ${v}`), '}\n');
    }
    return '@layer vuetify-utilities {\n' + lines.map(v => `  ${v}`).join('') + '\n}';
  });
  const themeClasses = __mf_51(() => parsedOptions.isDisabled ? undefined : `${parsedOptions.prefix}theme--${name.value}`);
  const themeNames = __mf_51(() => Object.keys(computedThemes.value));
  if (SUPPORTS_MATCH_MEDIA) {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    function updateSystemName() {
      systemName.value = media.matches ? 'dark' : 'light';
    }
    updateSystemName();
    media.addEventListener('change', updateSystemName, {
      passive: true
    });
    if (__mf_32()) {
      __mf_40(() => {
        media.removeEventListener('change', updateSystemName);
      });
    }
  }
  function install(app) {
    if (parsedOptions.isDisabled) return;
    const head = app._context.provides.usehead;
    if (head) {
      function getHead() {
        return {
          style: [{
            textContent: styles.value,
            id: parsedOptions.stylesheetId,
            nonce: parsedOptions.cspNonce || false,
            tagPosition: 'bodyOpen'
          }]
        };
      }
      if (head.push) {
        const entry = head.push(getHead);
        if (IN_BROWSER) {
          __mf_161(styles, () => {
            entry.patch(getHead);
          });
        }
      } else {
        if (IN_BROWSER) {
          head.addHeadObjs(__mf_51(getHead));
          __mf_162(() => head.updateDOM());
        } else {
          head.addHeadObjs(getHead());
        }
      }
    } else {
      if (IN_BROWSER) {
        __mf_161(styles, updateStyles, {
          immediate: true
        });
      } else {
        updateStyles();
      }
      function updateStyles() {
        upsertStyles(parsedOptions.stylesheetId, parsedOptions.cspNonce, styles.value);
      }
    }
  }
  let _transitionOrigin;
  function setTransitionOrigin(e) {
    if (!e) {
      _transitionOrigin = null;
      return;
    }
    let x;
    let y;
    if (isElement(e)) {
      const box = new Box(e);
      x = box.left + box.width / 2;
      y = box.top + box.height / 2;
    } else {
      x = e.clientX;
      y = e.clientY;
    }
    const originX = Math.min(98.9, 100 * x / window.innerWidth); // clip to avoid glitches
    const originY = 100 * y / window.innerHeight;
    _transitionOrigin = `${originX.toFixed(2)}% ${originY.toFixed(2)}%`;
  }
  function resolveTransitionOptions(transition) {
    const opt = transition ?? parsedOptions.transition;
    if (!opt && !_transitionOrigin) return false;
    const global = isObject(parsedOptions.transition) ? parsedOptions.transition : {};
    const local = isObject(transition) ? transition : {};
    return {
      origin: local.origin ?? _transitionOrigin ?? global.origin,
      duration: local.duration ?? global.duration
    };
  }
  function withPageTransition(callback, options) {
    if (!IN_BROWSER || !document.startViewTransition || PREFERS_REDUCED_MOTION()) {
      callback();
      return Promise.resolve();
    }
    const origin = options.origin ?? '50% 0%';
    const duration = options.duration ?? '500ms';
    const style = document.createElement('style');
    style.textContent = `html:active-view-transition-type(vuetify-theme)::view-transition-old(root) { animation: none; }` + `html:active-view-transition-type(vuetify-theme)::view-transition-new(root) { animation: v-circle-in ${duration} ease-in-out; }` + `@keyframes v-circle-in {` + `  from { clip-path: circle(0% at ${origin}); }` + `  to { clip-path: circle(150% at ${origin}); }` + `}`;
    document.head.appendChild(style);
    const transition = document.startViewTransition({
      update: () => callback(),
      types: ['vuetify-theme']
    });
    transition.finished.then(() => {
      _transitionOrigin = null;
      style.remove();
    });
    return transition.updateCallbackDone;
  }
  function change(themeName, transition) {
    if (themeName !== 'system' && !themeNames.value.includes(themeName)) {
      consoleWarn(`Theme "${themeName}" not found on the Vuetify theme instance`);
      return Promise.resolve();
    }
    const apply = () => {
      name.value = themeName;
    };
    const transitionOptions = resolveTransitionOptions(transition);
    if (transitionOptions) {
      return withPageTransition(apply, transitionOptions);
    }
    apply();
    return Promise.resolve();
  }
  function cycle(themeArray = themeNames.value, transition) {
    const currentIndex = themeArray.indexOf(name.value);
    const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % themeArray.length;
    return change(themeArray[nextIndex], transition);
  }
  function toggle(themeArray = ['light', 'dark'], transition) {
    return cycle(themeArray, transition);
  }
  const globalName = new Proxy(name, {
    get(target, prop) {
      return Reflect.get(target, prop);
    },
    set(target, prop, val) {
      if (prop === 'value') {
        deprecate(`theme.global.name.value = ${val}`, `theme.change('${val}')`);
      }
      return Reflect.set(target, prop, val);
    }
  });
  return {
    install,
    change,
    cycle,
    toggle,
    setTransitionOrigin,
    isDisabled: parsedOptions.isDisabled,
    isSystem,
    name,
    themes,
    current,
    computedThemes,
    prefix: parsedOptions.prefix,
    themeClasses,
    styles,
    global: {
      name: globalName,
      current
    }
  };
}
function useTheme() {
  getCurrentInstance('useTheme');
  const theme = __mf_112(ThemeSymbol, null);
  if (!theme) throw new Error('Could not find Vuetify theme injection');
  return theme;
}

// Composables
const VuetifyLayoutKey = Symbol.for('vuetify:layout');
function useLayout() {
  const layout = __mf_112(VuetifyLayoutKey);
  if (!layout) throw new Error('[Vuetify] Could not find injected layout');
  return {
    getLayoutItem: layout.getLayoutItem,
    mainRect: layout.mainRect,
    mainStyles: layout.mainStyles,
    layoutRect: layout.layoutRect
  };
}

/**
 * Centralized key alias mapping for consistent key normalization across the hotkey system.
 *
 * This maps various user-friendly aliases to canonical key names that match
 * KeyboardEvent.key values (in lowercase) where possible.
 */
const keyAliasMap = {
  // Modifier aliases (from vue-use, other libraries, and current implementation)
  control: 'ctrl',
  command: 'cmd',
  option: 'alt',
  // Arrow key aliases (common abbreviations)
  up: 'arrowup',
  down: 'arrowdown',
  left: 'arrowleft',
  right: 'arrowright',
  // Other common key aliases
  esc: 'escape',
  spacebar: ' ',
  space: ' ',
  return: 'enter',
  del: 'delete',
  // Symbol aliases (existing from hotkey-parsing.ts)
  plus: '+',
  slash: '/',
  underscore: '_',
  minus: '-',
  hyphen: '-'
};

/**
 * Normalizes a key string to its canonical form using the alias map.
 *
 * @param key - The key string to normalize
 * @returns The canonical key name in lowercase
 */
function normalizeKey(key) {
  const lowerKey = key.toLowerCase();
  return keyAliasMap[lowerKey] || lowerKey;
}

// Utilities
class ParseError extends Error {}

/**
 * Splits a single combination string into individual key parts.
 * Grammar:
 *
 * sequence   = alternate *('-' alternate)
 * alternate  = combo *('/' combo)
 * combo      = key *(('+' | '_') key)
 * key        = /./ *(/[^-/+_ ]/)
 *
 */
function parseKeyCombination(input) {
  let pos = 0;
  try {
    const result = parseSequence();
    if (!atEnd()) {
      throw new ParseError(`Unexpected character '${peek()}' at position ${pos}`);
    }
    return result;
  } catch (err) {
    if (err instanceof ParseError) {
      consoleWarn(`Invalid hotkey combination: ${err.message}\n  ${input}\n  ${' '.repeat(pos)}^`);
      return '';
    } else {
      throw err;
    }
  }
  function peek(ahead = 0) {
    return pos + ahead < input.length ? input[pos + ahead] : null;
  }
  function consume() {
    if (pos >= input.length) {
      throw new ParseError('Unexpected end of input');
    }
    return input[pos++];
  }
  function atEnd() {
    return pos >= input.length;
  }

  // sequence = alternate *('-' alternate)
  function parseSequence() {
    const parts = [parseAlternate()];
    while (peek() === '-') {
      consume();
      parts.push(parseAlternate());
    }
    if (parts.length === 1) return parts[0];
    return {
      type: 'sequence',
      parts
    };
  }

  // alternate = combo *('/' combo)
  function parseAlternate() {
    const parts = [parseCombo()];
    while (peek() === '/') {
      consume();
      parts.push(parseCombo());
    }
    if (parts.length === 1) return parts[0];
    return {
      type: 'alternate',
      parts
    };
  }

  // combo = key *(('+' | '_') key)
  function parseCombo() {
    const keys = [parseKey()];
    while (includes(['+', '_'], peek())) {
      consume();
      keys.push(parseKey());
    }
    if (keys.length === 1) return keys[0];
    return {
      type: 'combo',
      parts: keys
    };
  }

  // key = /./ *(/[^-/+_ ]/)
  function parseKey() {
    const ch = peek();
    if (!isString(ch)) {
      throw new ParseError('Unexpected end of input');
    }
    const next = peek(1);
    if (isSep(ch) && isString(next) && !isSep(next)) {
      throw new ParseError(`Unexpected separator '${ch}' at position ${pos}`);
    }
    const first = consume();
    // separator keys are always a single character
    if (isSep(first)) return first;
    const chars = [first];
    while (!atEnd() && !isSep(peek()) && peek() !== ' ') {
      chars.push(consume());
    }
    return normalizeKey(chars.join(''));
  }
}
function isSep(char) {
  return includes(['-', '/', '+', '_'], char);
}

// Composables
const MODIFIERS = ['ctrl', 'shift', 'alt', 'meta', 'cmd'];
const modifiersSet = new Set(MODIFIERS);
function isModifier(key) {
  return modifiersSet.has(key);
}
const emptyModifiers = Object.fromEntries(MODIFIERS.map(m => [m, false]));
const APPLE_PLATFORM = /mac|iphone|ipad|ipod/i;
const TEXT_INPUT_TYPES = new Set(['text', 'search', 'email', 'password', 'tel', 'url', 'number', 'date', 'datetime-local', 'month', 'time', 'week']);
const CONTROL_KEYS = new Set([' ', 'Enter', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown']);
function isTextField(element) {
  if (element.tagName === 'INPUT') return TEXT_INPUT_TYPES.has(element.type);
  return element.tagName === 'TEXTAREA' || element.tagName === 'SELECT' || element.isContentEditable || element.contentEditable === 'true' || ['textbox', 'searchbox', 'combobox'].includes(element.getAttribute('role') ?? '');
}
function useHotkey(keys, callback, options = {}) {
  if (!IN_BROWSER) return function () {};
  const {
    event = 'keydown',
    inputs = false,
    preventDefault = true,
    sequenceTimeout = 1000
  } = options;
  const isMac = APPLE_PLATFORM.test(navigator?.userAgent ?? '');
  let timeout = 0;
  let keyGroups;
  let isSequence = false;
  let groupIndex = 0;
  function isInputFocused(e) {
    const activeElement = getActiveElement();
    if (__mf_53(inputs) || !activeElement) return false;
    if (isTextField(activeElement)) return true;

    // checkboxes, radios, ranges, spinbuttons and button inputs keep the keys they act on
    return (activeElement.tagName === 'INPUT' || activeElement.getAttribute('role') === 'spinbutton') && !e.ctrlKey && !e.metaKey && !e.altKey && CONTROL_KEYS.has(e.key);
  }
  function resetSequence() {
    groupIndex = 0;
    clearTimeout(timeout);
  }
  function handler(e) {
    // a modifier press must not reset a sequence; Safari sends the IME commit Enter with keyCode 229
    if (e.isComposing || e.keyCode === 229 || ['Control', 'Shift', 'Alt', 'AltGraph', 'Meta'].includes(e.key)) return;
    if (e.repeat && isSequence) return;
    const group = keyGroups[groupIndex];
    if (!group || isInputFocused(e)) return;
    if (!matchesKeyGroup(e, group, isMac)) {
      if (!isSequence) return;
      const restart = groupIndex > 0 && matchesKeyGroup(e, keyGroups[0], isMac);
      resetSequence();
      if (!restart) return;
    }
    if (__mf_53(preventDefault)) e.preventDefault();
    if (!isSequence) {
      callback(e);
      return;
    }
    clearTimeout(timeout);
    groupIndex++;
    if (groupIndex === keyGroups.length) {
      callback(e);
      resetSequence();
      return;
    }
    timeout = window.setTimeout(resetSequence, __mf_53(sequenceTimeout));
  }
  function cleanup() {
    window.removeEventListener(__mf_53(event), handler);
    clearTimeout(timeout);
  }
  __mf_161(() => __mf_53(keys), newKeys => {
    cleanup();
    if (newKeys) {
      const parsed = parseKeyCombination(newKeys.toLowerCase());
      if (parsed) {
        const parts = !isString(parsed) && parsed.type === 'sequence' ? parsed.parts : [parsed];
        isSequence = parts.length > 1;
        keyGroups = parts;
        resetSequence();
        window.addEventListener(__mf_53(event), handler);
      }
    }
  }, {
    immediate: true
  });

  // Watch for changes in the event type to re-register the listener
  __mf_161(() => __mf_53(event), (newEvent, oldEvent) => {
    if (oldEvent && keyGroups && keyGroups.length > 0) {
      window.removeEventListener(oldEvent, handler);
      window.addEventListener(newEvent, handler);
    }
  });
  __mf_40(cleanup, true);
  return cleanup;
}
function matchesKeyGroup(e, group, isMac) {
  if (!isString(group) && group.type === 'alternate') {
    return group.parts.some(part => matchesKeyGroup(e, part, isMac));
  }
  const {
    modifiers,
    actualKey
  } = parseKeyGroup(group);
  const expectCtrl = modifiers.ctrl || !isMac && (modifiers.cmd || modifiers.meta);
  const expectMeta = isMac && (modifiers.cmd || modifiers.meta);
  return e.ctrlKey === expectCtrl && e.metaKey === expectMeta && e.shiftKey === modifiers.shift && e.altKey === modifiers.alt && e.key.toLowerCase() === actualKey?.toLowerCase();
}
function parseKeyGroup(group) {
  const parts = isString(group) ? [group] : group.parts;
  const modifiers = {
    ...emptyModifiers
  };
  let actualKey;
  for (const part of parts) {
    if (isModifier(part)) {
      modifiers[part] = true;
    } else {
      // TODO: handle multiple keys
      actualKey = part;
    }
  }
  return {
    modifiers,
    actualKey
  };
}

// Utilities
function read(segment, text, start, tail, parts, content) {
  const limit = Math.min(segment.max, segment.limit?.(parts) ?? segment.max);
  let index = start;
  let digits = '';
  let filled = false;
  while (index < text.length && !filled && (segment.pattern ?? /\d/).test(text[index])) {
    if (!segment.pattern && Number(digits + text[index]) > limit) {
      digits = String(limit).padStart(digits.length + 1, '0');
      index++;
      filled = true;
      break;
    }
    digits += segment.convert?.(text[index]) ?? text[index];
    index++;
    if (segment.min && !Number(digits)) digits = '0';
    filled = digits.length === segment.size;
  }
  const end = index;

  // only the last segment swallows what follows, elsewhere a second separator means an empty one
  if (tail) {
    while (index < text.length && !content(text[index])) index++;
  } else if (index < text.length && !content(text[index])) {
    index++;
  }

  // a segment with no room left for another digit is closed, e.g. 4 is April
  filled ||= !segment.pattern && !!digits && Number(digits) * 10 > limit;
  return {
    digits,
    index,
    end,
    filled,
    closed: index > end
  };
}

// a segment cannot be left holding less than its minimum, e.g. a month is never 00
function close(segment, digits, left) {
  if (segment.pattern) return digits;
  const value = String(Math.max(Number(digits), left ? segment.min : 0));
  return segment.pad ? value.padStart(segment.size, '0') : value;
}

// a segment read before the one that narrows it is capped afterwards, e.g. 31.04 is April 30th
function cap(value, parts, limited) {
  let result = value;
  for (const {
    segment,
    at
  } of limited) {
    const digits = parts[segment.key];
    const limit = segment.limit(parts);
    if (Number(digits) <= limit) continue;
    const capped = String(limit).padStart(digits.length, '0');
    parts[segment.key] = capped;
    result = result.slice(0, at) + capped + result.slice(at + digits.length);
  }
  return result;
}
function measure(sections, text, caret, content) {
  let index = 0;
  let result = '';
  let gaps = false;
  let resultCaret = -1;
  let width = 0;
  let base = 0;
  let pending = '';
  let complete = true;
  const parts = {};
  const limited = [];
  for (const [i, {
    segment,
    separator: next
  }] of sections.entries()) {
    const tail = i === sections.length - 1;
    const separator = tail ? '' : next;
    const start = index;
    const section = read(segment, text, index, tail, parts, content);
    let digits = section.digits;
    index = section.index;
    const typed = digits.length;
    const editing = caret >= start && caret <= section.end;
    const holds = editing || caret >= start && caret < index;
    if (!digits) {
      // a hole only ends the value when nothing comes after it
      if (tail || !section.closed) complete = false;
      if (!section.closed) break;
      if (holds && resultCaret === -1) {
        resultCaret = result.length + pending.length;
      }

      // an empty segment keeps its place as long as a later one still holds digits
      pending += separator;
      base += segment.size + separator.length;
      continue;
    }

    // a separator closes a segment only once the caret has moved on
    const done = section.filled || typed === segment.size || section.closed && !editing;
    if (typed < segment.size && done) {
      digits = close(segment, digits, caret >= section.end);
    }
    if (pending) gaps = true;
    parts[segment.key] = digits;
    result += pending + digits;
    pending = '';
    if (segment.limit) limited.push({
      segment,
      at: result.length - digits.length
    });
    width = base + digits.length;
    if (holds && resultCaret === -1) {
      resultCaret = caret >= start + typed && done ? result.length + separator.length : result.length - typed + Math.min(caret - start, typed);
    }
    if (typed < segment.size && !section.filled && !section.closed) {
      // an unpadded last segment is whole at any length, e.g. the 1 in 10.0.0.1
      complete &&= tail && !segment.pad;
      break;
    }
    base += segment.size + separator.length;
    result += separator;
    if (separator) width = base;
  }
  result = cap(result, parts, limited);
  return {
    value: result,
    caret: resultCaret === -1 ? result.length : resultCaret,
    width,
    gaps,
    complete
  };
}

// segments have a fixed width, so typing inside one overwrites instead of shifting
function overtype(text, start, typed, content, accepted) {
  const chars = [...text];
  let caret = start;
  let wrote = -1;
  function isContent(index) {
    return content(chars[index]);
  }
  for (const char of typed) {
    while (caret < chars.length && !isContent(caret)) caret++;
    if (!accepted(char)) {
      // a typed separator jumps to the next segment, from the start of one it has nothing to close
      if (caret && isContent(caret - 1)) {
        while (caret < chars.length && isContent(caret)) caret++;
      }
    } else if (caret < chars.length) {
      chars[caret] = char;
      wrote = caret++;
    }
  }
  while (caret < chars.length && !isContent(caret)) caret++;
  return {
    value: chars.join(''),
    caret,
    wrote
  };
}
function sectionAt(text, at, content) {
  let start = at;
  let end = at;
  while (start && content(text[start - 1])) start--;
  while (end < text.length && content(text[end])) end++;
  return {
    start,
    end
  };
}

// deleting takes out digits but leaves the separators, so the segments keep their place
function remove(value, start, count, after, content) {
  const cut = value.slice(start, start + count);
  const tail = value.slice(start + count);
  const kept = [...tail].some(content) ? [...cut].filter(char => !content(char)).join('') : '';
  const result = value.slice(0, start) + kept + tail;
  return {
    value: [...result].some(content) ? result : '',
    // a separator that survived the delete is stepped over instead of removed
    caret: after ? start + kept.length : start
  };
}
function createSegmentMask(items, slot = '_') {
  const sections = [];
  for (const [index, item] of items.entries()) {
    if (isString(item)) {
      const last = sections.at(-1);
      if (last && !last.separator) last.separator = item;
      continue;
    }
    const {
      size,
      key = String(index),
      pattern,
      convert,
      min = 0,
      max,
      pad = true
    } = item;
    const top = 10 ** size - 1;
    sections.push({
      segment: {
        key,
        pattern,
        convert,
        size,
        min,
        max: isFunction(max) ? top : Math.min(max ?? top, top),
        limit: isFunction(max) ? max : undefined,
        pad
      },
      separator: ''
    });
  }
  const separators = sections.map(section => section.separator).join('');
  function content(char) {
    return !!char && !separators.includes(char);
  }
  function accepted(char) {
    return !!char && sections.some(({
      segment
    }) => (segment.pattern ?? /\d/).test(char));
  }
  function clean(text) {
    return [...text.trimStart()].filter(char => separators.includes(char) || accepted(char)).join('');
  }
  const template = sections.map(({
    segment,
    separator
  }, i) => {
    const last = i === sections.length - 1;
    return slot.repeat(segment.size) + (last ? '' : separator);
  }).join('');
  function mask(input, caret = -1) {
    const before = caret === -1 ? -1 : clean(input.slice(0, caret)).length;
    return measure(sections, clean(input), before, content);
  }
  function format(value) {
    return mask(value).value;
  }
  function isDelimiter(text, index) {
    return !content(text[index]);
  }
  function isComplete(text) {
    const masked = mask(text);
    return !!text && masked.complete && !masked.gaps;
  }

  // the rest of the format after what is on screen, which may lack padding the mask already added
  function hint(text) {
    const masked = mask(text);
    let at = 0;
    function digitsLeft(value, from) {
      let end = from;
      while (content(value[end])) end++;
      return end - from;
    }
    let seen = 0;
    while (at < masked.value.length && seen < text.length) {
      if (masked.value[at] === text[seen]) {
        at++;
        seen++;
      } else if (digitsLeft(masked.value, at) > digitsLeft(text, seen)) {
        at++;
      } else {
        return '';
      }
    }
    let left = masked.value.slice(at) + template.slice(masked.width);
    for (const char of text.slice(seen)) {
      const next = left.indexOf(char);
      if (next === -1) return '';
      left = left.slice(next + 1);
    }
    return left;
  }
  function type(value, caret, char) {
    const masked = mask(value);
    // a value the mask would rewrite has no segments to overwrite, and one that can still take a digit is edited by inserting
    const inside = caret !== value.length && (!masked.gaps || content(value[caret])) && masked.value === value && mask(value + '0').value !== value + '0';
    if (inside) {
      const {
        value: overtyped,
        caret: at,
        wrote
      } = overtype(value, caret, char, content, accepted);
      // the mask has the last word on the segments the overwrite made invalid, e.g. February 31st
      const next = mask(overtyped, at);
      if (wrote === -1 || next.value.length !== overtyped.length || next.value[wrote] === overtyped[wrote]) {
        return next;
      }

      // a segment that cannot hold what was typed into it starts over with it, e.g. 9 over a 12 is September
      const {
        start,
        end
      } = sectionAt(overtyped, wrote, content);
      return mask(overtyped.slice(0, start) + overtyped[wrote] + overtyped.slice(end), start + 1);
    }
    function count(text) {
      return [...text].filter(content).length;
    }
    function place(at) {
      return mask(value.slice(0, at) + char + value.slice(at), at + char.length);
    }
    const placed = place(caret);

    // two separators in a row hold an empty segment, what the segment behind it cannot take goes inside
    const empty = caret + 1 < value.length && !content(value[caret]) && !content(value[caret + 1]);
    return masked.gaps && empty && count(placed.value) <= count(value) ? place(caret + 1) : placed;
  }
  function insert(value, start, end, text) {
    if (start === end) {
      return type(value, start, text);
    }

    // a substitution empties the segments it covers first, then takes the characters one at a time
    let state = remove(value, start, end - start, false, content);
    for (const char of text) state = type(state.value, state.caret, char);
    return state;
  }
  function erase(value, start, end, forward) {
    if (start !== end) {
      return remove(value, start, end - start, false, content);
    }
    if (forward) {
      return start < value.length ? remove(value, start, 1, true, content) : {
        value,
        caret: start
      };
    }
    return start ? remove(value, start - 1, 1, false, content) : {
      value,
      caret: start
    };
  }
  return {
    template,
    format,
    unformat: format,
    // only for segmented mask to avoid 112 being same ambiguous result for 1/12 and 11/2
    isDelimiter,
    isComplete,
    hint,
    insert,
    erase
  };
}

// Utilities
const delimiters = /[-!$%^&*()_+|~=`{}[\]:";'<>?,./\\ ]/;
const tokens = {
  '#': {
    pattern: /[0-9]/
  },
  A: {
    pattern: /[A-Z]/i,
    convert: v => v.toUpperCase()
  },
  a: {
    pattern: /[a-z]/i,
    convert: v => v.toLowerCase()
  },
  N: {
    pattern: /[0-9A-Z]/i,
    convert: v => v.toUpperCase()
  },
  n: {
    pattern: /[0-9a-z]/i,
    convert: v => v.toLowerCase()
  },
  X: {
    pattern: delimiters
  }
};
function createTokenMask(mask, custom = {}, slot = '_') {
  const all = {
    ...tokens,
    ...custom
  };

  // one entry per character on screen, an escaped mask character takes two in the mask but one here
  const parts = [];
  for (let i = 0; i < mask.length; i++) {
    if (mask[i] === '\\') parts.push({
      char: mask[++i]
    });else if (mask[i] in all) parts.push({
      token: mask[i],
      char: slot
    });else parts.push({
      char: mask[i]
    });
  }
  const template = parts.map(part => part.char).join('');
  function isToken(char) {
    return char in all;
  }
  function accepts(token, char) {
    return isString(char) && char !== slot && isToken(token) && all[token].pattern.test(char);
  }
  function convert(token, char) {
    return all[token].convert?.(char) ?? char;
  }
  function serialize(cells) {
    const last = cells.findLastIndex((_, index) => isFilled(cells, index));
    if (last < 0) return '';
    let end = last + 1;
    while (end < parts.length && !parts[end].token) end++;
    return cells.slice(0, end).join('');
  }
  function format(value) {
    const text = value.trim().replace(/\s+/g, ' ');
    if (mask.length === 0 || text.length === 0) return text;
    let textIndex = 0;
    let maskIndex = 0;
    let result = '';
    let gaps = false;
    while (maskIndex < mask.length) {
      const maskChar = mask[maskIndex];
      const textChar = text[textIndex];
      if (maskChar === '\\') {
        result += mask[maskIndex + 1];
        maskIndex += 2;
        continue;
      }
      if (!isToken(maskChar)) {
        result += maskChar;
        if (textChar === maskChar) textIndex++;
      } else if (textChar === slot) {
        result += slot;
        gaps = true;
        textIndex++;
      } else if (accepts(maskChar, textChar)) {
        result += convert(maskChar, textChar);
        textIndex++;
      } else if (textIndex < text.length) {
        textIndex++;
        continue;
      } else {
        break;
      }
      maskIndex++;
    }
    return gaps ? serialize([...result]) : result;
  }
  function delimiterMap(text) {
    const result = Array(text.length).fill(true);
    let textIndex = 0;
    let maskIndex = 0;
    while (textIndex < text.length) {
      const maskChar = mask[maskIndex];
      const textChar = text[textIndex];
      if (!isString(maskChar)) {
        result[textIndex++] = false;
        continue;
      }
      if (maskChar === '\\') {
        if (textChar === mask[maskIndex + 1]) textIndex++;
        maskIndex += 2;
        continue;
      }
      if (textChar === slot && isToken(maskChar) || accepts(maskChar, textChar)) {
        result[textIndex++] = false;
        maskIndex++;
        continue;
      }
      if (maskChar !== textChar) {
        while (maskIndex < mask.length && !accepts(mask[maskIndex++], textChar));
        continue;
      }
      textIndex++;
      maskIndex++;
    }
    return result;
  }
  function unformat(text) {
    const map = delimiterMap(text);
    return [...text].filter((_, i) => !map[i]).join('');
  }
  function isDelimiter(text, index) {
    return !!delimiterMap(text)[index];
  }
  function isComplete(text) {
    if (!text) return false;
    const masked = format(text);
    return masked.length === template.length && !masked.includes(slot) && unformat(text) === unformat(masked);
  }
  function hint(text) {
    return template.slice(text.length);
  }
  function toCells(value) {
    return parts.map((part, i) => value[i] ?? part.char);
  }
  function isFilled(cells, index) {
    return !!parts[index].token && cells[index] !== slot;
  }
  function blank(cells, start, end) {
    for (let i = start; i < end; i++) {
      if (parts[i]?.token) cells[i] = slot;
    }
  }

  // typing into a taken slot pushes what follows into the nearest gap, without one it overwrites
  function shift(cells, index) {
    const slots = [];
    for (let i = index; i < parts.length; i++) {
      if (!parts[i].token) continue;
      slots.push(i);
      if (cells[i] === slot) break;
    }
    const target = slots.at(-1);
    if (slots.length < 2 || cells[target] !== slot) return;
    const blocked = slots.slice(1).some((to, i) => !accepts(parts[to].token, cells[slots[i]]));
    if (blocked) return;
    for (let i = slots.length - 1; i > 0; i--) {
      cells[slots[i]] = cells[slots[i - 1]];
    }
  }
  function insert(value, start, end, text) {
    const cells = toCells(value);
    let caret = start;
    let moved = false;
    blank(cells, start, end);
    for (const char of text) {
      let at = caret;
      let matched = false;
      while (at < parts.length && !parts[at].token) {
        matched = char === parts[at++].char;
        if (matched) break;
      }
      if (matched) {
        caret = at;
        moved = true;
        continue;
      }
      if (at >= parts.length || !accepts(parts[at].token, char)) continue;
      if (isFilled(cells, at)) shift(cells, at);
      cells[at] = convert(parts[at].token, char);
      caret = at + 1;
      moved = true;
    }
    if (!moved) return {
      value,
      caret: start
    };
    while (caret < parts.length && !parts[caret].token) caret++;
    const result = serialize(cells);
    return {
      value: result,
      caret: Math.min(caret, result.length)
    };
  }
  function erase(value, start, end, forward) {
    const cells = toCells(value);
    let caret = start;
    if (start !== end) {
      blank(cells, start, end);
    } else if (forward) {
      const index = cells.findIndex((_, i) => i >= start && isFilled(cells, i));
      if (index === -1) return {
        value,
        caret
      };
      cells[index] = slot;
    } else {
      const index = parts.findLastIndex((part, i) => i < start && part.token);
      if (index === -1) return {
        value,
        caret
      };
      cells[index] = slot;
      caret = index;
    }
    const result = serialize(cells);
    return {
      value: result,
      caret: Math.min(caret, result.length)
    };
  }
  return {
    template,
    format,
    unformat,
    isDelimiter,
    isComplete,
    hint,
    insert,
    erase
  };
}

// Composables
const removedPresets = ['credit-card', 'date', 'date-time', 'iso-date', 'iso-date-time', 'phone', 'social', 'time', 'time-with-seconds'];

// moves a value to another engine, the caret stays after the same number of filled places
function remask(from, to, value, caret) {
  const places = Array.from(value.slice(0, caret)).filter((_, index) => !from.isDelimiter(value, index)).length;
  const next = to.format(from.unformat(value));
  let at = 0;
  for (let seen = 0; at < next.length && seen < places; at++) {
    if (!to.isDelimiter(next, at)) seen++;
  }
  return {
    value: next,
    caret: at
  };
}
function createMask(options) {
  const {
    mask,
    tokens,
    slot = '_'
  } = options;
  const strip = new RegExp(String.raw`[^\p{L}\p{N}${slot.replace(/[\\\]^-]/g, String.raw`\$&`)}]`, 'gu');
  function build(pattern) {
    if (isString(pattern)) return createTokenMask(pattern, tokens, slot);
    if (isArray(pattern)) return createSegmentMask(pattern, slot);
    return pattern;
  }
  if (isString(mask) && removedPresets.includes(mask)) {
    consoleError(`Mask preset '${mask}' was removed, pass the pattern instead`);
  }
  const engine = isFunction(mask) ? undefined : build(mask);
  function resolve(value) {
    return engine ?? build(mask(value.replace(strip, '')));
  }

  // a function mask picks its engine from the value the edit leads to
  function settle(from, next) {
    const to = resolve(next.value);
    return to.template === from.template ? next : remask(from, to, next.value, next.caret);
  }
  function insert(value, start, end, text) {
    const from = resolve(value);
    const to = resolve(value.slice(0, start) + text + value.slice(end));
    if (to.template === from.template) {
      return settle(from, from.insert(value, start, end, text));
    }
    const moved = remask(from, to, value, start);
    const next = to.insert(moved.value, moved.caret, remask(from, to, value, end).caret, text);
    return next.value === moved.value ? {
      value,
      caret: start
    } : settle(to, next);
  }
  function erase(value, start, end, forward) {
    const from = resolve(value);
    return settle(from, from.erase(value, start, end, forward));
  }
  return {
    resolve,
    format: value => resolve(value).format(value),
    unformat: text => resolve(text).unformat(text),
    isDelimiter: (text, index) => resolve(text).isDelimiter(text, index),
    isComplete: text => resolve(text).isComplete(text),
    hint: text => resolve(text).hint(text),
    insert,
    erase
  };
}
function toMaskOptions(mask) {
  return isString(mask) || isArray(mask) || isFunction(mask) || mask && !('mask' in mask) ? {
    mask: mask ?? ''
  } : mask ?? {
    mask: ''
  };
}
function useMask(props) {
  const core = __mf_80(() => createMask(toMaskOptions(props.mask)));
  function mask(text) {
    return isString(text) ? core.value.format(text) : '';
  }
  function unmask(text) {
    return isString(text) ? core.value.unformat(text) : null;
  }
  return {
    isDelimiter: (text, index) => core.value.isDelimiter(text, index),
    isValid: text => !!text && unmask(text) === unmask(mask(text)),
    isComplete: text => core.value.isComplete(text),
    mask,
    unmask,
    insert: (value, start, end, text) => core.value.insert(value, start, end, text),
    erase: (value, start, end, forward) => core.value.erase(value, start, end, forward),
    template: __mf_51(() => core.value.resolve('').template)
  };
}

// Utilities
function createRules(options, locale) {
  const {
    t
  } = locale;
  const aliases = {
    required: err => {
      return v => {
        // If the modifier .number is used, the 0 will be a number and it's a falsy value so we need to check for it
        return v === 0 || !!v || t(err || '$vuetify.rules.required');
      };
    },
    email: err => {
      return v => !v || isString(v) && /^.+@\S+\.\S+$/.test(v) || t(err || '$vuetify.rules.email');
    },
    number: err => {
      return v => !v || !isNaN(Number(v)) || t(err || '$vuetify.rules.number');
    },
    integer: err => {
      return v => /^[\d]*$/.test(v) || t(err || '$vuetify.rules.integer');
    },
    capital: err => {
      return v => /^[A-Z]*$/.test(v) || t(err || '$vuetify.rules.capital');
    },
    maxLength: (len, err) => {
      return v => !v || v.length <= len || t(err || '$vuetify.rules.maxLength', len);
    },
    minLength: (len, err) => {
      return v => !v || v.length >= len || t(err || '$vuetify.rules.minLength', len);
    },
    strictLength: (len, err) => {
      return v => !v || v.length === len || t(err || '$vuetify.rules.strictLength', len);
    },
    exclude: (forbiddenCharacters, err) => {
      return v => {
        let error = true;
        for (const character of forbiddenCharacters) {
          if (v.includes(character)) error = err || t('$vuetify.rules.exclude', character);
        }
        return error;
      };
    },
    notEmpty: err => {
      return v => v && v.length > 0 || t(err || '$vuetify.rules.notEmpty');
    },
    pattern: (pattern, err) => {
      return v => !v || pattern.test(v) || t(err || '$vuetify.rules.pattern');
    },
    ...options?.aliases
  };
  function resolve(fn) {
    return __mf_80(() => fn().map(rule => {
      let ruleName = null;
      let ruleParams = [undefined];
      if (Array.isArray(rule)) {
        ruleName = rule[0];
        ruleParams = rule.slice(1);
      } else if (isString(rule)) {
        ruleName = rule;
      }
      if (ruleName) {
        if (ruleName.startsWith('$')) {
          ruleName = ruleName.slice(1);
        }
        return aliases[ruleName]?.(...ruleParams);
      } else {
        return rule;
      }
    }));
  }
  return {
    resolve,
    aliases
  };
}
const RulesSymbol = Symbol.for('vuetify:rules');
function useRules(fn) {
  const rules = __mf_112(RulesSymbol, null);
  if (!fn) {
    if (!rules) {
      throw new Error('Could not find Vuetify rules injection');
    }
    return rules.aliases;
  }
  return rules?.resolve(fn) ?? __mf_51(fn);
}

// Composables
function createRulesPlugin(rules, locale) {
  return {
    install(app) {
      app.provide(RulesSymbol, createRules(rules, locale));
    }
  };
}

function createVuetify(vuetify = {}) {
  const {
    blueprint,
    ...rest
  } = vuetify;
  const options = mergeDeep(blueprint, rest);
  const {
    aliases = {},
    components = {},
    directives = {}
  } = options;
  const scope = __mf_31();
  return scope.run(() => {
    const defaults = createDefaults(options.defaults);
    const display = createDisplay(options.display, options.ssr);
    const theme = createTheme(options.theme);
    const icons = createIcons(options.icons);
    const locale = createLocale(options.locale);
    const date = createDate(options.date, locale);
    const goTo = createGoTo(options.goTo, locale);
    function install(app) {
      for (const key in directives) {
        app.directive(key, directives[key]);
      }
      for (const key in components) {
        app.component(key, components[key]);
      }
      for (const key in aliases) {
        app.component(key, defineComponent({
          ...aliases[key],
          name: key,
          aliasName: aliases[key].name
        }));
      }
      const appScope = __mf_31();
      appScope.run(() => {
        theme.install(app);
      });
      app.onUnmount(() => appScope.stop());
      app.provide(DefaultsSymbol, defaults);
      app.provide(RootDefaultsSymbol, defaults);
      app.provide(DisplaySymbol, display);
      app.provide(ThemeSymbol, theme);
      app.provide(IconSymbol, icons);
      app.provide(LocaleSymbol, locale);
      app.provide(DateOptionsSymbol, date.options);
      app.provide(DateAdapterSymbol, date.instance);
      app.provide(GoToSymbol, goTo);
      if (IN_BROWSER && options.ssr) {
        if (app.$nuxt) {
          app.$nuxt.hook("app:suspense:resolve", () => {
            display.update();
          });
        } else {
          const {
            mount
          } = app;
          app.mount = (...args) => {
            const vm = mount(...args);
            __mf_119(() => display.update());
            app.mount = mount;
            return vm;
          };
        }
      }
      {
        app.mixin({
          computed: {
            $vuetify() {
              return __mf_43({
                defaults: inject.call(this, DefaultsSymbol),
                display: inject.call(this, DisplaySymbol),
                theme: inject.call(this, ThemeSymbol),
                icons: inject.call(this, IconSymbol),
                locale: inject.call(this, LocaleSymbol),
                date: inject.call(this, DateAdapterSymbol)
              });
            }
          }
        });
      }
    }
    function unmount() {
      scope.stop();
    }
    return {
      install,
      unmount,
      defaults,
      display,
      theme,
      icons,
      locale,
      date,
      goTo
    };
  });
}
const version = "4.4.0";
createVuetify.version = version;
function inject(key) {
  const vm = this.$;
  const provides = vm.parent?.provides ?? vm.vnode.appContext?.provides;
  if (provides && key in provides) {
    return provides[key];
  }
}

const __mfPrebuildNamespace = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  createRulesPlugin,
  createVuetify,
  useDate,
  useDefaults,
  useDisplay,
  useGoTo,
  useHotkey,
  useLayout,
  useLocale,
  useMask,
  useRtl,
  useRules,
  useTheme,
  version
}, Symbol.toStringTag, { value: 'Module' }));

const __mfPrebuildExports = __mfPrebuildNamespace;
    const __mf_0 = __mfPrebuildExports["createVuetify"];
    const __mf_1 = __mfPrebuildExports["version"];
    const __mf_2 = __mfPrebuildExports["useDate"];
    const __mf_3 = __mfPrebuildExports["useDefaults"];
    const __mf_4 = __mfPrebuildExports["useDisplay"];
    const __mf_5 = __mfPrebuildExports["useGoTo"];
    const __mf_6 = __mfPrebuildExports["useLayout"];
    const __mf_7 = __mfPrebuildExports["useLocale"];
    const __mf_8 = __mfPrebuildExports["useRtl"];
    const __mf_9 = __mfPrebuildExports["useTheme"];
    const __mf_10 = __mfPrebuildExports["useHotkey"];
    const __mf_11 = __mfPrebuildExports["useMask"];
    const __mf_12 = __mfPrebuildExports["createRulesPlugin"];
    const __mf_13 = __mfPrebuildExports["useRules"];
    
    const _virtual_mf___mfe_internal__AiPetPlugin__mf_owner__169972744590031__prebuild__vuetify__prebuild__ = Reflect.get(__mfPrebuildNamespace, "default") ?? __mfPrebuildNamespace;

const _virtual_mf___mfe_internal__AiPetPlugin__mf_owner__169972744590031__prebuild__vuetify__prebuild__$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  createRulesPlugin: __mf_12,
  createVuetify: __mf_0,
  default: _virtual_mf___mfe_internal__AiPetPlugin__mf_owner__169972744590031__prebuild__vuetify__prebuild__,
  useDate: __mf_2,
  useDefaults: __mf_3,
  useDisplay: __mf_4,
  useGoTo: __mf_5,
  useHotkey: __mf_10,
  useLayout: __mf_6,
  useLocale: __mf_7,
  useMask: __mf_11,
  useRtl: __mf_8,
  useRules: __mf_13,
  useTheme: __mf_9,
  version: __mf_1
}, Symbol.toStringTag, { value: 'Module' }));

export { _virtual_mf___mfe_internal__AiPetPlugin__mf_owner__169972744590031__prebuild__vuetify__prebuild__$1 as _, isArray as a, isFunction as b, isUndefined as c, isNullOrUndefined as d, isNull as e, isObject as i };
