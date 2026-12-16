import { Fragment as e, computed as t, createBlock as n, createCommentVNode as r, createElementBlock as i, createElementVNode as a, createSlots as o, createTextVNode as s, createVNode as c, defineComponent as l, getCurrentScope as u, guardReactiveProps as d, mergeProps as f, normalizeClass as p, normalizeProps as m, normalizeStyle as h, onScopeDispose as g, openBlock as _, ref as ee, renderList as v, renderSlot as y, resolveDynamicComponent as b, shallowRef as x, toDisplayString as S, toValue as te, unref as C, useAttrs as w, watch as T, withCtx as E } from "vue";
import { VBtn as ne } from "vuetify/components/VBtn";
import { VCard as D } from "vuetify/components/VCard";
import { VChip as re } from "vuetify/components/VChip";
import { VDialog as ie } from "vuetify/components/VDialog";
import { VSheet as ae } from "vuetify/components/VSheet";
import { VTextField as oe } from "vuetify/components/VTextField";
import { A as se, G as ce, I as le, M as ue, O as de, P as fe, R as pe, U as me, W as O, X as he, Y as ge, Z as _e, _ as ve, a as ye, b as be, d as xe, f as Se, g as Ce, h as we, i as Te, j as Ee, k as De, l as Oe, m as ke, o as k, s as Ae, t as je, u as Me, v as Ne, y as Pe } from "./chunks/controllers-05QcJ1dW.js";
import { VAvatar as Fe } from "vuetify/components/VAvatar";
import { VBadge as Ie } from "vuetify/components/VBadge";
import { VCheckbox as Le } from "vuetify/components/VCheckbox";
import { VSwitch as Re } from "vuetify/components/VSwitch";
import { VDivider as ze } from "vuetify/components/VDivider";
import { VAlert as Be } from "vuetify/components/VAlert";
import { VProgressLinear as Ve } from "vuetify/components/VProgressLinear";
import { VTooltip as He } from "vuetify/components/VTooltip";
import { VMenu as Ue } from "vuetify/components/VMenu";
import { VList as We, VListItem as Ge } from "vuetify/components/VList";
import { VTextarea as Ke } from "vuetify/components/VTextarea";
import { VNavigationDrawer as qe } from "vuetify/components/VNavigationDrawer";
import { after as A, all as Je, allPass as Ye, any as Xe, anyPass as Ze, assertRuleTree as Qe, createAsyncRunner as j, createDebounce as $e, createDisposer as et, createLatestGate as tt, createPredicateFilter as nt, createRestartableInterval as rt, createRestartableTimeout as it, createRuleSet as at, deepFreeze as ot, evaluateRules as st, every as ct, fallback as lt, glassTokens as ut, isErr as dt, isOk as ft, listen as pt, mapResult as mt, matchesAllPredicates as ht, matchesAnyPattern as gt, none as _t, nonePass as vt, normalizeArray as yt, not as bt, radiiTokens as xt, ruleTree as St, spaceTokens as Ct, starshipColors as wt, toError as Tt, toResult as Et, toResultSync as Dt, toStyleString as Ot, toneColors as kt, unwrapOr as At } from "./core.js";
import jt, { starshipLightTheme as Mt } from "./theme.js";
// src/atoms/x-btn/x-btn.vue
var M = /* @__PURE__ */ l({
	name: "XBtn",
	inheritAttrs: !1,
	__name: "x-btn",
	props: {
		variant: { default: void 0 },
		color: { default: void 0 },
		size: { default: "default" },
		block: {
			type: Boolean,
			default: !1
		},
		loading: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		icon: {
			type: [String, Boolean],
			default: !1
		}
	},
	setup(e) {
		let r = e, i = w(), a = t(() => r.variant === "glass"), s = t(() => a.value ? "flat" : r.variant), c = t(() => {
			if (!a.value || r.color) return r.color;
		});
		return (e, t) => (_(), n(ne, f(C(i), {
			variant: s.value,
			color: c.value,
			size: r.size,
			block: r.block,
			loading: r.loading,
			disabled: r.disabled,
			icon: r.icon,
			class: ["x-btn", { "x-btn--glass": a.value }]
		}), o({
			default: E(() => [y(e.$slots, "default")]),
			_: 2
		}, [
			e.$slots.prepend ? {
				name: "prepend",
				fn: E(() => [y(e.$slots, "prepend")]),
				key: "0"
			} : void 0,
			e.$slots.append ? {
				name: "append",
				fn: E(() => [y(e.$slots, "append")]),
				key: "1"
			} : void 0,
			e.$slots.loader ? {
				name: "loader",
				fn: E(() => [y(e.$slots, "loader")]),
				key: "2"
			} : void 0
		]), 1040, [
			"variant",
			"color",
			"size",
			"block",
			"loading",
			"disabled",
			"icon",
			"class"
		]));
	}
}), N = /* @__PURE__ */ l({
	name: "XCard",
	inheritAttrs: !1,
	__name: "x-card",
	props: {
		variant: { default: void 0 },
		color: { default: void 0 },
		loading: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		hover: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let r = e, i = w(), a = t(() => r.variant === "glass"), s = t(() => a.value ? "flat" : r.variant);
		return (e, t) => (_(), n(D, f(C(i), {
			variant: s.value,
			color: r.color,
			loading: r.loading,
			disabled: r.disabled,
			class: ["x-card", {
				"x-card--glass": a.value,
				"x-card--hover": r.hover
			}]
		}), o({
			default: E(() => [y(e.$slots, "default")]),
			_: 2
		}, [
			e.$slots.image ? {
				name: "image",
				fn: E(() => [y(e.$slots, "image")]),
				key: "0"
			} : void 0,
			e.$slots.prepend ? {
				name: "prepend",
				fn: E(() => [y(e.$slots, "prepend")]),
				key: "1"
			} : void 0,
			e.$slots.title ? {
				name: "title",
				fn: E(() => [y(e.$slots, "title")]),
				key: "2"
			} : void 0,
			e.$slots.subtitle ? {
				name: "subtitle",
				fn: E(() => [y(e.$slots, "subtitle")]),
				key: "3"
			} : void 0,
			e.$slots.text ? {
				name: "text",
				fn: E(() => [y(e.$slots, "text")]),
				key: "4"
			} : void 0,
			e.$slots.actions ? {
				name: "actions",
				fn: E(() => [y(e.$slots, "actions")]),
				key: "5"
			} : void 0,
			e.$slots.loader ? {
				name: "loader",
				fn: E((t) => [y(e.$slots, "loader", m(d(t || {})))]),
				key: "6"
			} : void 0,
			e.$slots.append ? {
				name: "append",
				fn: E(() => [y(e.$slots, "append")]),
				key: "7"
			} : void 0
		]), 1040, [
			"variant",
			"color",
			"loading",
			"disabled",
			"class"
		]));
	}
}), P = /* @__PURE__ */ l({
	name: "XChip",
	inheritAttrs: !1,
	__name: "x-chip",
	props: {
		variant: { default: void 0 },
		color: { default: void 0 },
		size: { default: "default" },
		closable: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		filter: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["click:close"],
	setup(e, { emit: r }) {
		let i = e, a = r, s = w(), c = t(() => i.variant === "glass"), l = t(() => c.value ? "flat" : i.variant), u = () => {
			a("click:close");
		};
		return (e, t) => (_(), n(re, f(C(s), {
			variant: l.value,
			color: i.color,
			size: i.size,
			closable: i.closable,
			disabled: i.disabled,
			filter: i.filter,
			class: ["x-chip", { "x-chip--glass": c.value }],
			"onClick:close": u
		}), o({
			default: E((t) => [y(e.$slots, "default", m(d(t || {})))]),
			_: 2
		}, [
			e.$slots.prepend ? {
				name: "prepend",
				fn: E(() => [y(e.$slots, "prepend")]),
				key: "0"
			} : void 0,
			e.$slots.close ? {
				name: "close",
				fn: E(() => [y(e.$slots, "close")]),
				key: "1"
			} : void 0,
			e.$slots.append ? {
				name: "append",
				fn: E(() => [y(e.$slots, "append")]),
				key: "2"
			} : void 0
		]), 1040, [
			"variant",
			"color",
			"size",
			"closable",
			"disabled",
			"filter",
			"class"
		]));
	}
}), Nt = { class: "x-dialog__actions" }, F = /* @__PURE__ */ l({
	name: "XDialog",
	inheritAttrs: !1,
	__name: "x-dialog",
	props: {
		modelValue: {
			type: Boolean,
			default: !1
		},
		maxWidth: { default: 600 },
		width: { default: void 0 },
		persistent: {
			type: Boolean,
			default: !1
		},
		scrollable: {
			type: Boolean,
			default: !1
		},
		fullscreen: {
			type: Boolean,
			default: !1
		},
		transition: {}
	},
	emits: ["update:modelValue", "update:model-value"],
	setup(e, { emit: r }) {
		let i = e, s = r, l = w(), u = t({
			get: () => i.modelValue,
			set: (e) => {
				s("update:modelValue", e), s("update:model-value", e);
			}
		});
		return (e, t) => (_(), n(ie, f({
			modelValue: u.value,
			"onUpdate:modelValue": t[0] ||= (e) => u.value = e
		}, C(l), {
			"max-width": i.maxWidth,
			width: i.width,
			persistent: i.persistent,
			scrollable: i.scrollable,
			fullscreen: i.fullscreen,
			transition: i.transition,
			class: "x-dialog"
		}), o({
			default: E(() => [c(D, { class: "x-dialog__surface" }, o({
				default: E(() => [y(e.$slots, "default")]),
				_: 2
			}, [e.$slots.title ? {
				name: "title",
				fn: E(() => [y(e.$slots, "title")]),
				key: "0"
			} : void 0, e.$slots.actions ? {
				name: "actions",
				fn: E(() => [a("div", Nt, [y(e.$slots, "actions")])]),
				key: "1"
			} : void 0]), 1024)]),
			_: 2
		}, [e.$slots.activator ? {
			name: "activator",
			fn: E((t) => [y(e.$slots, "activator", m(d(t || {})))]),
			key: "0"
		} : void 0]), 1040, [
			"modelValue",
			"max-width",
			"width",
			"persistent",
			"scrollable",
			"fullscreen",
			"transition"
		]));
	}
}), I = /* @__PURE__ */ l({
	name: "XSheet",
	inheritAttrs: !1,
	__name: "x-sheet",
	props: {
		color: { default: void 0 },
		elevation: { default: void 0 },
		rounded: {
			type: [
				Boolean,
				String,
				Number
			],
			default: void 0
		},
		border: {
			type: [
				Boolean,
				String,
				Number
			],
			default: void 0
		},
		transparent: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let r = e, i = w(), a = t(() => r.transparent ? "transparent" : r.color);
		return (e, t) => (_(), n(ae, f(C(i), {
			color: a.value,
			elevation: r.elevation,
			rounded: r.rounded,
			border: r.border,
			class: ["x-sheet", { "x-sheet--transparent": r.transparent }]
		}), {
			default: E(() => [y(e.$slots, "default")]),
			_: 3
		}, 16, [
			"color",
			"elevation",
			"rounded",
			"border",
			"class"
		]));
	}
}), L = /* @__PURE__ */ l({
	name: "XTextField",
	inheritAttrs: !1,
	__name: "x-text-field",
	props: {
		modelValue: { default: "" },
		label: { default: void 0 },
		placeholder: { default: void 0 },
		variant: { default: void 0 },
		density: { default: "comfortable" },
		hideDetails: {
			type: [Boolean, String],
			default: !1
		},
		clearable: {
			type: Boolean,
			default: !1
		},
		type: { default: "text" },
		disabled: {
			type: Boolean,
			default: !1
		},
		readonly: {
			type: Boolean,
			default: !1
		},
		prefix: { default: void 0 },
		suffix: { default: void 0 }
	},
	emits: ["update:modelValue", "click:clear"],
	setup(e, { emit: r }) {
		let i = e, a = r, s = w(), c = t({
			get: () => i.modelValue,
			set: (e) => a("update:modelValue", e)
		}), l = () => {
			a("click:clear");
		};
		return (e, t) => (_(), n(oe, f({
			modelValue: c.value,
			"onUpdate:modelValue": t[0] ||= (e) => c.value = e
		}, C(s), {
			label: i.label,
			placeholder: i.placeholder,
			variant: i.variant,
			density: i.density,
			"hide-details": i.hideDetails,
			clearable: i.clearable,
			type: i.type,
			disabled: i.disabled,
			readonly: i.readonly,
			prefix: i.prefix,
			suffix: i.suffix,
			class: "x-text-field",
			"onClick:clear": l
		}), o({ _: 2 }, [
			e.$slots["prepend-inner"] ? {
				name: "prepend-inner",
				fn: E((t) => [y(e.$slots, "prepend-inner", m(d(t || {})))]),
				key: "0"
			} : void 0,
			e.$slots["append-inner"] ? {
				name: "append-inner",
				fn: E((t) => [y(e.$slots, "append-inner", m(d(t || {})))]),
				key: "1"
			} : void 0,
			e.$slots.prepend ? {
				name: "prepend",
				fn: E((t) => [y(e.$slots, "prepend", m(d(t || {})))]),
				key: "2"
			} : void 0,
			e.$slots.append ? {
				name: "append",
				fn: E((t) => [y(e.$slots, "append", m(d(t || {})))]),
				key: "3"
			} : void 0
		]), 1040, [
			"modelValue",
			"label",
			"placeholder",
			"variant",
			"density",
			"hide-details",
			"clearable",
			"type",
			"disabled",
			"readonly",
			"prefix",
			"suffix"
		]));
	}
}), Pt = ["src", "alt"], Ft = { key: 1 }, R = /* @__PURE__ */ l({
	name: "XAvatar",
	inheritAttrs: !1,
	__name: "x-avatar",
	props: {
		src: { default: void 0 },
		alt: { default: void 0 },
		text: { default: void 0 },
		size: { default: "default" },
		rounded: {
			type: [Boolean, String],
			default: void 0
		},
		bordered: {
			type: Boolean,
			default: !1
		},
		status: { default: void 0 }
	},
	setup(e) {
		let a = e, o = w(), s = t(() => _e(a.text || a.alt)), c = t(() => !!a.src), l = t(() => !!a.status);
		return (e, t) => (_(), n(Fe, f(C(o), {
			size: a.size,
			rounded: a.rounded,
			class: C(he)(a)
		}), {
			default: E(() => [c.value ? (_(), i("img", {
				key: 0,
				src: a.src,
				alt: a.alt || "Avatar"
			}, null, 8, Pt)) : s.value ? (_(), i("span", Ft, S(s.value), 1)) : y(e.$slots, "default", {}, void 0, void 0, 2), l.value ? (_(), i("span", {
				key: 3,
				class: p(["x-avatar__status-dot", `x-avatar__status-dot--${a.status}`])
			}, null, 2)) : r("", !0)]),
			_: 3
		}, 16, [
			"size",
			"rounded",
			"class"
		]));
	}
}), z = /* @__PURE__ */ l({
	name: "XBadge",
	inheritAttrs: !1,
	__name: "x-badge",
	props: {
		content: { default: void 0 },
		color: { default: "primary" },
		dot: {
			type: Boolean,
			default: !1
		},
		inline: {
			type: Boolean,
			default: !1
		},
		max: { default: 99 },
		floating: {
			type: Boolean,
			default: !0
		}
	},
	setup(e) {
		let r = e, i = w(), a = t(() => ge(r.content, r.max));
		return t(() => !!i.default), (e, t) => (_(), n(Ie, f(C(i), {
			content: a.value,
			color: r.color,
			dot: r.dot,
			inline: r.inline,
			max: r.max,
			floating: r.floating,
			class: "x-badge"
		}), {
			default: E(() => [y(e.$slots, "default")]),
			_: 3
		}, 16, [
			"content",
			"color",
			"dot",
			"inline",
			"max",
			"floating"
		]));
	}
}), B = /* @__PURE__ */ l({
	name: "XCheckbox",
	inheritAttrs: !1,
	__name: "x-checkbox",
	props: {
		modelValue: {
			type: Boolean,
			default: !1
		},
		label: { default: void 0 },
		disabled: {
			type: Boolean,
			default: !1
		},
		indeterminate: {
			type: Boolean,
			default: !1
		},
		color: { default: "primary" },
		hideDetails: {
			type: [Boolean, String],
			default: "auto"
		}
	},
	emits: ["update:modelValue", "change"],
	setup(e, { emit: r }) {
		let i = e, a = r, s = w(), c = t({
			get: () => i.modelValue,
			set: (e) => {
				a("update:modelValue", e), a("change", e);
			}
		});
		return (e, t) => (_(), n(Le, f({
			modelValue: c.value,
			"onUpdate:modelValue": t[0] ||= (e) => c.value = e
		}, C(s), {
			label: i.label,
			disabled: i.disabled,
			indeterminate: i.indeterminate,
			color: i.color,
			"hide-details": i.hideDetails,
			class: "x-checkbox"
		}), o({ _: 2 }, [e.$slots.label ? {
			name: "label",
			fn: E((t) => [y(e.$slots, "label", m(d(t || {})))]),
			key: "0"
		} : void 0, e.$slots.default ? {
			name: "default",
			fn: E((t) => [y(e.$slots, "default", m(d(t || {})))]),
			key: "1"
		} : void 0]), 1040, [
			"modelValue",
			"label",
			"disabled",
			"indeterminate",
			"color",
			"hide-details"
		]));
	}
}), V = /* @__PURE__ */ l({
	name: "XSwitch",
	inheritAttrs: !1,
	__name: "x-switch",
	props: {
		modelValue: {
			type: Boolean,
			default: !1
		},
		label: { default: void 0 },
		disabled: {
			type: Boolean,
			default: !1
		},
		color: { default: "primary" },
		hideDetails: {
			type: [Boolean, String],
			default: "auto"
		}
	},
	emits: ["update:modelValue", "change"],
	setup(e, { emit: r }) {
		let i = e, a = r, s = w(), c = t({
			get: () => i.modelValue,
			set: (e) => {
				a("update:modelValue", e), a("change", e);
			}
		});
		return (e, t) => (_(), n(Re, f({
			modelValue: c.value,
			"onUpdate:modelValue": t[0] ||= (e) => c.value = e
		}, C(s), {
			label: i.label,
			disabled: i.disabled,
			color: i.color,
			"hide-details": i.hideDetails,
			class: "x-switch"
		}), o({ _: 2 }, [e.$slots.label ? {
			name: "label",
			fn: E((t) => [y(e.$slots, "label", m(d(t || {})))]),
			key: "0"
		} : void 0, e.$slots.thumb ? {
			name: "thumb",
			fn: E((t) => [y(e.$slots, "thumb", m(d(t || {})))]),
			key: "1"
		} : void 0]), 1040, [
			"modelValue",
			"label",
			"disabled",
			"color",
			"hide-details"
		]));
	}
}), H = /* @__PURE__ */ l({
	name: "XDivider",
	inheritAttrs: !1,
	__name: "x-divider",
	props: {
		vertical: {
			type: Boolean,
			default: !1
		},
		inset: {
			type: Boolean,
			default: !1
		},
		color: { default: void 0 },
		thickness: { default: void 0 }
	},
	setup(e) {
		let r = e, i = w(), a = t(() => ce(r));
		return (e, t) => (_(), n(ze, f(C(i), {
			vertical: r.vertical,
			inset: r.inset,
			color: r.color,
			thickness: r.thickness,
			class: a.value
		}), null, 16, [
			"vertical",
			"inset",
			"color",
			"thickness",
			"class"
		]));
	}
}), U = /* @__PURE__ */ l({
	name: "XSkeleton",
	__name: "x-skeleton",
	props: {
		shape: { default: "rounded" },
		animation: { default: "shimmer" },
		width: { default: "100%" },
		height: { default: "1rem" },
		delay: { default: "0s" }
	},
	setup(e) {
		let n = e, r = t(() => me(n)), a = t(() => O(n.width)), o = t(() => O(n.height));
		return (e, t) => (_(), i("div", {
			class: p(r.value),
			style: h({
				"--x-skeleton-width": a.value,
				"--x-skeleton-height": o.value,
				"--x-skeleton-delay": n.delay
			})
		}, null, 6));
	}
}), W = /* @__PURE__ */ l({
	name: "XAlert",
	inheritAttrs: !1,
	__name: "x-alert",
	props: {
		type: { default: "info" },
		title: { default: void 0 },
		text: { default: void 0 },
		closable: {
			type: Boolean,
			default: !1
		},
		variant: { default: void 0 }
	},
	emits: ["click:close"],
	setup(e, { emit: r }) {
		let i = e, a = r, s = w(), c = t(() => i.variant === "glass" ? "flat" : i.variant), l = () => {
			a("click:close");
		};
		return (e, t) => (_(), n(Be, f(C(s), {
			type: i.type,
			title: i.title,
			text: i.text,
			closable: i.closable,
			variant: c.value,
			class: "x-alert",
			"onClick:close": l
		}), o({
			default: E(() => [y(e.$slots, "default")]),
			_: 2
		}, [
			e.$slots.prepend ? {
				name: "prepend",
				fn: E(() => [y(e.$slots, "prepend")]),
				key: "0"
			} : void 0,
			e.$slots.title ? {
				name: "title",
				fn: E(() => [y(e.$slots, "title")]),
				key: "1"
			} : void 0,
			e.$slots.append ? {
				name: "append",
				fn: E(() => [y(e.$slots, "append")]),
				key: "2"
			} : void 0,
			e.$slots.close ? {
				name: "close",
				fn: E((t) => [y(e.$slots, "close", m(d(t || {})))]),
				key: "3"
			} : void 0
		]), 1040, [
			"type",
			"title",
			"text",
			"closable",
			"variant"
		]));
	}
}), G = /* @__PURE__ */ l({
	name: "XProgressLinear",
	inheritAttrs: !1,
	__name: "x-progress-linear",
	props: {
		modelValue: { default: 0 },
		indeterminate: {
			type: Boolean,
			default: !1
		},
		color: { default: "primary" },
		height: { default: 4 },
		rounded: {
			type: Boolean,
			default: !0
		},
		striped: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let r = e, i = w(), a = t(() => pe(r.modelValue));
		return (e, t) => (_(), n(Ve, f(C(i), {
			"model-value": a.value,
			indeterminate: r.indeterminate,
			color: r.color,
			height: r.height,
			rounded: r.rounded,
			striped: r.striped,
			class: "x-progress-linear"
		}), null, 16, [
			"model-value",
			"indeterminate",
			"color",
			"height",
			"rounded",
			"striped"
		]));
	}
}), K = /* @__PURE__ */ l({
	name: "XTooltip",
	inheritAttrs: !1,
	__name: "x-tooltip",
	props: {
		text: { default: void 0 },
		location: { default: "top" },
		disabled: {
			type: Boolean,
			default: !1
		},
		openDelay: { default: 150 },
		closeDelay: { default: 100 }
	},
	setup(e) {
		let t = e, r = w();
		return (e, i) => (_(), n(He, f(C(r), {
			text: t.text,
			location: t.location,
			disabled: t.disabled,
			"open-delay": t.openDelay,
			"close-delay": t.closeDelay
		}), o({
			activator: E(({ props: t }) => [y(e.$slots, "activator", { props: t }, () => [a("span", m(d(t)), [y(e.$slots, "default")], 16)])]),
			_: 2
		}, [e.$slots.default ? {
			name: "default",
			fn: E(() => [y(e.$slots, "default")]),
			key: "0"
		} : void 0]), 1040, [
			"text",
			"location",
			"disabled",
			"open-delay",
			"close-delay"
		]));
	}
}), q = /* @__PURE__ */ l({
	name: "XMenu",
	inheritAttrs: !1,
	__name: "x-menu",
	props: {
		modelValue: {
			type: Boolean,
			default: void 0
		},
		closeOnContentClick: {
			type: Boolean,
			default: !0
		},
		location: { default: void 0 },
		origin: { default: void 0 },
		transition: { default: void 0 },
		disabled: {
			type: Boolean,
			default: !1
		},
		offset: { default: void 0 }
	},
	emits: ["update:modelValue", "update:model-value"],
	setup(e, { emit: r }) {
		let i = e, a = r, s = w(), c = t({
			get: () => i.modelValue,
			set: (e) => a("update:modelValue", !!e)
		});
		return (e, t) => (_(), n(Ue, f(C(s), {
			"model-value": i.modelValue === void 0 ? void 0 : c.value,
			"close-on-content-click": i.closeOnContentClick,
			location: i.location,
			origin: i.origin,
			transition: i.transition,
			disabled: i.disabled,
			offset: i.offset,
			class: "x-menu",
			"onUpdate:modelValue": t[0] ||= (e) => i.modelValue === void 0 ? void 0 : a("update:modelValue", e)
		}), o({
			default: E((t) => [y(e.$slots, "default", m(d(t || {})))]),
			_: 2
		}, [e.$slots.activator ? {
			name: "activator",
			fn: E((t) => [y(e.$slots, "activator", m(d(t || {})))]),
			key: "0"
		} : void 0]), 1040, [
			"model-value",
			"close-on-content-click",
			"location",
			"origin",
			"transition",
			"disabled",
			"offset"
		]));
	}
}), J = /* @__PURE__ */ l({
	name: "XList",
	inheritAttrs: !1,
	__name: "x-list",
	props: {
		density: { default: "default" },
		lines: {
			type: [String, Boolean],
			default: "one"
		},
		nav: {
			type: Boolean,
			default: !1
		},
		color: { default: void 0 },
		variant: { default: void 0 },
		disabled: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let r = e, i = w(), a = t(() => r.variant === "glass"), o = t(() => le(r.variant));
		return (e, t) => (_(), n(We, f(C(i), {
			density: r.density,
			lines: r.lines,
			nav: r.nav,
			color: r.color,
			variant: o.value,
			disabled: r.disabled,
			class: ["x-list", { "x-list--glass": a.value }]
		}), {
			default: E(() => [y(e.$slots, "default")]),
			_: 3
		}, 16, [
			"density",
			"lines",
			"nav",
			"color",
			"variant",
			"disabled",
			"class"
		]));
	}
}), Y = /* @__PURE__ */ l({
	name: "XListItem",
	inheritAttrs: !1,
	__name: "x-list-item",
	props: {
		title: { default: void 0 },
		subtitle: { default: void 0 },
		value: { default: void 0 },
		active: {
			type: Boolean,
			default: void 0
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		color: { default: void 0 },
		density: { default: void 0 },
		lines: {
			type: [String, Boolean],
			default: void 0
		},
		variant: { default: void 0 },
		rounded: {
			type: [
				Boolean,
				String,
				Number
			],
			default: void 0
		},
		ripple: {
			type: Boolean,
			default: !0
		}
	},
	setup(e) {
		let r = e, i = w(), a = t(() => r.variant === "glass"), s = t(() => fe(r.variant));
		return (e, t) => (_(), n(Ge, f(C(i), {
			title: r.title,
			subtitle: r.subtitle,
			value: r.value,
			active: r.active,
			disabled: r.disabled,
			color: r.color,
			density: r.density,
			lines: r.lines,
			variant: s.value,
			rounded: r.rounded,
			ripple: r.ripple,
			class: ["x-list-item", { "x-list-item--glass": a.value }]
		}), o({
			default: E((t) => [y(e.$slots, "default", m(d(t || {})))]),
			_: 2
		}, [
			e.$slots.prepend ? {
				name: "prepend",
				fn: E((t) => [y(e.$slots, "prepend", m(d(t || {})))]),
				key: "0"
			} : void 0,
			e.$slots.title ? {
				name: "title",
				fn: E((t) => [y(e.$slots, "title", m(d(t || {})))]),
				key: "1"
			} : void 0,
			e.$slots.subtitle ? {
				name: "subtitle",
				fn: E((t) => [y(e.$slots, "subtitle", m(d(t || {})))]),
				key: "2"
			} : void 0,
			e.$slots.append ? {
				name: "append",
				fn: E((t) => [y(e.$slots, "append", m(d(t || {})))]),
				key: "3"
			} : void 0
		]), 1040, [
			"title",
			"subtitle",
			"value",
			"active",
			"disabled",
			"color",
			"density",
			"lines",
			"variant",
			"rounded",
			"ripple",
			"class"
		]));
	}
}), It = /* @__PURE__ */ l({
	name: "XText",
	__name: "x-text",
	props: {
		tag: { default: void 0 },
		variant: { default: "body" },
		tone: { default: void 0 },
		weight: { default: void 0 },
		align: { default: void 0 },
		truncate: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let r = e, i = t(() => ue(r)), a = t(() => Ee(r));
		return (e, t) => (_(), n(b(i.value), { class: p(a.value) }, {
			default: E(() => [y(e.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), Lt = /* @__PURE__ */ l({
	name: "XStack",
	__name: "x-stack",
	props: {
		direction: { default: "column" },
		gap: { default: "md" },
		align: { default: void 0 },
		justify: { default: void 0 },
		wrap: {
			type: Boolean,
			default: !1
		},
		tag: { default: "div" }
	},
	setup(e) {
		let r = e, i = t(() => se(r));
		return (e, t) => (_(), n(b(r.tag), { class: p(i.value) }, {
			default: E(() => [y(e.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), Rt = /* @__PURE__ */ l({
	name: "XGrid",
	__name: "x-grid",
	props: {
		columns: { default: 1 },
		minItemWidth: { default: void 0 },
		gap: { default: "md" },
		align: { default: void 0 },
		tag: { default: "div" }
	},
	setup(e) {
		let r = e, i = t(() => de(r)), a = t(() => De(r));
		return (e, t) => (_(), n(b(r.tag), {
			class: p(i.value),
			style: h(a.value)
		}, {
			default: E(() => [y(e.$slots, "default")]),
			_: 3
		}, 8, ["class", "style"]));
	}
}), zt = /* @__PURE__ */ l({
	name: "XTextarea",
	inheritAttrs: !1,
	__name: "x-textarea",
	props: {
		modelValue: { default: "" },
		label: { default: void 0 },
		placeholder: { default: void 0 },
		rows: { default: 3 },
		autoGrow: {
			type: Boolean,
			default: !1
		},
		variant: { default: void 0 },
		density: { default: "comfortable" },
		hideDetails: {
			type: [Boolean, String],
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		readonly: {
			type: Boolean,
			default: !1
		},
		maxlength: { default: void 0 }
	},
	emits: ["update:modelValue"],
	setup(e, { emit: r }) {
		let i = e, a = r, o = w(), s = t({
			get: () => i.modelValue,
			set: (e) => a("update:modelValue", e)
		});
		return (e, t) => (_(), n(Ke, f({
			modelValue: s.value,
			"onUpdate:modelValue": t[0] ||= (e) => s.value = e
		}, C(o), {
			label: i.label,
			placeholder: i.placeholder,
			rows: i.rows,
			"auto-grow": i.autoGrow,
			variant: i.variant,
			density: i.density,
			"hide-details": i.hideDetails,
			disabled: i.disabled,
			readonly: i.readonly,
			maxlength: i.maxlength,
			counter: i.maxlength,
			class: "x-textarea"
		}), null, 16, [
			"modelValue",
			"label",
			"placeholder",
			"rows",
			"auto-grow",
			"variant",
			"density",
			"hide-details",
			"disabled",
			"readonly",
			"maxlength",
			"counter"
		]));
	}
}), Bt = /* @__PURE__ */ l({
	name: "XNavDrawer",
	inheritAttrs: !1,
	__name: "x-nav-drawer",
	props: {
		modelValue: {
			type: Boolean,
			default: !0
		},
		location: { default: "start" },
		rail: {
			type: Boolean,
			default: !1
		},
		temporary: {
			type: Boolean,
			default: !1
		},
		permanent: {
			type: Boolean,
			default: !1
		},
		width: { default: 256 },
		floating: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: r }) {
		let i = e, a = r, s = w(), c = t({
			get: () => i.modelValue,
			set: (e) => a("update:modelValue", e)
		});
		return (e, t) => (_(), n(qe, f({
			modelValue: c.value,
			"onUpdate:modelValue": t[0] ||= (e) => c.value = e
		}, C(s), {
			location: i.location,
			rail: i.rail,
			temporary: i.temporary,
			permanent: i.permanent,
			width: i.width,
			floating: i.floating,
			class: "x-nav-drawer"
		}), o({
			default: E(() => [y(e.$slots, "default")]),
			_: 2
		}, [e.$slots.prepend ? {
			name: "prepend",
			fn: E(() => [y(e.$slots, "prepend")]),
			key: "0"
		} : void 0, e.$slots.append ? {
			name: "append",
			fn: E(() => [y(e.$slots, "append")]),
			key: "1"
		} : void 0]), 1040, [
			"modelValue",
			"location",
			"rail",
			"temporary",
			"permanent",
			"width",
			"floating"
		]));
	}
}), Vt = { class: "m-confirm-dialog__body" }, Ht = { class: "m-confirm-dialog__title" }, Ut = { class: "m-confirm-dialog__message" }, Wt = /* @__PURE__ */ l({
	name: "MConfirmDialog",
	__name: "m-confirm-dialog",
	props: {
		modelValue: {
			type: Boolean,
			default: !1
		},
		title: { default: "Confirm Action" },
		message: { default: "Are you sure you want to proceed?" },
		confirmText: { default: "Confirm" },
		cancelText: { default: "Cancel" },
		confirmColor: { default: "primary" },
		loading: {
			type: Boolean,
			default: !1
		}
	},
	emits: [
		"update:modelValue",
		"confirm",
		"cancel"
	],
	setup(e, { emit: r }) {
		let i = e, o = r, l = t({
			get: () => i.modelValue,
			set: (e) => o("update:modelValue", e)
		}), u = t(() => be(i)), d = () => {
			o("cancel"), l.value = !1;
		}, f = () => {
			o("confirm");
		};
		return (e, t) => (_(), n(F, {
			modelValue: l.value,
			"onUpdate:modelValue": t[0] ||= (e) => l.value = e,
			"max-width": 480
		}, {
			actions: E(() => [c(M, {
				variant: "text",
				disabled: i.loading,
				onClick: d
			}, {
				default: E(() => [s(S(u.value.cancelText), 1)]),
				_: 1
			}, 8, ["disabled"]), c(M, {
				variant: "elevated",
				color: u.value.confirmColor,
				loading: i.loading,
				onClick: f
			}, {
				default: E(() => [s(S(u.value.confirmText), 1)]),
				_: 1
			}, 8, ["color", "loading"])]),
			default: E(() => [a("div", Vt, [a("h3", Ht, S(i.title), 1), a("p", Ut, S(i.message), 1)])]),
			_: 1
		}, 8, ["modelValue"]));
	}
}), Gt = { class: "m-kpi-tile" }, Kt = { class: "m-kpi-tile__header" }, qt = { class: "m-kpi-tile__label" }, Jt = {
	key: 0,
	class: "m-kpi-tile__icon"
}, Yt = { class: "m-kpi-tile__value" }, Xt = {
	key: 0,
	class: "m-kpi-tile__footer"
}, Zt = {
	key: 1,
	class: "m-kpi-tile__subtext"
}, X = /* @__PURE__ */ l({
	name: "MKpiTile",
	__name: "m-kpi-tile",
	props: {
		label: {},
		value: {},
		subtext: { default: void 0 },
		trend: { default: void 0 },
		trendValue: { default: void 0 },
		icon: { default: void 0 }
	},
	setup(e) {
		let o = e, s = t(() => Ne(o.trend)), c = t(() => Pe(o.trend)), l = t(() => !!(o.trend && o.trendValue));
		return (e, t) => (_(), n(N, {
			variant: "glass",
			hover: ""
		}, {
			default: E(() => [a("div", Gt, [
				a("div", Kt, [a("span", qt, S(o.label), 1), y(e.$slots, "icon", {}, () => [o.icon ? (_(), i("span", Jt, S(o.icon), 1)) : r("", !0)])]),
				a("div", Yt, S(o.value), 1),
				o.subtext || l.value ? (_(), i("div", Xt, [l.value ? (_(), i("span", {
					key: 0,
					class: p(["m-kpi-tile__trend", s.value])
				}, S(c.value) + S(o.trendValue), 3)) : r("", !0), o.subtext ? (_(), i("span", Zt, S(o.subtext), 1)) : r("", !0)])) : r("", !0)
			])]),
			_: 3
		}));
	}
}), Qt = /* @__PURE__ */ l({
	name: "MSearchInput",
	__name: "m-search-input",
	props: {
		modelValue: { default: "" },
		placeholder: { default: "Search..." },
		debounceMs: { default: 250 },
		loading: {
			type: Boolean,
			default: !1
		},
		clearable: {
			type: Boolean,
			default: !0
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		size: { default: "default" }
	},
	emits: [
		"update:modelValue",
		"search",
		"clear"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, s = ee(n.modelValue), l = $e((e) => {
			r("search", e);
		}, n.debounceMs);
		g(l.cancel), T(() => n.modelValue, (e) => {
			s.value = e;
		});
		let u = (e) => {
			let t = String(e);
			s.value = t, r("update:modelValue", t), l(t);
		}, f = () => {
			s.value = "", r("update:modelValue", ""), r("clear"), r("search", "");
		};
		return (e, t) => (_(), i("div", { class: p(C(ve)(n)) }, [c(L, {
			"model-value": s.value,
			placeholder: n.placeholder,
			disabled: n.disabled,
			clearable: n.clearable,
			density: "compact",
			"hide-details": "",
			"onUpdate:modelValue": u,
			"onClick:clear": f
		}, o({
			"prepend-inner": E(() => [y(e.$slots, "prepend-inner", {}, () => [t[0] ||= a("span", { class: "m-search-input__icon" }, "🔍", -1)])]),
			_: 2
		}, [e.$slots["append-inner"] ? {
			name: "append-inner",
			fn: E((t) => [y(e.$slots, "append-inner", m(d(t || {})))]),
			key: "0"
		} : void 0]), 1032, [
			"model-value",
			"placeholder",
			"disabled",
			"clearable"
		])], 2));
	}
}), $t = {
	key: 0,
	class: "m-pagination__info"
}, en = { key: 1 }, tn = { class: "m-pagination__controls" }, nn = /* @__PURE__ */ l({
	name: "MPagination",
	__name: "m-pagination",
	props: {
		currentPage: {},
		totalPages: {},
		pageSize: { default: 20 },
		totalItems: { default: 0 },
		maxVisiblePages: { default: 5 },
		showRange: {
			type: Boolean,
			default: !0
		}
	},
	emits: ["update:currentPage", "pageChange"],
	setup(r, { emit: o }) {
		let l = r, u = o, d = t(() => we(l.currentPage, l.totalPages, l.maxVisiblePages)), f = t(() => ke(l.currentPage, l.pageSize, l.totalItems)), m = t(() => l.currentPage > 1), h = t(() => l.currentPage < l.totalPages), g = (e) => {
			Ce(e, l.currentPage, l.totalPages) && (u("update:currentPage", e), u("pageChange", e));
		};
		return (t, r) => (_(), n(I, {
			transparent: "",
			class: "m-pagination"
		}, {
			default: E(() => [l.showRange && l.totalItems ? (_(), i("div", $t, " Showing " + S(f.value.start) + " to " + S(f.value.end) + " of " + S(f.value.total) + " items ", 1)) : (_(), i("div", en)), a("div", tn, [
				c(M, {
					variant: "glass",
					size: "small",
					disabled: !m.value,
					onClick: r[0] ||= (e) => g(l.currentPage - 1)
				}, {
					default: E(() => [...r[2] ||= [s(" Prev ", -1)]]),
					_: 1
				}, 8, ["disabled"]),
				(_(!0), i(e, null, v(d.value, (e) => (_(), n(M, {
					key: e,
					variant: e === l.currentPage ? "elevated" : "glass",
					size: "small",
					class: p(["m-pagination__btn", { "m-pagination__btn--active": e === l.currentPage }]),
					onClick: (t) => g(e)
				}, {
					default: E(() => [s(S(e), 1)]),
					_: 2
				}, 1032, [
					"variant",
					"class",
					"onClick"
				]))), 128)),
				c(M, {
					variant: "glass",
					size: "small",
					disabled: !h.value,
					onClick: r[1] ||= (e) => g(l.currentPage + 1)
				}, {
					default: E(() => [...r[3] ||= [s(" Next ", -1)]]),
					_: 1
				}, 8, ["disabled"])
			])]),
			_: 1
		}));
	}
}), rn = { class: "m-empty-state__icon-wrap" }, an = { class: "m-empty-state__title" }, on = {
	key: 0,
	class: "m-empty-state__description"
}, sn = {
	key: 1,
	class: "m-empty-state__actions"
}, cn = /* @__PURE__ */ l({
	name: "MEmptyState",
	__name: "m-empty-state",
	props: {
		title: {},
		description: { default: void 0 },
		icon: { default: "✨" },
		actionText: { default: void 0 }
	},
	emits: ["click:action"],
	setup(e, { emit: o }) {
		let l = e, u = o, d = t(() => !!l.actionText), f = () => {
			u("click:action");
		};
		return (e, t) => (_(), n(N, {
			variant: "glass",
			class: "m-empty-state"
		}, {
			default: E(() => [
				a("div", rn, [y(e.$slots, "icon", {}, () => [a("span", null, S(l.icon), 1)])]),
				a("h3", an, S(l.title), 1),
				l.description ? (_(), i("p", on, S(l.description), 1)) : r("", !0),
				d.value || e.$slots.action ? (_(), i("div", sn, [y(e.$slots, "action", {}, () => [c(M, {
					variant: "elevated",
					color: "primary",
					onClick: f
				}, {
					default: E(() => [s(S(l.actionText), 1)]),
					_: 1
				})])])) : r("", !0)
			]),
			_: 3
		}));
	}
}), ln = { class: "m-toast__message" }, un = { class: "m-toast__actions" }, Z = /* @__PURE__ */ l({
	name: "MToast",
	__name: "m-toast",
	props: {
		modelValue: {
			type: Boolean,
			default: !1
		},
		message: {},
		type: { default: "info" },
		duration: { default: 4e3 },
		actionText: { default: void 0 }
	},
	emits: [
		"update:modelValue",
		"click:action",
		"close"
	],
	setup(e, { emit: t }) {
		let o = e, l = t, u = () => {};
		T(() => [o.modelValue, o.duration], () => {
			u(), u = o.modelValue && o.duration > 0 ? A(o.duration, f) : () => {};
		}, { immediate: !0 }), g(() => u());
		let d = () => {
			l("click:action");
		};
		function f() {
			l("update:modelValue", !1), l("close");
		}
		return (e, t) => (_(), i("div", { class: p(C(Se)(o, o.modelValue)) }, [a("span", ln, S(o.message), 1), a("div", un, [o.actionText ? (_(), n(M, {
			key: 0,
			variant: "text",
			size: "small",
			color: "primary",
			onClick: d
		}, {
			default: E(() => [s(S(o.actionText), 1)]),
			_: 1
		})) : r("", !0), c(M, {
			variant: "plain",
			size: "x-small",
			icon: "",
			onClick: f
		}, {
			default: E(() => [...t[0] ||= [s(" × ", -1)]]),
			_: 1
		})])], 2));
	}
}), dn = /* @__PURE__ */ l({
	name: "MStatStrip",
	__name: "m-stat-strip",
	props: {
		stats: {},
		columns: { default: 4 }
	},
	setup(r) {
		let a = r, o = t(() => xe(a.columns));
		return (t, r) => (_(), i("div", {
			class: "m-stat-strip",
			style: h(o.value)
		}, [(_(!0), i(e, null, v(a.stats, (e, t) => (_(), n(X, {
			key: `${e.label}-${t}`,
			label: e.label,
			value: e.value,
			subtext: e.subtext,
			trend: e.trend,
			"trend-value": e.trendValue,
			icon: e.icon
		}, null, 8, [
			"label",
			"value",
			"subtext",
			"trend",
			"trend-value",
			"icon"
		]))), 128))], 4));
	}
}), fn = [
	"aria-selected",
	"disabled",
	"onClick"
], pn = {
	key: 0,
	class: "m-tabs-nav__icon"
}, mn = {
	key: 1,
	class: "m-tabs-nav__badge"
}, Q = /* @__PURE__ */ l({
	name: "MTabsNav",
	__name: "m-tabs-nav",
	props: {
		tabs: {},
		modelValue: { default: void 0 },
		grow: {
			type: Boolean,
			default: !1
		},
		align: { default: "start" }
	},
	emits: ["update:modelValue", "tabChange"],
	setup(n, { emit: o }) {
		let s = n, c = o, l = t({
			get: () => s.modelValue || (s.tabs[0] ? s.tabs[0].id : ""),
			set: (e) => {
				c("update:modelValue", e), c("tabChange", e);
			}
		}), u = (e) => {
			e.disabled || (l.value = e.id);
		};
		return (t, n) => (_(), i("nav", {
			class: p(C(Me)(s)),
			role: "tablist"
		}, [(_(!0), i(e, null, v(s.tabs, (e) => (_(), i("button", {
			key: e.id,
			type: "button",
			role: "tab",
			"aria-selected": l.value === e.id,
			disabled: e.disabled,
			class: p(["m-tabs-nav__item", { "m-tabs-nav__item--active": l.value === e.id }]),
			onClick: (t) => u(e)
		}, [
			e.icon ? (_(), i("span", pn, S(e.icon), 1)) : r("", !0),
			a("span", null, S(e.label), 1),
			e.badge ? (_(), i("span", mn, S(e.badge), 1)) : r("", !0)
		], 10, fn))), 128))], 2));
	}
}), hn = { class: "m-action-bar__start" }, gn = {
	key: 0,
	class: "m-action-bar__title"
}, _n = {
	key: 0,
	class: "m-action-bar__center"
}, vn = {
	key: 1,
	class: "m-action-bar__end"
}, yn = /* @__PURE__ */ l({
	name: "MActionBar",
	__name: "m-action-bar",
	props: {
		title: { default: void 0 },
		position: { default: "static" },
		bordered: {
			type: Boolean,
			default: !0
		}
	},
	setup(e) {
		let t = e;
		return (e, o) => (_(), n(I, { class: p(C(Oe)(t)) }, {
			default: E(() => [
				a("div", hn, [y(e.$slots, "start", {}, () => [t.title ? (_(), i("h2", gn, S(t.title), 1)) : r("", !0)])]),
				e.$slots.default ? (_(), i("div", _n, [y(e.$slots, "default")])) : r("", !0),
				e.$slots.end ? (_(), i("div", vn, [y(e.$slots, "end")])) : r("", !0)
			]),
			_: 3
		}, 8, ["class"]));
	}
}), bn = { class: "m-data-table__table" }, xn = ["onClick"], Sn = {
	key: 0,
	class: "m-data-table__sort-icon"
}, Cn = { key: 0 }, wn = ["colspan"], Tn = ["onClick"], En = /* @__PURE__ */ l({
	__name: "m-data-table",
	props: {
		headers: {},
		items: {},
		loading: {
			type: Boolean,
			default: !1
		},
		emptyText: { default: "No records found" },
		itemKey: { default: "id" },
		sortBy: { default: null },
		sortDesc: {
			type: Boolean,
			default: !1
		},
		hoverable: {
			type: Boolean,
			default: !0
		},
		dense: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["click:row", "update:sort"],
	setup(o, { emit: c }) {
		let l = o, u = c, d = t(() => Te(l)), f = t(() => l.items.length > 0), m = t(() => !l.loading && !f.value), h = (e) => {
			je(e, !0) && u("update:sort", ye({
				sortBy: l.sortBy,
				sortDesc: l.sortDesc
			}, e.key));
		}, g = (e) => {
			u("click:row", e);
		};
		return (t, c) => (_(), i("div", { class: p(d.value) }, [o.loading ? (_(), n(G, {
			key: 0,
			indeterminate: "",
			color: "primary"
		})) : r("", !0), a("table", bn, [a("thead", null, [a("tr", null, [(_(!0), i(e, null, v(o.headers, (e) => (_(), i("th", {
			key: e.key,
			class: p([
				"m-data-table__th",
				e.sortable && "m-data-table__th--sortable",
				e.align && `m-data-table__th--align-${e.align}`
			]),
			onClick: (t) => h(e)
		}, [y(t.$slots, `header.${e.key}`, { header: e }, () => [s(S(e.title) + " ", 1), o.sortBy === e.key ? (_(), i("span", Sn, S(o.sortDesc ? "▼" : "▲"), 1)) : r("", !0)])], 10, xn))), 128))])]), a("tbody", null, [m.value ? (_(), i("tr", Cn, [a("td", {
			colspan: o.headers.length,
			class: "m-data-table__empty"
		}, [y(t.$slots, "empty", {}, () => [s(S(o.emptyText), 1)])], 8, wn)])) : r("", !0), (_(!0), i(e, null, v(o.items, (n, r) => (_(), i("tr", {
			key: C(Ae)(n, o.itemKey, r),
			class: "m-data-table__tr",
			onClick: (e) => g(n)
		}, [(_(!0), i(e, null, v(o.headers, (e) => (_(), i("td", {
			key: e.key,
			class: p(["m-data-table__td", e.align && `m-data-table__td--align-${e.align}`])
		}, [y(t.$slots, `item.${e.key}`, {
			item: n,
			value: C(k)(n, e)
		}, () => [s(S(C(k)(n, e)), 1)])], 2))), 128))], 8, Tn))), 128))])])], 2));
	}
}), $ = (...e) => {
	let t = et(...e);
	return u() && g(t), t;
}, Dn = (e, t) => ($(e.stop), t.immediate && e.start(), e), On = (e, t, n = {}) => Dn(it(e, t), n), kn = (e, t, n = {}) => Dn(rt(e, t), n), An = (e, t = {}) => {
	let { immediate: n = !0 } = t, r = x(null), i = x(null), a = ee(n), o = j(e, (e) => {
		r.value = e.data, i.value = e.error, a.value = e.isLoading;
	}, { isLoading: n });
	return $(o.cancel), n && o.run(), {
		data: r,
		error: i,
		isLoading: a,
		execute: o.run
	};
}, jn = (e, ...n) => {
	let r = nt(...n), i = t(() => r(te(e))), a = t(() => i.value.length);
	return {
		filtered: i,
		count: a,
		hasMatches: t(() => a.value > 0)
	};
}, Mn = () => ({ install(e) {
	e.component("XBtn", M), e.component("XCard", N), e.component("XChip", P), e.component("XDialog", F), e.component("x-dialog", F), e.component("XModal", F), e.component("x-modal", F), e.component("XSheet", I), e.component("XTextField", L), e.component("XAvatar", R), e.component("XBadge", z), e.component("XCheckbox", B), e.component("XSwitch", V), e.component("XDivider", H), e.component("XSkeleton", U), e.component("XAlert", W), e.component("XProgressLinear", G), e.component("XTooltip", K), e.component("XMenu", q), e.component("x-menu", q), e.component("XList", J), e.component("x-list", J), e.component("XListItem", Y), e.component("x-list-item", Y), e.component("XText", It), e.component("XStack", Lt), e.component("XGrid", Rt), e.component("XTextarea", zt), e.component("XNavDrawer", Bt), e.component("MConfirmDialog", Wt), e.component("MKpiTile", X), e.component("MSearchInput", Qt), e.component("MPagination", nn), e.component("MEmptyState", cn), e.component("MToast", Z), e.component("m-toast", Z), e.component("MStatStrip", dn), e.component("MTabsNav", Q), e.component("MActionBar", yn), e.component("MDataTable", En);
} });
export { yn as MActionBar, Wt as MConfirmDialog, En as MDataTable, cn as MEmptyState, X as MKpiTile, nn as MPagination, Qt as MSearchInput, dn as MStatStrip, Q as MTabsNav, Z as MToast, W as XAlert, R as XAvatar, z as XBadge, M as XBtn, N as XCard, B as XCheckbox, P as XChip, F as XDialog, F as XModal, H as XDivider, Rt as XGrid, J as XList, Y as XListItem, q as XMenu, Bt as XNavDrawer, G as XProgressLinear, I as XSheet, U as XSkeleton, Lt as XStack, V as XSwitch, It as XText, L as XTextField, zt as XTextarea, K as XTooltip, A as after, Je as all, Ye as allPass, Xe as any, Ze as anyPass, Qe as assertRuleTree, j as createAsyncRunner, $e as createDebounce, et as createDisposer, tt as createLatestGate, nt as createPredicateFilter, rt as createRestartableInterval, it as createRestartableTimeout, at as createRuleSet, Mn as createXAtomsPlugin, Mn as default, ot as deepFreeze, st as evaluateRules, ct as every, lt as fallback, ut as glassTokens, dt as isErr, ft as isOk, pt as listen, mt as mapResult, ht as matchesAllPredicates, gt as matchesAnyPattern, _t as none, vt as nonePass, yt as normalizeArray, bt as not, xt as radiiTokens, St as ruleTree, Ct as spaceTokens, wt as starshipColors, jt as starshipDarkTheme, Mt as starshipLightTheme, Tt as toError, Et as toResult, Dt as toResultSync, Ot as toStyleString, kt as toneColors, At as unwrapOr, An as useAsyncData, $ as useDisposer, jn as usePredicateFilter, kn as useSelfCleaningInterval, On as useSelfCleaningTimeout };
