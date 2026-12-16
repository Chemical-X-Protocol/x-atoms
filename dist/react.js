import { useEffect as e, useMemo as t, useRef as n, useState as r } from "react";
import { $ as i, A as a, B as o, C as s, E as c, F as l, G as u, H as d, J as f, K as p, L as m, M as h, N as g, O as _, Q as v, R as y, S as b, T as x, U as ee, W as S, X as te, Y as ne, Z as re, _ as ie, a as ae, b as oe, c as se, ct as ce, d as le, et as ue, f as de, g as fe, h as pe, i as me, it as he, j as ge, k as _e, l as ve, m as ye, n as be, nt as C, o as w, ot as T, q as E, r as D, s as O, t as k, tt as A, u as j, v as M, x as N, y as xe, z as Se } from "./chunks/controllers-05QcJ1dW.js";
import { Fragment as P, jsx as F, jsxs as I } from "react/jsx-runtime";
import { after as L, all as Ce, allPass as we, any as Te, anyPass as Ee, assertRuleTree as De, createAsyncRunner as R, createDebounce as z, createDisposer as B, createLatestGate as Oe, createPredicateFilter as V, createRestartableInterval as ke, createRestartableTimeout as Ae, createRuleSet as je, deepFreeze as Me, evaluateRules as Ne, every as H, fallback as Pe, glassTokens as Fe, isErr as Ie, isOk as Le, listen as U, mapResult as Re, matchesAllPredicates as ze, matchesAnyPattern as W, none as Be, nonePass as Ve, normalizeArray as He, not as Ue, radiiTokens as We, ruleTree as Ge, spaceTokens as Ke, starshipColors as qe, toError as Je, toResult as Ye, toResultSync as Xe, toStyleString as Ze, toneColors as Qe, unwrapOr as $e } from "./core.js";
// src/atoms/x-btn/x-btn.tsx
var G = ({ variant: e = void 0, color: t = void 0, size: n = "default", block: r = !1, loading: i = !1, disabled: a = !1, icon: o = !1, className: s = "", onClick: c = void 0, children: l = null, prepend: u = null, append: d = null }) => {
	let f = a || i, p = ce({
		variant: e,
		color: t,
		size: n,
		block: r,
		loading: i,
		disabled: a,
		icon: o
	}, s).join(" ");
	return /* @__PURE__ */ I("button", {
		type: "button",
		className: p,
		disabled: f,
		onClick: c,
		children: [
			u ? /* @__PURE__ */ F("span", {
				className: "x-btn__prepend",
				children: u
			}) : null,
			l ? /* @__PURE__ */ F("span", {
				className: "x-btn__content",
				children: l
			}) : null,
			d ? /* @__PURE__ */ F("span", {
				className: "x-btn__append",
				children: d
			}) : null
		]
	});
}, K = ({ variant: e = void 0, color: t = void 0, loading: n = !1, disabled: r = !1, hover: i = !1, className: a = "", children: o = null, title: s = null, actions: c = null }) => {
	let l = T({
		variant: e,
		color: t,
		loading: n,
		disabled: r,
		hover: i
	}, a).join(" ");
	return /* @__PURE__ */ I("div", {
		className: l,
		children: [
			s ? /* @__PURE__ */ F("div", {
				className: "x-card__title",
				children: s
			}) : null,
			o ? /* @__PURE__ */ F("div", {
				className: "x-card__content",
				children: o
			}) : null,
			c ? /* @__PURE__ */ F("div", {
				className: "x-card__actions",
				children: c
			}) : null
		]
	});
}, et = ({ variant: e = void 0, color: t = void 0, size: n = "default", closable: r = !1, disabled: i = !1, filter: a = !1, className: o = "", onClick: s = void 0, onClose: c = void 0, children: l = null, prepend: u = null }) => {
	let d = he({
		variant: e,
		color: t,
		size: n,
		closable: r,
		disabled: i,
		filter: a
	}, o).join(" ");
	return /* @__PURE__ */ I("div", {
		className: d,
		onClick: s,
		role: "status",
		children: [
			u ? /* @__PURE__ */ F("span", {
				className: "x-chip__prepend",
				children: u
			}) : null,
			l ? /* @__PURE__ */ F("span", {
				className: "x-chip__content",
				children: l
			}) : null,
			r ? /* @__PURE__ */ F("button", {
				type: "button",
				className: "x-chip__close",
				onClick: (e) => {
					e.stopPropagation(), c?.();
				},
				"aria-label": "Close chip",
				children: "×"
			}) : null
		]
	});
}, q = ({ modelValue: t = !1, maxWidth: n = 600, width: r = void 0, persistent: i = !1, scrollable: a = !1, fullscreen: o = !1, className: s = "", onUpdateModelValue: c = void 0, title: l = null, actions: u = null, children: d = null }) => {
	let f = C({ persistent: i }), p = () => {
		f && c?.(!1);
	};
	if (e(() => {
		if (t) return U(globalThis.document, "keydown", (e) => {
			e.key === "Escape" && p();
		});
	}), !t) return null;
	let m = ue({
		fullscreen: o,
		scrollable: a
	}, `x-dialog--native ${s}`.trim()).join(" "), h = A({
		maxWidth: n,
		width: r
	});
	return /* @__PURE__ */ F("div", {
		className: m,
		role: "presentation",
		onClick: p,
		children: /* @__PURE__ */ I("div", {
			className: "x-dialog__surface",
			role: "dialog",
			"aria-modal": "true",
			style: h,
			onClick: (e) => e.stopPropagation(),
			children: [
				l ? /* @__PURE__ */ F("div", {
					className: "x-dialog__title",
					children: l
				}) : null,
				/* @__PURE__ */ F("div", {
					className: "x-dialog__content",
					children: d
				}),
				u ? /* @__PURE__ */ F("div", {
					className: "x-dialog__actions",
					children: u
				}) : null
			]
		})
	});
}, J = ({ color: e = void 0, elevation: t = void 0, rounded: n = void 0, border: r = void 0, transparent: a = !1, className: o = "", children: s = null }) => {
	let c = i({
		transparent: a,
		color: e,
		elevation: t,
		rounded: n,
		border: r
	}, o).join(" ");
	return /* @__PURE__ */ F("div", {
		className: c,
		children: s
	});
}, Y = ({ modelValue: e = "", label: t = void 0, placeholder: n = void 0, type: i = "text", disabled: a = !1, readonly: o = !1, clearable: s = !1, className: c = "", onChange: l = void 0, onClear: u = void 0, prependInner: d = null, appendInner: f = null }) => {
	let [p, m] = r(!1), h = v({
		disabled: a,
		readonly: o
	}, p, c).join(" ");
	return /* @__PURE__ */ I("div", {
		className: h,
		children: [t ? /* @__PURE__ */ F("label", {
			className: "x-text-field__label",
			children: t
		}) : null, /* @__PURE__ */ I("div", {
			className: "x-text-field__input-wrap",
			children: [
				d ? /* @__PURE__ */ F("span", {
					className: "x-text-field__prepend-inner",
					children: d
				}) : null,
				/* @__PURE__ */ F("input", {
					type: i,
					value: e,
					placeholder: n,
					disabled: a,
					readOnly: o,
					onChange: l,
					onFocus: () => m(!0),
					onBlur: () => m(!1),
					className: "x-text-field__native-input"
				}),
				s && e ? /* @__PURE__ */ F("button", {
					type: "button",
					className: "x-text-field__clear-btn",
					onClick: u,
					"aria-label": "Clear input",
					children: "×"
				}) : null,
				f ? /* @__PURE__ */ F("span", {
					className: "x-text-field__append-inner",
					children: f
				}) : null
			]
		})]
	});
}, tt = ({ src: e = void 0, alt: t = void 0, text: n = void 0, size: r = "default", bordered: i = !1, status: a = void 0, className: o = "", children: s = null }) => {
	let c = te({
		size: r,
		bordered: i,
		status: a
	}, o).join(" "), l = re(n || t);
	return /* @__PURE__ */ I("div", {
		className: c,
		children: [e ? /* @__PURE__ */ F("img", {
			src: e,
			alt: t || "Avatar"
		}) : l ? /* @__PURE__ */ F("span", { children: l }) : s, a ? /* @__PURE__ */ F("span", { className: `x-avatar__status-dot x-avatar__status-dot--${a}` }) : null]
	});
}, nt = ({ content: e = void 0, color: t = "primary", dot: n = !1, inline: r = !1, max: i = 99, floating: a = !0, className: o = "", children: s = null }) => {
	let c = ne(e, i), l = f({
		dot: n,
		inline: r,
		floating: a,
		color: t
	}, o).join(" ");
	return s ? /* @__PURE__ */ I("div", {
		className: "x-badge-wrapper",
		children: [s, /* @__PURE__ */ F("span", {
			className: l,
			children: n ? null : c
		})]
	}) : /* @__PURE__ */ F("span", {
		className: l,
		children: n ? null : c
	});
}, rt = ({ modelValue: e = !1, label: t = void 0, disabled: n = !1, className: r = "", onChange: i = void 0, children: a = null }) => {
	let o = E({ disabled: n }, e, r).join(" "), s = () => {
		n || i?.(!e);
	};
	return /* @__PURE__ */ I("div", {
		className: o,
		onClick: s,
		onKeyDown: (e) => {
			(e.key === " " || e.key === "Enter") && (e.preventDefault(), s());
		},
		role: "checkbox",
		"aria-checked": e,
		tabIndex: n ? -1 : 0,
		children: [/* @__PURE__ */ F("span", {
			className: "x-checkbox__box",
			children: e ? /* @__PURE__ */ F("svg", {
				width: "12",
				height: "12",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "3",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: /* @__PURE__ */ F("polyline", { points: "20 6 9 17 4 12" })
			}) : null
		}), t ? /* @__PURE__ */ F("span", {
			className: "x-checkbox__label",
			children: t
		}) : a]
	});
}, it = ({ modelValue: e = !1, label: t = void 0, disabled: n = !1, className: r = "", onChange: i = void 0, children: a = null }) => {
	let o = p({ disabled: n }, e, r).join(" "), s = () => {
		n || i?.(!e);
	};
	return /* @__PURE__ */ I("div", {
		className: o,
		onClick: s,
		onKeyDown: (e) => {
			(e.key === " " || e.key === "Enter") && (e.preventDefault(), s());
		},
		role: "switch",
		"aria-checked": e,
		tabIndex: n ? -1 : 0,
		children: [/* @__PURE__ */ F("span", {
			className: "x-switch__track",
			children: /* @__PURE__ */ F("span", { className: "x-switch__thumb" })
		}), t ? /* @__PURE__ */ F("span", {
			className: "x-switch__label",
			children: t
		}) : a]
	});
}, at = ({ vertical: e = !1, inset: t = !1, className: n = "" }) => {
	let r = u({
		vertical: e,
		inset: t
	}, n).join(" ");
	return /* @__PURE__ */ F("hr", {
		className: r,
		"aria-orientation": e ? "vertical" : "horizontal"
	});
}, ot = ({ shape: e = "rounded", animation: t = "shimmer", width: n = "100%", height: r = "1rem", delay: i = "0s", className: a = "" }) => {
	let o = ee({
		shape: e,
		animation: t
	}, a).join(" "), s = {
		"--x-skeleton-width": S(n),
		"--x-skeleton-height": S(r),
		"--x-skeleton-delay": i
	};
	return /* @__PURE__ */ F("div", {
		className: o,
		style: s
	});
}, st = ({ type: e = "info", title: t = void 0, text: n = void 0, closable: r = !1, variant: i = void 0, className: a = "", onClose: o = void 0, children: s = null, icon: c = null }) => {
	let l = d({
		type: e,
		variant: i
	}, a).join(" ");
	return /* @__PURE__ */ I("div", {
		className: l,
		role: "alert",
		children: [
			c ? /* @__PURE__ */ F("div", {
				className: "x-alert__icon",
				children: c
			}) : null,
			/* @__PURE__ */ I("div", {
				className: "x-alert__content",
				children: [t ? /* @__PURE__ */ F("div", {
					className: "x-alert__title",
					children: t
				}) : null, n ? /* @__PURE__ */ F("div", {
					className: "x-alert__text",
					children: n
				}) : /* @__PURE__ */ F("div", {
					className: "x-alert__text",
					children: s
				})]
			}),
			r ? /* @__PURE__ */ F("button", {
				type: "button",
				className: "x-alert__close",
				onClick: o,
				"aria-label": "Close alert",
				children: "×"
			}) : null
		]
	});
}, X = ({ modelValue: e = 0, indeterminate: t = !1, height: n = 4, rounded: r = !0, striped: i = !1, className: a = "" }) => {
	let s = y(e), c = Se({
		indeterminate: t,
		rounded: r,
		striped: i
	}, a).join(" "), l = o(n, s, t);
	return /* @__PURE__ */ F("div", {
		className: c,
		style: l.track,
		role: "progressbar",
		"aria-valuenow": t ? void 0 : s,
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		children: /* @__PURE__ */ F("div", {
			className: "x-progress-linear__bar",
			style: l.bar
		})
	});
}, ct = ({ text: e = void 0, location: t = "top", disabled: n = !1, className: r = "", children: i, tooltip: a = null }) => {
	if (n) return /* @__PURE__ */ F(P, { children: i });
	let o = m({ location: t }, r).join(" ");
	return /* @__PURE__ */ I("div", {
		className: "x-tooltip-wrapper",
		children: [i, /* @__PURE__ */ F("div", {
			className: o,
			role: "tooltip",
			children: a || e
		})]
	});
}, lt = ({ density: e = "default", lines: t = "one", nav: n = !1, color: r = void 0, variant: i = void 0, disabled: a = !1, className: o = "", children: s = null }) => {
	let c = l({
		density: e,
		lines: t,
		nav: n,
		color: r,
		variant: i,
		disabled: a
	}, o).join(" ");
	return /* @__PURE__ */ F("div", {
		className: c,
		children: s
	});
}, ut = ({ title: e = void 0, subtitle: t = void 0, value: n = void 0, active: r = !1, disabled: i = !1, color: a = void 0, density: o = void 0, lines: s = void 0, variant: c = void 0, rounded: l = void 0, ripple: u = !0, className: d = "", children: f = null, prepend: p = null, append: m = null }) => {
	let h = g({
		title: e,
		subtitle: t,
		value: n,
		active: r,
		disabled: i,
		color: a,
		density: o,
		lines: s,
		variant: c,
		rounded: l,
		ripple: u
	}, d).join(" ");
	return /* @__PURE__ */ I("div", {
		className: h,
		children: [
			p ? /* @__PURE__ */ F("div", {
				className: "x-list-item__prepend",
				children: p
			}) : null,
			/* @__PURE__ */ I("div", {
				className: "x-list-item__content",
				children: [
					e ? /* @__PURE__ */ F("div", {
						className: "x-list-item__title",
						children: e
					}) : null,
					t ? /* @__PURE__ */ F("div", {
						className: "x-list-item__subtitle",
						children: t
					}) : null,
					f
				]
			}),
			m ? /* @__PURE__ */ F("div", {
				className: "x-list-item__append",
				children: m
			}) : null
		]
	});
}, dt = ({ tag: e = void 0, variant: t = "body", tone: n = void 0, weight: r = void 0, align: i = void 0, truncate: a = !1, className: o = "", children: s = null }) => {
	let c = h({
		tag: e,
		variant: t
	}), l = ge({
		variant: t,
		tone: n,
		weight: r,
		align: i,
		truncate: a
	}, o).join(" ");
	return /* @__PURE__ */ F(c, {
		className: l,
		children: s
	});
}, ft = ({ direction: e = "column", gap: t = "md", align: n = void 0, justify: r = void 0, wrap: i = !1, tag: o = "div", className: s = "", children: c = null }) => {
	let l = a({
		direction: e,
		gap: t,
		align: n,
		justify: r,
		wrap: i
	}, s).join(" ");
	return /* @__PURE__ */ F(o, {
		className: l,
		children: c
	});
}, pt = ({ columns: e = 1, minItemWidth: t = void 0, gap: n = "md", align: r = void 0, tag: i = "div", className: a = "", children: o = null }) => {
	let s = _({
		columns: e,
		minItemWidth: t,
		gap: n,
		align: r
	}, a).join(" "), c = _e({ minItemWidth: t });
	return /* @__PURE__ */ F(i, {
		className: s,
		style: c,
		children: o
	});
}, mt = ({ modelValue: e = "", label: t = void 0, placeholder: n = void 0, rows: i = 3, autoGrow: a = !1, disabled: o = !1, readonly: s = !1, maxlength: l = void 0, className: u = "", onChange: d = void 0 }) => {
	let [f, p] = r(!1), m = x({
		disabled: o,
		readonly: s,
		autoGrow: a
	}, f, `x-textarea--native ${u}`.trim()).join(" "), h = c(e, l);
	return /* @__PURE__ */ I("label", {
		className: m,
		children: [
			t ? /* @__PURE__ */ F("span", {
				className: "x-textarea__label",
				children: t
			}) : null,
			/* @__PURE__ */ F("textarea", {
				className: "x-textarea__native",
				value: e,
				rows: i,
				placeholder: n,
				disabled: o,
				readOnly: s,
				maxLength: l,
				onChange: (e) => d?.(e.target.value),
				onFocus: () => p(!0),
				onBlur: () => p(!1)
			}),
			h ? /* @__PURE__ */ F("span", {
				className: "x-textarea__counter",
				children: h
			}) : null
		]
	});
}, ht = ({ modelValue: e = !0, location: t = "start", rail: n = !1, temporary: r = !1, permanent: i = !1, width: a = 256, floating: o = !1, className: c = "", onUpdateModelValue: l = void 0, prepend: u = null, append: d = null, children: f = null }) => {
	let p = {
		modelValue: e,
		location: t,
		rail: n,
		temporary: r,
		permanent: i,
		width: a,
		floating: o
	}, m = N(p, `x-nav-drawer--native ${c}`.trim()).join(" "), h = b(p);
	return /* @__PURE__ */ I(P, { children: [s(p) ? /* @__PURE__ */ F("div", {
		className: "x-nav-drawer__scrim",
		role: "presentation",
		onClick: () => l?.(!1)
	}) : null, /* @__PURE__ */ I("nav", {
		className: m,
		style: h,
		children: [
			u,
			/* @__PURE__ */ F("div", {
				className: "x-nav-drawer__content",
				children: f
			}),
			d
		]
	})] });
}, gt = ({ modelValue: e = !1, title: t = "Confirm Action", message: n = "Are you sure you want to proceed?", confirmText: r = "Confirm", cancelText: i = "Cancel", confirmColor: a = "primary", loading: o = !1, onConfirm: s = void 0, onCancel: c = void 0 }) => {
	if (!e) return null;
	let l = oe({
		confirmText: r,
		cancelText: i,
		confirmColor: a
	});
	return /* @__PURE__ */ F("div", {
		className: "x-dialog",
		role: "dialog",
		"aria-modal": "true",
		children: /* @__PURE__ */ I("div", {
			className: "x-dialog__surface",
			children: [/* @__PURE__ */ I("div", {
				className: "m-confirm-dialog__body",
				children: [/* @__PURE__ */ F("h3", {
					className: "m-confirm-dialog__title",
					children: t
				}), /* @__PURE__ */ F("p", {
					className: "m-confirm-dialog__message",
					children: n
				})]
			}), /* @__PURE__ */ I("div", {
				className: "x-dialog__actions",
				children: [/* @__PURE__ */ F(G, {
					variant: "text",
					disabled: o,
					onClick: c,
					children: l.cancelText
				}), /* @__PURE__ */ F(G, {
					variant: "elevated",
					color: l.confirmColor,
					loading: o,
					onClick: s,
					children: l.confirmText
				})]
			})]
		})
	});
}, Z = ({ label: e, value: t, subtext: n = void 0, trend: r = void 0, trendValue: i = void 0, icon: a = void 0, iconElement: o = null }) => {
	let s = M(r), c = xe(r), l = !!(r && i), u = !!n;
	return /* @__PURE__ */ F(K, {
		variant: "glass",
		hover: !0,
		children: /* @__PURE__ */ I("div", {
			className: "m-kpi-tile",
			children: [
				/* @__PURE__ */ I("div", {
					className: "m-kpi-tile__header",
					children: [/* @__PURE__ */ F("span", {
						className: "m-kpi-tile__label",
						children: e
					}), o || (a ? /* @__PURE__ */ F("span", {
						className: "m-kpi-tile__icon",
						children: a
					}) : null)]
				}),
				/* @__PURE__ */ F("div", {
					className: "m-kpi-tile__value",
					children: t
				}),
				l || u ? /* @__PURE__ */ I("div", {
					className: "m-kpi-tile__footer",
					children: [l ? /* @__PURE__ */ I("span", {
						className: `m-kpi-tile__trend ${s}`,
						children: [c, i]
					}) : null, u ? /* @__PURE__ */ F("span", {
						className: "m-kpi-tile__subtext",
						children: n
					}) : null]
				}) : null
			]
		})
	});
}, Q = (t) => {
	let r = n(t);
	return e(() => {
		r.current = t;
	}, [t]), r;
}, $ = (n, r) => {
	let i = Q(n), a = t(() => z((...e) => i.current(...e), r), [r, i]);
	return e(() => a.cancel, [a]), a;
}, _t = ({ modelValue: t = "", placeholder: n = "Search...", debounceMs: i = 250, disabled: a = !1, clearable: o = !0, className: s = "", onSearch: c = void 0, onClear: l = void 0 }) => {
	let [u, d] = r(t), f = $((e) => c?.(e), i);
	e(() => {
		d(t);
	}, [t]);
	let p = (e) => {
		let t = e.target.value;
		d(t), f(t);
	}, m = () => {
		d(""), l?.(), c?.("");
	}, h = ie({ disabled: a }, s).join(" ");
	return /* @__PURE__ */ F("div", {
		className: h,
		children: /* @__PURE__ */ F(Y, {
			modelValue: u,
			placeholder: n,
			disabled: a,
			clearable: o,
			onChange: p,
			onClear: m,
			prependInner: /* @__PURE__ */ F("span", {
				className: "m-search-input__icon",
				children: "🔍"
			})
		})
	});
}, vt = ({ currentPage: e, totalPages: t, pageSize: n = 20, totalItems: r = 0, maxVisiblePages: i = 5, showRange: a = !0, onPageChange: o = void 0 }) => {
	let s = pe(e, t, i), c = ye(e, n, r), l = e > 1, u = e < t, d = (n) => {
		fe(n, e, t) && o?.(n);
	};
	return /* @__PURE__ */ I("div", {
		className: "m-pagination",
		children: [a && r ? /* @__PURE__ */ I("div", {
			className: "m-pagination__info",
			children: [
				"Showing ",
				c.start,
				" to ",
				c.end,
				" of ",
				c.total,
				" items"
			]
		}) : /* @__PURE__ */ F("div", {}), /* @__PURE__ */ I("div", {
			className: "m-pagination__controls",
			children: [
				/* @__PURE__ */ F(G, {
					variant: "glass",
					size: "small",
					disabled: !l,
					onClick: () => d(e - 1),
					children: "Prev"
				}),
				s.map((t) => /* @__PURE__ */ F(G, {
					variant: t === e ? "elevated" : "glass",
					size: "small",
					className: `m-pagination__btn ${t === e ? "m-pagination__btn--active" : ""}`,
					onClick: () => d(t),
					children: t
				}, t)),
				/* @__PURE__ */ F(G, {
					variant: "glass",
					size: "small",
					disabled: !u,
					onClick: () => d(e + 1),
					children: "Next"
				})
			]
		})]
	});
}, yt = ({ title: e, description: t = void 0, icon: n = "✨", actionText: r = void 0, className: i = "", onClickAction: a = void 0, iconElement: o = null, actionElement: s = null }) => {
	let c = !!o, l = !!t, u = !!s, d = !!r;
	return /* @__PURE__ */ I(K, {
		variant: "glass",
		className: `m-empty-state ${i}`,
		children: [
			/* @__PURE__ */ F("div", {
				className: "m-empty-state__icon-wrap",
				children: c ? o : /* @__PURE__ */ F("span", { children: n })
			}),
			/* @__PURE__ */ F("h3", {
				className: "m-empty-state__title",
				children: e
			}),
			l ? /* @__PURE__ */ F("p", {
				className: "m-empty-state__description",
				children: t
			}) : null,
			u ? /* @__PURE__ */ F("div", {
				className: "m-empty-state__actions",
				children: s
			}) : d ? /* @__PURE__ */ F("div", {
				className: "m-empty-state__actions",
				children: /* @__PURE__ */ F(G, {
					variant: "elevated",
					color: "primary",
					onClick: a,
					children: r
				})
			}) : null
		]
	});
}, bt = ({ modelValue: t = !1, message: n, type: r = "info", duration: i = 4e3, actionText: a = void 0, className: o = "", onClickAction: s = void 0, onClose: c = void 0 }) => {
	let l = Q(c);
	e(() => t && i > 0 ? L(i, () => l.current?.()) : void 0, [
		t,
		i,
		l
	]);
	let u = de({
		message: n,
		type: r
	}, t, o).join(" ");
	return /* @__PURE__ */ I("div", {
		className: u,
		role: "status",
		children: [/* @__PURE__ */ F("span", {
			className: "m-toast__message",
			children: n
		}), /* @__PURE__ */ I("div", {
			className: "m-toast__actions",
			children: [a ? /* @__PURE__ */ F(G, {
				variant: "text",
				size: "small",
				color: "primary",
				onClick: s,
				children: a
			}) : null, /* @__PURE__ */ F(G, {
				variant: "plain",
				size: "x-small",
				icon: !0,
				onClick: c,
				children: "×"
			})]
		})]
	});
}, xt = ({ stats: e, columns: t = 4 }) => {
	let n = le(t);
	return /* @__PURE__ */ F("div", {
		className: "m-stat-strip",
		style: n,
		children: e.map((e, t) => /* @__PURE__ */ F(Z, {
			label: e.label,
			value: e.value,
			subtext: e.subtext,
			trend: e.trend,
			trendValue: e.trendValue,
			icon: e.icon
		}, `${e.label}-${t}`))
	});
}, St = ({ tabs: e, modelValue: t = void 0, grow: n = !1, align: r = "start", className: i = "", onTabChange: a = void 0 }) => {
	let o = t || (e[0] ? e[0].id : ""), s = j({
		tabs: e,
		grow: n,
		align: r
	}, i).join(" "), c = (e) => {
		e.disabled || a?.(e.id);
	};
	return /* @__PURE__ */ F("nav", {
		className: s,
		role: "tablist",
		children: e.map((e) => {
			let t = o === e.id;
			return /* @__PURE__ */ I("button", {
				type: "button",
				role: "tab",
				"aria-selected": t,
				disabled: e.disabled,
				className: `m-tabs-nav__item ${t ? "m-tabs-nav__item--active" : ""}`,
				onClick: () => c(e),
				children: [
					e.icon ? /* @__PURE__ */ F("span", {
						className: "m-tabs-nav__icon",
						children: e.icon
					}) : null,
					/* @__PURE__ */ F("span", { children: e.label }),
					e.badge ? /* @__PURE__ */ F("span", {
						className: "m-tabs-nav__badge",
						children: e.badge
					}) : null
				]
			}, e.id);
		})
	});
}, Ct = ({ title: e = void 0, position: t = "static", bordered: n = !0, className: r = "", start: i = null, children: a = null, end: o = null }) => {
	let s = ve({
		position: t,
		bordered: n
	}, r).join(" ");
	return /* @__PURE__ */ I(J, {
		className: s,
		children: [
			/* @__PURE__ */ F("div", {
				className: "m-action-bar__start",
				children: i || (e ? /* @__PURE__ */ F("h2", {
					className: "m-action-bar__title",
					children: e
				}) : null)
			}),
			a ? /* @__PURE__ */ F("div", {
				className: "m-action-bar__center",
				children: a
			}) : null,
			o ? /* @__PURE__ */ F("div", {
				className: "m-action-bar__end",
				children: o
			}) : null
		]
	});
}, wt = ({ headers: e = [], items: t = [], loading: n = !1, emptyText: r = "No records found", itemKey: i = "id", sortBy: a = null, sortDesc: o = !1, hoverable: s = !0, dense: c = !1, className: l = "", onRowClick: u = void 0, onSortChange: d = void 0, renderEmpty: f = void 0, renderCell: p = void 0 }) => {
	let m = me({
		hoverable: s,
		dense: c,
		loading: n
	}, l).join(" "), h = t.length > 0, g = !n && !h, _ = (e) => {
		k(e, !!d) && d?.(ae({
			sortBy: a,
			sortDesc: o
		}, e.key));
	}, v = (e) => {
		let t = se({
			sortBy: a,
			sortDesc: o
		}, e.key);
		return t ? /* @__PURE__ */ F("span", {
			className: "m-data-table__sort-icon",
			children: t
		}) : null;
	}, y = (e, t) => {
		let n = w(e, t);
		return p ? p(e, t, n) : String(n);
	}, b = (t, n) => /* @__PURE__ */ F("tr", {
		className: "m-data-table__tr",
		onClick: () => u?.(t),
		children: e.map((e) => /* @__PURE__ */ F("td", {
			className: be(e),
			children: y(t, e)
		}, e.key))
	}, O(t, i, n)), x = /* @__PURE__ */ F("tr", { children: /* @__PURE__ */ F("td", {
		colSpan: e.length,
		className: "m-data-table__empty",
		children: f ? f() : r
	}) });
	return /* @__PURE__ */ I("div", {
		className: m,
		children: [n ? /* @__PURE__ */ F(X, {
			indeterminate: !0,
			color: "primary"
		}) : null, /* @__PURE__ */ I("table", {
			className: "m-data-table__table",
			children: [/* @__PURE__ */ F("thead", { children: /* @__PURE__ */ F("tr", { children: e.map((e) => /* @__PURE__ */ I("th", {
				className: D(e),
				onClick: () => _(e),
				children: [e.title, v(e)]
			}, e.key)) }) }), /* @__PURE__ */ F("tbody", { children: g ? x : t.map(b) })]
		})]
	});
}, Tt = () => {
	let t = n(B());
	e(() => () => {
		t.current(), t.current = B();
	}, []);
	let [i] = r(() => Object.assign(() => t.current(), { add: (...e) => t.current.add(...e) }));
	return i;
}, Et = (t, n) => {
	let r = Q(t);
	e(() => {
		if (n !== null) return H(n, () => r.current());
	}, [n, r]);
}, Dt = (t, n) => {
	let r = Q(t);
	e(() => {
		if (n !== null) return L(n, () => r.current());
	}, [n, r]);
}, Ot = (t, n = !0) => {
	let i = Q(t), [a, o] = r({
		data: null,
		error: null,
		isLoading: n
	}), [s] = r(() => R(() => i.current(), o, { isLoading: n }));
	return e(() => (n && s.run(), s.cancel), [s, n]), {
		...a,
		execute: s.run
	};
}, kt = (e, ...n) => {
	let r = t(() => V(...n)(e), [e, ...n]), i = r.length;
	return {
		filtered: r,
		count: i,
		hasMatches: i > 0
	};
};
export { Ct as MActionBar, gt as MConfirmDialog, wt as MDataTable, yt as MEmptyState, Z as MKpiTile, vt as MPagination, _t as MSearchInput, xt as MStatStrip, St as MTabsNav, bt as MToast, st as XAlert, tt as XAvatar, nt as XBadge, G as XBtn, K as XCard, rt as XCheckbox, et as XChip, q as XDialog, q as XModal, at as XDivider, pt as XGrid, lt as XList, ut as XListItem, ht as XNavDrawer, X as XProgressLinear, J as XSheet, ot as XSkeleton, ft as XStack, it as XSwitch, dt as XText, Y as XTextField, mt as XTextarea, ct as XTooltip, L as after, Ce as all, we as allPass, Te as any, Ee as anyPass, De as assertRuleTree, R as createAsyncRunner, z as createDebounce, B as createDisposer, Oe as createLatestGate, V as createPredicateFilter, ke as createRestartableInterval, Ae as createRestartableTimeout, je as createRuleSet, Me as deepFreeze, Ne as evaluateRules, H as every, Pe as fallback, Fe as glassTokens, Ie as isErr, Le as isOk, U as listen, Re as mapResult, ze as matchesAllPredicates, W as matchesAnyPattern, Be as none, Ve as nonePass, He as normalizeArray, Ue as not, We as radiiTokens, Ge as ruleTree, Ke as spaceTokens, qe as starshipColors, Je as toError, Ye as toResult, Xe as toResultSync, Ze as toStyleString, Qe as toneColors, $e as unwrapOr, Ot as useAsyncData, $ as useDebouncedCallback, Tt as useDisposer, Q as useLatest, kt as usePredicateFilter, Et as useSelfCleaningInterval, Dt as useSelfCleaningTimeout };
