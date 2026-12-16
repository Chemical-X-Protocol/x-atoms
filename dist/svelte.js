import "svelte/internal/init-operations";
import "svelte/internal/disclose-version";
import * as e from "svelte/internal/client";
import { $ as t, A as n, C as r, E as i, F as a, G as o, H as s, J as c, K as l, L as u, M as d, N as f, O as p, Q as m, R as h, S as g, T as _, U as v, W as y, X as b, Y as x, Z as S, _ as C, a as w, b as T, ct as E, d as D, et as O, f as ee, h as k, i as te, it as ne, j as re, k as ie, l as ae, m as oe, nt as se, o as ce, ot as le, q as ue, s as de, tt as fe, u as pe, v as me, x as he, y as ge, z as _e } from "./chunks/controllers-05QcJ1dW.js";
import { after as A, all as ve, allPass as ye, any as be, anyPass as xe, assertRuleTree as j, createAsyncRunner as M, createDebounce as N, createDisposer as P, createLatestGate as Se, createPredicateFilter as F, createRestartableInterval as I, createRestartableTimeout as L, createRuleSet as Ce, deepFreeze as we, evaluateRules as Te, every as Ee, fallback as De, glassTokens as Oe, isErr as ke, isOk as Ae, listen as R, mapResult as je, matchesAllPredicates as Me, matchesAnyPattern as Ne, none as Pe, nonePass as Fe, normalizeArray as Ie, not as Le, radiiTokens as Re, ruleTree as ze, spaceTokens as Be, starshipColors as Ve, toError as He, toResult as Ue, toResultSync as z, toStyleString as B, toneColors as We, unwrapOr as Ge } from "./core.js";
import { onDestroy as V } from "svelte";
import { derived as Ke, readable as qe, writable as Je } from "svelte/store";
// src/atoms/x-btn/x-btn.svelte
var Ye = e.from_html("<span class=\"x-btn__prepend\"><!></span>"), Xe = e.from_html("<span class=\"x-btn__content\"><!></span>"), Ze = e.from_html("<span class=\"x-btn__append\"><!></span>"), Qe = e.from_html("<button type=\"button\"><!> <!> <!></button>");
function H(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "variant", 3, void 0), i = e.prop(n, "color", 3, void 0), a = e.prop(n, "size", 3, "default"), o = e.prop(n, "block", 3, !1), s = e.prop(n, "loading", 3, !1), c = e.prop(n, "disabled", 3, !1), l = e.prop(n, "icon", 3, !1), u = e.prop(n, "class", 3, ""), d = e.derived(() => E({
		variant: r(),
		size: a(),
		block: o(),
		loading: s(),
		disabled: c(),
		icon: l(),
		color: i()
	}, u()).join(" "));
	var f = Qe(), p = e.child(f), m = (t) => {
		var r = Ye(), i = e.child(r);
		e.snippet(i, () => n.prepend), e.reset(r), e.append(t, r);
	};
	e.if(p, (e) => {
		n.prepend && e(m);
	});
	var h = e.sibling(p, 2), g = (t) => {
		var r = Xe(), i = e.child(r);
		e.snippet(i, () => n.children), e.reset(r), e.append(t, r);
	};
	e.if(h, (e) => {
		n.children && e(g);
	});
	var _ = e.sibling(h, 2), v = (t) => {
		var r = Ze(), i = e.child(r);
		e.snippet(i, () => n.append), e.reset(r), e.append(t, r);
	};
	e.if(_, (e) => {
		n.append && e(v);
	}), e.reset(f), e.template_effect(() => {
		e.set_class(f, 1, e.clsx(e.get(d))), f.disabled = c() || s();
	}), e.delegated("click", f, function(...e) {
		n.onclick?.apply(this, e);
	}), e.append(t, f), e.pop();
}
e.delegate(["click"]);
// src/atoms/x-card/x-card.svelte
var $e = e.from_html("<div class=\"x-card__title\"><!></div>"), et = e.from_html("<div class=\"x-card__content\"><!></div>"), tt = e.from_html("<div class=\"x-card__actions\"><!></div>"), nt = e.from_html("<div><!> <!> <!></div>");
function U(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "variant", 3, void 0), i = e.prop(n, "color", 3, void 0), a = e.prop(n, "loading", 3, !1), o = e.prop(n, "disabled", 3, !1), s = e.prop(n, "hover", 3, !1), c = e.prop(n, "class", 3, ""), l = e.derived(() => le({
		variant: r(),
		color: i(),
		loading: a(),
		disabled: o(),
		hover: s()
	}, c()).join(" "));
	var u = nt(), d = e.child(u), f = (t) => {
		var r = $e(), i = e.child(r);
		e.snippet(i, () => n.title), e.reset(r), e.append(t, r);
	};
	e.if(d, (e) => {
		n.title && e(f);
	});
	var p = e.sibling(d, 2), m = (t) => {
		var r = et(), i = e.child(r);
		e.snippet(i, () => n.children), e.reset(r), e.append(t, r);
	};
	e.if(p, (e) => {
		n.children && e(m);
	});
	var h = e.sibling(p, 2), g = (t) => {
		var r = tt(), i = e.child(r);
		e.snippet(i, () => n.actions), e.reset(r), e.append(t, r);
	};
	e.if(h, (e) => {
		n.actions && e(g);
	}), e.reset(u), e.template_effect(() => e.set_class(u, 1, e.clsx(e.get(l)))), e.append(t, u), e.pop();
}
// src/atoms/x-chip/x-chip.svelte
var rt = e.from_html("<span class=\"x-chip__prepend\"><!></span>"), it = e.from_html("<span class=\"x-chip__content\"><!></span>"), at = e.from_html("<button type=\"button\" class=\"x-chip__close\" aria-label=\"Close chip\">&times;</button>"), ot = e.from_html("<div role=\"status\"><!> <!> <!></div>");
function st(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "variant", 3, void 0), i = e.prop(n, "color", 3, void 0), a = e.prop(n, "size", 3, "default"), o = e.prop(n, "closable", 3, !1), s = e.prop(n, "disabled", 3, !1), c = e.prop(n, "filter", 3, !1), l = e.prop(n, "class", 3, ""), u = e.derived(() => ne({
		variant: r(),
		color: i(),
		size: a(),
		closable: o(),
		disabled: s(),
		filter: c()
	}, l()).join(" "));
	var d = ot(), f = e.child(d), p = (t) => {
		var r = rt(), i = e.child(r);
		e.snippet(i, () => n.prepend), e.reset(r), e.append(t, r);
	};
	e.if(f, (e) => {
		n.prepend && e(p);
	});
	var m = e.sibling(f, 2), h = (t) => {
		var r = it(), i = e.child(r);
		e.snippet(i, () => n.children), e.reset(r), e.append(t, r);
	};
	e.if(m, (e) => {
		n.children && e(h);
	});
	var g = e.sibling(m, 2), _ = (t) => {
		var r = at();
		e.delegated("click", r, (e) => {
			e.stopPropagation(), n.onclose?.();
		}), e.append(t, r);
	};
	e.if(g, (e) => {
		o() && e(_);
	}), e.reset(d), e.template_effect(() => e.set_class(d, 1, e.clsx(e.get(u)))), e.delegated("click", d, function(...e) {
		n.onclick?.apply(this, e);
	}), e.append(t, d), e.pop();
}
e.delegate(["click"]);
// src/atoms/x-dialog/x-dialog.svelte
var ct = e.from_html("<div class=\"x-dialog__title\"><!></div>"), lt = e.from_html("<div class=\"x-dialog__actions\"><!></div>"), ut = e.from_html("<div role=\"presentation\"><div class=\"x-dialog__surface\" role=\"dialog\" aria-modal=\"true\" tabindex=\"-1\"><!> <div class=\"x-dialog__content\"><!></div> <!></div></div>");
function W(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "modelValue", 15, !1), i = e.prop(n, "maxWidth", 3, 600), a = e.prop(n, "width", 3, void 0), o = e.prop(n, "persistent", 3, !1), s = e.prop(n, "scrollable", 3, !1), c = e.prop(n, "fullscreen", 3, !1), l = e.prop(n, "class", 3, ""), u = e.derived(() => O({
		fullscreen: c(),
		scrollable: s()
	}, `x-dialog--native ${l()}`.trim()).join(" ")), d = e.derived(() => B(fe({
		maxWidth: i(),
		width: a()
	}))), f = () => {
		se({ persistent: o() }) && r(!1);
	};
	e.user_effect(() => {
		if (r()) return R(globalThis.document, "keydown", (e) => {
			e.key === "Escape" && f();
		});
	});
	var p = e.comment(), m = e.first_child(p), h = (t) => {
		var r = ut(), i = e.child(r), a = e.child(i), o = (t) => {
			var r = ct(), i = e.child(r);
			e.snippet(i, () => n.title), e.reset(r), e.append(t, r);
		};
		e.if(a, (e) => {
			n.title && e(o);
		});
		var s = e.sibling(a, 2), c = e.child(s);
		e.snippet(c, () => n.children ?? e.noop), e.reset(s);
		var l = e.sibling(s, 2), p = (t) => {
			var r = lt(), i = e.child(r);
			e.snippet(i, () => n.actions), e.reset(r), e.append(t, r);
		};
		e.if(l, (e) => {
			n.actions && e(p);
		}), e.reset(i), e.reset(r), e.template_effect(() => {
			e.set_class(r, 1, e.clsx(e.get(u))), e.set_style(i, e.get(d));
		}), e.delegated("click", r, f), e.delegated("click", i, (e) => e.stopPropagation()), e.append(t, r);
	};
	e.if(m, (e) => {
		r() && e(h);
	}), e.append(t, p), e.pop();
}
e.delegate(["click"]);
// src/atoms/x-sheet/x-sheet.svelte
var dt = e.from_html("<div><!></div>");
function G(n, r) {
	e.push(r, !0);
	let i = e.prop(r, "color", 3, void 0), a = e.prop(r, "elevation", 3, void 0), o = e.prop(r, "rounded", 3, void 0), s = e.prop(r, "border", 3, void 0), c = e.prop(r, "transparent", 3, !1), l = e.prop(r, "class", 3, ""), u = e.derived(() => t({
		transparent: c(),
		color: i(),
		elevation: a(),
		rounded: o(),
		border: s()
	}, l()).join(" "));
	var d = dt(), f = e.child(d), p = (t) => {
		var n = e.comment(), i = e.first_child(n);
		e.snippet(i, () => r.children), e.append(t, n);
	};
	e.if(f, (e) => {
		r.children && e(p);
	}), e.reset(d), e.template_effect(() => e.set_class(d, 1, e.clsx(e.get(u)))), e.append(n, d), e.pop();
}
// src/atoms/x-text-field/x-text-field.svelte
var ft = e.from_html("<label class=\"x-text-field__label\"> </label>"), pt = e.from_html("<span class=\"x-text-field__prepend-inner\"><!></span>"), mt = e.from_html("<button type=\"button\" class=\"x-text-field__clear-btn\" aria-label=\"Clear text\">&times;</button>"), ht = e.from_html("<span class=\"x-text-field__append-inner\"><!></span>"), gt = e.from_html("<div><!> <div class=\"x-text-field__input-wrap\"><!> <input class=\"x-text-field__native-input\"/> <!> <!></div></div>");
function K(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "modelValue", 15, ""), i = e.prop(n, "label", 3, void 0), a = e.prop(n, "placeholder", 3, void 0), o = e.prop(n, "type", 3, "text"), s = e.prop(n, "disabled", 3, !1), c = e.prop(n, "readonly", 3, !1), l = e.prop(n, "clearable", 3, !1), u = e.prop(n, "class", 3, ""), d = e.state(!1), f = e.derived(() => m({
		disabled: s(),
		readonly: c()
	}, e.get(d), u()).join(" "));
	var p = gt(), h = e.child(p), g = (t) => {
		var n = ft(), r = e.only_child(n, !0);
		e.template_effect(() => e.set_text(r, i())), e.append(t, n);
	};
	e.if(h, (e) => {
		i() && e(g);
	});
	var _ = e.sibling(h, 2), v = e.child(_), y = (t) => {
		var r = pt(), i = e.child(r);
		e.snippet(i, () => n.prependInner), e.reset(r), e.append(t, r);
	};
	e.if(v, (e) => {
		n.prependInner && e(y);
	});
	var b = e.sibling(v, 2);
	e.remove_input_defaults(b);
	var x = e.sibling(b, 2), S = (t) => {
		var i = mt();
		e.delegated("click", i, () => {
			r(""), n.onclear?.();
		}), e.append(t, i);
	};
	e.if(x, (e) => {
		l() && r() && e(S);
	});
	var C = e.sibling(x, 2), w = (t) => {
		var r = ht(), i = e.child(r);
		e.snippet(i, () => n.appendInner), e.reset(r), e.append(t, r);
	};
	e.if(C, (e) => {
		n.appendInner && e(w);
	}), e.reset(_), e.reset(p), e.template_effect(() => {
		e.set_class(p, 1, e.clsx(e.get(f))), e.set_attribute(b, "type", o()), e.set_attribute(b, "placeholder", a()), b.disabled = s(), b.readOnly = c();
	}), e.delegated("input", b, function(...e) {
		n.oninput?.apply(this, e);
	}), e.event("focus", b, () => {
		e.set(d, !0);
	}), e.event("blur", b, () => {
		e.set(d, !1);
	}), e.bind_value(b, r), e.append(t, p), e.pop();
}
e.delegate(["input", "click"]);
// src/atoms/x-avatar/x-avatar.svelte
var _t = e.from_html("<img/>"), vt = e.from_html("<span> </span>"), yt = e.from_html("<span></span>"), bt = e.from_html("<div><!> <!></div>");
function xt(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "src", 3, void 0), i = e.prop(n, "alt", 3, void 0), a = e.prop(n, "text", 3, void 0), o = e.prop(n, "size", 3, "default"), s = e.prop(n, "bordered", 3, !1), c = e.prop(n, "status", 3, void 0), l = e.prop(n, "class", 3, ""), u = e.derived(() => b({
		size: o(),
		bordered: s(),
		status: c()
	}, l()).join(" ")), d = e.derived(() => S(a() || i()));
	var f = bt(), p = e.child(f), m = (t) => {
		var n = _t();
		e.template_effect(() => {
			e.set_attribute(n, "src", r()), e.set_attribute(n, "alt", i() || "Avatar");
		}), e.append(t, n);
	}, h = (t) => {
		var n = vt(), r = e.only_child(n, !0);
		e.template_effect(() => e.set_text(r, e.get(d))), e.append(t, n);
	}, g = (t) => {
		var r = e.comment(), i = e.first_child(r);
		e.snippet(i, () => n.children), e.append(t, r);
	};
	e.if(p, (t) => {
		r() ? t(m) : e.get(d) ? t(h, 1) : n.children && t(g, 2);
	});
	var _ = e.sibling(p, 2), v = (t) => {
		var n = yt();
		e.template_effect((t) => e.set_class(n, 1, t), [() => e.clsx(["x-avatar__status-dot", `x-avatar__status-dot--${c()}`].join(" "))]), e.append(t, n);
	};
	e.if(_, (e) => {
		c() && e(v);
	}), e.reset(f), e.template_effect(() => e.set_class(f, 1, e.clsx(e.get(u)))), e.append(t, f), e.pop();
}
// src/atoms/x-badge/x-badge.svelte
var St = e.from_html("<div class=\"x-badge-wrapper\"><!> <span><!></span></div>"), Ct = e.from_html("<span><!></span>");
function wt(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "content", 3, void 0), i = e.prop(n, "color", 3, "primary"), a = e.prop(n, "dot", 3, !1), o = e.prop(n, "inline", 3, !1), s = e.prop(n, "max", 3, 99), l = e.prop(n, "floating", 3, !0), u = e.prop(n, "class", 3, ""), d = e.derived(() => x(r(), s())), f = e.derived(() => c({
		dot: a(),
		inline: o(),
		floating: l(),
		color: i()
	}, u()).join(" "));
	var p = e.comment(), m = e.first_child(p), h = (t) => {
		var r = St(), i = e.child(r);
		e.snippet(i, () => n.children);
		var o = e.sibling(i, 2), s = e.child(o), c = (t) => {
			var n = e.text();
			e.template_effect(() => e.set_text(n, e.get(d))), e.append(t, n);
		};
		e.if(s, (e) => {
			a() || e(c);
		}), e.reset(o), e.reset(r), e.template_effect(() => e.set_class(o, 1, e.clsx(e.get(f)))), e.append(t, r);
	}, g = (t) => {
		var n = Ct(), r = e.child(n), i = (t) => {
			var n = e.text();
			e.template_effect(() => e.set_text(n, e.get(d))), e.append(t, n);
		};
		e.if(r, (e) => {
			a() || e(i);
		}), e.reset(n), e.template_effect(() => e.set_class(n, 1, e.clsx(e.get(f)))), e.append(t, n);
	};
	e.if(m, (e) => {
		n.children ? e(h) : e(g, -1);
	}), e.append(t, p), e.pop();
}
// src/atoms/x-checkbox/x-checkbox.svelte
var Tt = e.from_svg("<svg width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"20 6 9 17 4 12\"></polyline></svg>"), Et = e.from_html("<span class=\"x-checkbox__label\"> </span>"), Dt = e.from_html("<div role=\"checkbox\"><span class=\"x-checkbox__box\"><!></span> <!></div>");
function Ot(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "modelValue", 15, !1), i = e.prop(n, "label", 3, void 0), a = e.prop(n, "disabled", 3, !1), o = e.prop(n, "class", 3, ""), s = e.derived(() => ue({ disabled: a() }, r(), o()).join(" ")), c = () => {
		a() || (r(!r()), n.onchange?.(r()));
	};
	var l = Dt(), u = e.child(l), d = e.child(u), f = (t) => {
		var n = Tt();
		e.append(t, n);
	};
	e.if(d, (e) => {
		r() && e(f);
	}), e.reset(u);
	var p = e.sibling(u, 2), m = (t) => {
		var n = Et(), r = e.only_child(n, !0);
		e.template_effect(() => e.set_text(r, i())), e.append(t, n);
	}, h = (t) => {
		var r = e.comment(), i = e.first_child(r);
		e.snippet(i, () => n.children), e.append(t, r);
	};
	e.if(p, (e) => {
		i() ? e(m) : n.children && e(h, 1);
	}), e.reset(l), e.template_effect(() => {
		e.set_class(l, 1, e.clsx(e.get(s))), e.set_attribute(l, "aria-checked", r()), e.set_attribute(l, "tabindex", a() ? -1 : 0);
	}), e.delegated("click", l, c), e.delegated("keydown", l, (e) => {
		(e.key === " " || e.key === "Enter") && (e.preventDefault(), c());
	}), e.append(t, l), e.pop();
}
e.delegate(["click", "keydown"]);
// src/atoms/x-switch/x-switch.svelte
var kt = e.from_html("<span class=\"x-switch__label\"> </span>"), At = e.from_html("<div role=\"switch\"><span class=\"x-switch__track\"><span class=\"x-switch__thumb\"></span></span> <!></div>");
function jt(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "modelValue", 15, !1), i = e.prop(n, "label", 3, void 0), a = e.prop(n, "disabled", 3, !1), o = e.prop(n, "class", 3, ""), s = e.derived(() => l({ disabled: a() }, r(), o()).join(" ")), c = () => {
		a() || (r(!r()), n.onchange?.(r()));
	};
	var u = At(), d = e.sibling(e.child(u), 2), f = (t) => {
		var n = kt(), r = e.only_child(n, !0);
		e.template_effect(() => e.set_text(r, i())), e.append(t, n);
	}, p = (t) => {
		var r = e.comment(), i = e.first_child(r);
		e.snippet(i, () => n.children), e.append(t, r);
	};
	e.if(d, (e) => {
		i() ? e(f) : n.children && e(p, 1);
	}), e.reset(u), e.template_effect(() => {
		e.set_class(u, 1, e.clsx(e.get(s))), e.set_attribute(u, "aria-checked", r()), e.set_attribute(u, "tabindex", a() ? -1 : 0);
	}), e.delegated("click", u, c), e.delegated("keydown", u, (e) => {
		(e.key === " " || e.key === "Enter") && (e.preventDefault(), c());
	}), e.append(t, u), e.pop();
}
e.delegate(["click", "keydown"]);
// src/atoms/x-divider/x-divider.svelte
var Mt = e.from_html("<hr/>");
function Nt(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "vertical", 3, !1), i = e.prop(n, "inset", 3, !1), a = e.prop(n, "class", 3, ""), s = e.derived(() => o({
		vertical: r(),
		inset: i()
	}, a()).join(" "));
	var c = Mt();
	e.template_effect(() => {
		e.set_class(c, 1, e.clsx(e.get(s))), e.set_attribute(c, "aria-orientation", r() ? "vertical" : "horizontal");
	}), e.append(t, c), e.pop();
}
// src/atoms/x-skeleton/x-skeleton.svelte
var Pt = e.from_html("<div></div>");
function Ft(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "shape", 3, "rounded"), i = e.prop(n, "animation", 3, "shimmer"), a = e.prop(n, "width", 3, "100%"), o = e.prop(n, "height", 3, "1rem"), s = e.prop(n, "delay", 3, "0s"), c = e.prop(n, "class", 3, ""), l = e.derived(() => v({
		shape: r(),
		animation: i()
	}, c()).join(" ")), u = e.derived(() => y(a())), d = e.derived(() => y(o()));
	var f = Pt();
	let p;
	e.template_effect(() => {
		e.set_class(f, 1, e.clsx(e.get(l))), p = e.set_style(f, "", p, {
			"--x-skeleton-width": e.get(u),
			"--x-skeleton-height": e.get(d),
			"--x-skeleton-delay": s()
		});
	}), e.append(t, f), e.pop();
}
// src/atoms/x-alert/x-alert.svelte
var It = e.from_html("<div class=\"x-alert__icon\"><!></div>"), Lt = e.from_html("<div class=\"x-alert__title\"><!></div>"), Rt = e.from_html("<div class=\"x-alert__title\"> </div>"), zt = e.from_html("<div class=\"x-alert__text\"> </div>"), Bt = e.from_html("<div class=\"x-alert__text\"><!></div>"), Vt = e.from_html("<button type=\"button\" class=\"x-alert__close\" aria-label=\"Close alert\">&times;</button>"), Ht = e.from_html("<div role=\"alert\"><!> <div class=\"x-alert__content\"><!> <!></div> <!></div>");
function Ut(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "type", 3, "info"), i = e.prop(n, "title", 3, void 0), a = e.prop(n, "text", 3, void 0), o = e.prop(n, "closable", 3, !1), c = e.prop(n, "variant", 3, void 0), l = e.prop(n, "class", 3, ""), u = e.derived(() => s({
		type: r(),
		variant: c()
	}, l()).join(" "));
	var d = Ht(), f = e.child(d), p = (t) => {
		var r = It(), i = e.child(r);
		e.snippet(i, () => n.icon), e.reset(r), e.append(t, r);
	};
	e.if(f, (e) => {
		n.icon && e(p);
	});
	var m = e.sibling(f, 2), h = e.child(m), g = (t) => {
		var r = Lt(), i = e.child(r);
		e.snippet(i, () => n.titleSnippet), e.reset(r), e.append(t, r);
	}, _ = (t) => {
		var n = Rt(), r = e.only_child(n, !0);
		e.template_effect(() => e.set_text(r, i())), e.append(t, n);
	};
	e.if(h, (e) => {
		n.titleSnippet ? e(g) : i() && e(_, 1);
	});
	var v = e.sibling(h, 2), y = (t) => {
		var n = zt(), r = e.only_child(n, !0);
		e.template_effect(() => e.set_text(r, a())), e.append(t, n);
	}, b = (t) => {
		var r = Bt(), i = e.child(r);
		e.snippet(i, () => n.children), e.reset(r), e.append(t, r);
	};
	e.if(v, (e) => {
		a() ? e(y) : n.children && e(b, 1);
	}), e.reset(m);
	var x = e.sibling(m, 2), S = (t) => {
		var r = Vt();
		e.delegated("click", r, function(...e) {
			n.onclose?.apply(this, e);
		}), e.append(t, r);
	};
	e.if(x, (e) => {
		o() && e(S);
	}), e.reset(d), e.template_effect(() => e.set_class(d, 1, e.clsx(e.get(u)))), e.append(t, d), e.pop();
}
e.delegate(["click"]);
// src/atoms/x-progress-linear/x-progress-linear.svelte
var Wt = e.from_html("<div role=\"progressbar\"><div class=\"x-progress-linear__bar\"></div></div>");
function q(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "modelValue", 3, 0), i = e.prop(n, "indeterminate", 3, !1), a = e.prop(n, "height", 3, 4), o = e.prop(n, "rounded", 3, !0), s = e.prop(n, "striped", 3, !1), c = e.prop(n, "class", 3, ""), l = e.derived(() => h(r())), u = e.derived(() => _e({
		indeterminate: i(),
		rounded: o(),
		striped: s()
	}, c()).join(" ")), d = e.derived(() => typeof a() == "number" ? `${a()}px` : a());
	var f = Wt();
	e.set_attribute(f, "aria-valuemin", 0), e.set_attribute(f, "aria-valuemax", 100);
	let p;
	var m = e.child(f);
	let g;
	e.reset(f), e.template_effect(() => {
		e.set_class(f, 1, e.clsx(e.get(u))), e.set_attribute(f, "aria-valuenow", i() ? void 0 : e.get(l)), p = e.set_style(f, "", p, { height: e.get(d) }), g = e.set_style(m, "", g, { width: i() ? void 0 : `${e.get(l)}%` });
	}), e.append(t, f), e.pop();
}
// src/atoms/x-tooltip/x-tooltip.svelte
var Gt = e.from_html("<div class=\"x-tooltip-wrapper\"><!> <div role=\"tooltip\"><!></div></div>");
function Kt(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "text", 3, void 0), i = e.prop(n, "location", 3, "top"), a = e.prop(n, "disabled", 3, !1), o = e.prop(n, "class", 3, ""), s = e.derived(() => u({ location: i() }, o()).join(" "));
	var c = e.comment(), l = e.first_child(c), d = (t) => {
		var r = e.comment(), i = e.first_child(r), a = (t) => {
			var r = e.comment(), i = e.first_child(r);
			e.snippet(i, () => n.children), e.append(t, r);
		};
		e.if(i, (e) => {
			n.children && e(a);
		}), e.append(t, r);
	}, f = (t) => {
		var i = Gt(), a = e.child(i), o = (t) => {
			var r = e.comment(), i = e.first_child(r);
			e.snippet(i, () => n.children), e.append(t, r);
		};
		e.if(a, (e) => {
			n.children && e(o);
		});
		var c = e.sibling(a, 2), l = e.child(c), u = (t) => {
			var r = e.comment(), i = e.first_child(r);
			e.snippet(i, () => n.tooltip), e.append(t, r);
		}, d = (t) => {
			var n = e.text();
			e.template_effect(() => e.set_text(n, r())), e.append(t, n);
		};
		e.if(l, (e) => {
			n.tooltip ? e(u) : e(d, -1);
		}), e.reset(c), e.reset(i), e.template_effect(() => e.set_class(c, 1, e.clsx(e.get(s)))), e.append(t, i);
	};
	e.if(l, (e) => {
		a() ? e(d) : e(f, -1);
	}), e.append(t, c), e.pop();
}
// src/atoms/x-list/x-list.svelte
var qt = e.from_html("<div><!></div>");
function Jt(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "density", 3, "default"), i = e.prop(n, "lines", 3, "one"), o = e.prop(n, "nav", 3, !1), s = e.prop(n, "color", 3, void 0), c = e.prop(n, "variant", 3, void 0), l = e.prop(n, "disabled", 3, !1), u = e.prop(n, "class", 3, ""), d = e.derived(() => a({
		density: r(),
		lines: i(),
		nav: o(),
		color: s(),
		variant: c(),
		disabled: l()
	}, u()).join(" "));
	var f = qt(), p = e.child(f), m = (t) => {
		var r = e.comment(), i = e.first_child(r);
		e.snippet(i, () => n.children), e.append(t, r);
	};
	e.if(p, (e) => {
		n.children && e(m);
	}), e.reset(f), e.template_effect(() => e.set_class(f, 1, e.clsx(e.get(d)))), e.append(t, f), e.pop();
}
// src/atoms/x-list-item/x-list-item.svelte
var Yt = e.from_html("<div class=\"x-list-item__prepend\"><!></div>"), Xt = e.from_html("<div class=\"x-list-item__title\"> </div>"), Zt = e.from_html("<div class=\"x-list-item__subtitle\"> </div>"), Qt = e.from_html("<div class=\"x-list-item__append\"><!></div>"), $t = e.from_html("<div><!> <div class=\"x-list-item__content\"><!> <!> <!></div> <!></div>");
function en(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "title", 3, void 0), i = e.prop(n, "subtitle", 3, void 0), a = e.prop(n, "value", 3, void 0), o = e.prop(n, "active", 3, !1), s = e.prop(n, "disabled", 3, !1), c = e.prop(n, "color", 3, void 0), l = e.prop(n, "density", 3, void 0), u = e.prop(n, "lines", 3, void 0), d = e.prop(n, "variant", 3, void 0), p = e.prop(n, "rounded", 3, void 0), m = e.prop(n, "ripple", 3, !0), h = e.prop(n, "class", 3, ""), g = e.derived(() => f({
		title: r(),
		subtitle: i(),
		value: a(),
		active: o(),
		disabled: s(),
		color: c(),
		density: l(),
		lines: u(),
		variant: d(),
		rounded: p(),
		ripple: m()
	}, h()).join(" "));
	var _ = $t(), v = e.child(_), y = (t) => {
		var r = Yt(), i = e.child(r);
		e.snippet(i, () => n.prepend), e.reset(r), e.append(t, r);
	};
	e.if(v, (e) => {
		n.prepend && e(y);
	});
	var b = e.sibling(v, 2), x = e.child(b), S = (t) => {
		var n = Xt(), i = e.only_child(n, !0);
		e.template_effect(() => e.set_text(i, r())), e.append(t, n);
	};
	e.if(x, (e) => {
		r() && e(S);
	});
	var C = e.sibling(x, 2), w = (t) => {
		var n = Zt(), r = e.only_child(n, !0);
		e.template_effect(() => e.set_text(r, i())), e.append(t, n);
	};
	e.if(C, (e) => {
		i() && e(w);
	});
	var T = e.sibling(C, 2), E = (t) => {
		var r = e.comment(), i = e.first_child(r);
		e.snippet(i, () => n.children), e.append(t, r);
	};
	e.if(T, (e) => {
		n.children && e(E);
	}), e.reset(b);
	var D = e.sibling(b, 2), O = (t) => {
		var r = Qt(), i = e.child(r);
		e.snippet(i, () => n.append), e.reset(r), e.append(t, r);
	};
	e.if(D, (e) => {
		n.append && e(O);
	}), e.reset(_), e.template_effect(() => e.set_class(_, 1, e.clsx(e.get(g)))), e.append(t, _), e.pop();
}
// src/atoms/x-text/x-text.svelte
var tn = {
	hash: "svelte-1h4bff7",
	code: ":root {--x-tone-primary: rgb(var(--v-theme-primary, 98, 201, 255));--x-tone-secondary: rgb(var(--v-theme-secondary, 56, 189, 248));--x-tone-success: rgb(var(--v-theme-success, 16, 185, 129));--x-tone-warning: rgb(var(--v-theme-warning, 245, 158, 11));--x-tone-error: rgb(var(--v-theme-error, 239, 68, 68));--x-tone-info: rgb(var(--v-theme-info, 56, 189, 248));--x-tone-pink: rgb(var(--v-theme-pink, 244, 114, 182));--x-tone-lime: rgb(var(--v-theme-lime, 163, 230, 53));--x-tone-sky: rgb(var(--v-theme-sky, 56, 189, 248));--x-tone-purple: rgb(var(--v-theme-purple, 167, 139, 250));--x-tone-slate: rgb(var(--v-theme-slate, 148, 163, 184));--x-tone-muted: rgb(var(--v-theme-muted, 100, 116, 139));--x-space-none: 0;--x-space-xs: 4px;--x-space-sm: 8px;--x-space-md: 12px;--x-space-lg: 16px;--x-space-xl: 24px;}:root,\n.v-theme--dark.svelte-1h4bff7 {--x-glass-bg: rgba(var(--v-theme-surface, 11, 19, 41), 0.75);--x-glass-bg-subtle: rgba(var(--v-theme-surface, 11, 19, 41), 0.5);--x-glass-bg-elevated: rgba(var(--v-theme-surface-bright, 17, 28, 58), 0.85);--x-glass-border: rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-glass-border-hover: rgba(var(--v-theme-primary, 98, 201, 255), 0.35);--x-glass-border-focus: rgba(var(--v-theme-primary, 98, 201, 255), 0.6);--x-glass-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);--x-glass-glow: 0 0 15px rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-text-contrast: rgb(var(--v-theme-on-surface, 248, 250, 252));}.v-theme--light.svelte-1h4bff7 {--x-glass-bg: rgba(255, 255, 255, 0.88);--x-glass-bg-subtle: rgba(255, 255, 255, 0.65);--x-glass-bg-elevated: rgba(255, 255, 255, 0.98);--x-glass-border: rgba(var(--v-theme-on-surface, 15, 23, 42), 0.08);--x-glass-border-hover: rgba(var(--v-theme-primary, 2, 132, 199), 0.35);--x-glass-border-focus: rgba(var(--v-theme-primary, 2, 132, 199), 0.6);--x-glass-shadow: 0 4px 15px rgba(0, 0, 0, 0.04);--x-glass-glow: 0 0 10px rgba(var(--v-theme-primary, 2, 132, 199), 0.1);--x-text-contrast: rgb(var(--v-theme-on-surface, 15, 23, 42));}.x-text.svelte-1h4bff7 {margin:0;color:inherit;font-family:inherit;line-height:1.5;}.x-text--display.svelte-1h4bff7 {font-size:2.25rem;line-height:1.15;font-weight:700;letter-spacing:-0.02em;}.x-text--title.svelte-1h4bff7 {font-size:1.375rem;line-height:1.25;font-weight:600;}.x-text--subtitle.svelte-1h4bff7 {font-size:1.0625rem;line-height:1.35;font-weight:500;}.x-text--body.svelte-1h4bff7 {font-size:0.9375rem;}.x-text--caption.svelte-1h4bff7 {font-size:0.8125rem;opacity:0.8;}.x-text--overline.svelte-1h4bff7 {font-size:0.6875rem;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;}.x-text--code.svelte-1h4bff7 {font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:0.875em;}.x-text--weight-regular.svelte-1h4bff7 {font-weight:400;}.x-text--weight-medium.svelte-1h4bff7 {font-weight:500;}.x-text--weight-semibold.svelte-1h4bff7 {font-weight:600;}.x-text--weight-bold.svelte-1h4bff7 {font-weight:700;}.x-text--align-start.svelte-1h4bff7 {text-align:start;}.x-text--align-center.svelte-1h4bff7 {text-align:center;}.x-text--align-end.svelte-1h4bff7 {text-align:end;}.x-text--truncate.svelte-1h4bff7 {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.x-tone--primary.svelte-1h4bff7 {color:var(--x-tone-primary);}.x-tone--secondary.svelte-1h4bff7 {color:var(--x-tone-secondary);}.x-tone--success.svelte-1h4bff7 {color:var(--x-tone-success);}.x-tone--warning.svelte-1h4bff7 {color:var(--x-tone-warning);}.x-tone--error.svelte-1h4bff7 {color:var(--x-tone-error);}.x-tone--info.svelte-1h4bff7 {color:var(--x-tone-info);}.x-tone--pink.svelte-1h4bff7 {color:var(--x-tone-pink);}.x-tone--lime.svelte-1h4bff7 {color:var(--x-tone-lime);}.x-tone--sky.svelte-1h4bff7 {color:var(--x-tone-sky);}.x-tone--purple.svelte-1h4bff7 {color:var(--x-tone-purple);}.x-tone--slate.svelte-1h4bff7 {color:var(--x-tone-slate);}.x-tone--muted.svelte-1h4bff7 {color:var(--x-tone-muted);}"
};
function nn(t, n) {
	e.push(n, !0), e.append_styles(t, tn);
	let r = e.prop(n, "tag", 3, void 0), i = e.prop(n, "variant", 3, "body"), a = e.prop(n, "tone", 3, void 0), o = e.prop(n, "weight", 3, void 0), s = e.prop(n, "align", 3, void 0), c = e.prop(n, "truncate", 3, !1), l = e.prop(n, "class", 3, ""), u = e.derived(() => d({
		tag: r(),
		variant: i()
	})), f = e.derived(() => re({
		variant: i(),
		tone: a(),
		weight: o(),
		align: s(),
		truncate: c()
	}, l()).join(" "));
	var p = e.comment(), m = e.first_child(p);
	e.element(m, () => e.get(u), !1, (t, r) => {
		e.attribute_effect(t, () => ({ class: e.get(f) }), void 0, void 0, void 0, "svelte-1h4bff7");
		var i = e.comment(), a = e.first_child(i);
		e.snippet(a, () => n.children ?? e.noop), e.append(r, i);
	}), e.append(t, p), e.pop();
}
// src/atoms/x-stack/x-stack.svelte
var rn = {
	hash: "svelte-tj0tbh",
	code: ".x-stack.svelte-tj0tbh {display:flex;min-width:0;margin:0;padding:0;}.x-stack--row.svelte-tj0tbh {flex-direction:row;}.x-stack--column.svelte-tj0tbh {flex-direction:column;}.x-stack--wrap.svelte-tj0tbh {flex-wrap:wrap;}.x-stack--gap-none.svelte-tj0tbh {gap:var(--x-space-none, 0);}.x-stack--gap-xs.svelte-tj0tbh {gap:var(--x-space-xs, 4px);}.x-stack--gap-sm.svelte-tj0tbh {gap:var(--x-space-sm, 8px);}.x-stack--gap-md.svelte-tj0tbh {gap:var(--x-space-md, 12px);}.x-stack--gap-lg.svelte-tj0tbh {gap:var(--x-space-lg, 16px);}.x-stack--gap-xl.svelte-tj0tbh {gap:var(--x-space-xl, 24px);}.x-stack--justify-start.svelte-tj0tbh {justify-content:flex-start;}.x-stack--justify-center.svelte-tj0tbh {justify-content:center;}.x-stack--justify-end.svelte-tj0tbh {justify-content:flex-end;}.x-stack--justify-between.svelte-tj0tbh {justify-content:space-between;}.x-stack--justify-around.svelte-tj0tbh {justify-content:space-around;}.x-stack--justify-evenly.svelte-tj0tbh {justify-content:space-evenly;}.x-stack--align-start.svelte-tj0tbh {align-items:flex-start;}.x-stack--align-center.svelte-tj0tbh {align-items:center;}.x-stack--align-end.svelte-tj0tbh {align-items:flex-end;}.x-stack--align-stretch.svelte-tj0tbh {align-items:stretch;}.x-stack--align-baseline.svelte-tj0tbh {align-items:baseline;}"
};
function an(t, r) {
	e.push(r, !0), e.append_styles(t, rn);
	let i = e.prop(r, "direction", 3, "column"), a = e.prop(r, "gap", 3, "md"), o = e.prop(r, "align", 3, void 0), s = e.prop(r, "justify", 3, void 0), c = e.prop(r, "wrap", 3, !1), l = e.prop(r, "tag", 3, "div"), u = e.prop(r, "class", 3, ""), d = e.derived(() => n({
		direction: i(),
		gap: a(),
		align: o(),
		justify: s(),
		wrap: c()
	}, u()).join(" "));
	var f = e.comment(), p = e.first_child(f);
	e.element(p, l, !1, (t, n) => {
		e.attribute_effect(t, () => ({ class: e.get(d) }), void 0, void 0, void 0, "svelte-tj0tbh");
		var i = e.comment(), a = e.first_child(i);
		e.snippet(a, () => r.children ?? e.noop), e.append(n, i);
	}), e.append(t, f), e.pop();
}
// src/atoms/x-grid/x-grid.svelte
var on = {
	hash: "svelte-u07wj9",
	code: ".x-grid.svelte-u07wj9 {display:grid;min-width:0;margin:0;padding:0;}.x-grid--auto-fill.svelte-u07wj9 {grid-template-columns:repeat(auto-fill, minmax(min(var(--x-grid-min, 200px), 100%), 1fr));}.x-grid--cols-1.svelte-u07wj9 {grid-template-columns:repeat(1, minmax(0, 1fr));}.x-grid--cols-2.svelte-u07wj9 {grid-template-columns:repeat(2, minmax(0, 1fr));}.x-grid--cols-3.svelte-u07wj9 {grid-template-columns:repeat(3, minmax(0, 1fr));}.x-grid--cols-4.svelte-u07wj9 {grid-template-columns:repeat(4, minmax(0, 1fr));}.x-grid--cols-5.svelte-u07wj9 {grid-template-columns:repeat(5, minmax(0, 1fr));}.x-grid--cols-6.svelte-u07wj9 {grid-template-columns:repeat(6, minmax(0, 1fr));}.x-grid--cols-7.svelte-u07wj9 {grid-template-columns:repeat(7, minmax(0, 1fr));}.x-grid--cols-8.svelte-u07wj9 {grid-template-columns:repeat(8, minmax(0, 1fr));}.x-grid--cols-9.svelte-u07wj9 {grid-template-columns:repeat(9, minmax(0, 1fr));}.x-grid--cols-10.svelte-u07wj9 {grid-template-columns:repeat(10, minmax(0, 1fr));}.x-grid--cols-11.svelte-u07wj9 {grid-template-columns:repeat(11, minmax(0, 1fr));}.x-grid--cols-12.svelte-u07wj9 {grid-template-columns:repeat(12, minmax(0, 1fr));}.x-grid--gap-none.svelte-u07wj9 {gap:var(--x-space-none, 0);}.x-grid--gap-xs.svelte-u07wj9 {gap:var(--x-space-xs, 4px);}.x-grid--gap-sm.svelte-u07wj9 {gap:var(--x-space-sm, 8px);}.x-grid--gap-md.svelte-u07wj9 {gap:var(--x-space-md, 12px);}.x-grid--gap-lg.svelte-u07wj9 {gap:var(--x-space-lg, 16px);}.x-grid--gap-xl.svelte-u07wj9 {gap:var(--x-space-xl, 24px);}.x-grid--align-start.svelte-u07wj9 {align-items:start;}.x-grid--align-center.svelte-u07wj9 {align-items:center;}.x-grid--align-end.svelte-u07wj9 {align-items:end;}.x-grid--align-stretch.svelte-u07wj9 {align-items:stretch;}"
};
function sn(t, n) {
	e.push(n, !0), e.append_styles(t, on);
	let r = e.prop(n, "columns", 3, 1), i = e.prop(n, "minItemWidth", 3, void 0), a = e.prop(n, "gap", 3, "md"), o = e.prop(n, "align", 3, void 0), s = e.prop(n, "tag", 3, "div"), c = e.prop(n, "class", 3, ""), l = e.derived(() => p({
		columns: r(),
		minItemWidth: i(),
		gap: a(),
		align: o()
	}, c()).join(" ")), u = e.derived(() => B(ie({ minItemWidth: i() })));
	var d = e.comment(), f = e.first_child(d);
	e.element(f, s, !1, (t, r) => {
		e.attribute_effect(t, () => ({
			class: e.get(l),
			style: e.get(u)
		}), void 0, void 0, void 0, "svelte-u07wj9");
		var i = e.comment(), a = e.first_child(i);
		e.snippet(a, () => n.children ?? e.noop), e.append(r, i);
	}), e.append(t, d), e.pop();
}
// src/atoms/x-textarea/x-textarea.svelte
var cn = e.from_html("<span class=\"x-textarea__label svelte-1eqd095\"> </span>"), ln = e.from_html("<span class=\"x-textarea__counter svelte-1eqd095\"> </span>"), un = e.from_html("<label><!> <textarea class=\"x-textarea__native svelte-1eqd095\"></textarea> <!></label>"), dn = {
	hash: "svelte-1eqd095",
	code: ".x-textarea--native.svelte-1eqd095 {display:flex;flex-direction:column;gap:4px;}.x-textarea--native.svelte-1eqd095 .x-textarea__label:where(.svelte-1eqd095) {font-size:0.8125rem;opacity:0.8;}.x-textarea--native.svelte-1eqd095 .x-textarea__native:where(.svelte-1eqd095) {width:100%;min-height:3em;padding:8px 12px;border:1px solid var(--x-glass-border, rgba(98, 201, 255, 0.15));border-radius:10px;background:var(--x-glass-bg-subtle, rgba(11, 19, 41, 0.5));color:inherit;font:inherit;resize:vertical;}.x-textarea--native.x-textarea--focused.svelte-1eqd095 .x-textarea__native:where(.svelte-1eqd095) {border-color:var(--x-glass-border-focus, rgba(98, 201, 255, 0.6));outline:none;}.x-textarea--native.x-textarea--auto-grow.svelte-1eqd095 .x-textarea__native:where(.svelte-1eqd095) {field-sizing:content;resize:none;}.x-textarea--native.x-textarea--disabled.svelte-1eqd095 {opacity:0.5;}.x-textarea--native.svelte-1eqd095 .x-textarea__counter:where(.svelte-1eqd095) {align-self:flex-end;font-size:0.75rem;opacity:0.7;}"
};
function fn(t, n) {
	e.push(n, !0), e.append_styles(t, dn);
	let r = e.prop(n, "modelValue", 15, ""), a = e.prop(n, "label", 3, void 0), o = e.prop(n, "placeholder", 3, void 0), s = e.prop(n, "rows", 3, 3), c = e.prop(n, "autoGrow", 3, !1), l = e.prop(n, "disabled", 3, !1), u = e.prop(n, "readonly", 3, !1), d = e.prop(n, "maxlength", 3, void 0), f = e.prop(n, "class", 3, ""), p = e.state(!1), m = e.derived(() => _({
		disabled: l(),
		readonly: u(),
		autoGrow: c()
	}, e.get(p), `x-textarea--native ${f()}`.trim()).join(" ")), h = e.derived(() => i(r(), d()));
	var g = un(), v = e.child(g), y = (t) => {
		var n = cn(), r = e.only_child(n, !0);
		e.template_effect(() => e.set_text(r, a())), e.append(t, n);
	};
	e.if(v, (e) => {
		a() && e(y);
	});
	var b = e.sibling(v, 2);
	e.remove_textarea_child(b);
	var x = e.sibling(b, 2), S = (t) => {
		var n = ln(), r = e.only_child(n, !0);
		e.template_effect(() => e.set_text(r, e.get(h))), e.append(t, n);
	};
	e.if(x, (t) => {
		e.get(h) && t(S);
	}), e.reset(g), e.template_effect(() => {
		e.set_class(g, 1, e.clsx(e.get(m)), "svelte-1eqd095"), e.set_attribute(b, "rows", s()), e.set_attribute(b, "placeholder", o()), b.disabled = l(), b.readOnly = u(), e.set_attribute(b, "maxlength", d());
	}), e.delegated("input", b, function(...e) {
		n.oninput?.apply(this, e);
	}), e.event("focus", b, () => {
		e.set(p, !0);
	}), e.event("blur", b, () => {
		e.set(p, !1);
	}), e.bind_value(b, r), e.append(t, g), e.pop();
}
e.delegate(["input"]);
// src/atoms/x-nav-drawer/x-nav-drawer.svelte
var pn = e.from_html("<div class=\"x-nav-drawer__scrim svelte-137z9nv\" role=\"presentation\"></div>"), mn = e.from_html("<!> <nav><!> <div class=\"x-nav-drawer__content svelte-137z9nv\"><!></div> <!></nav>", 1), hn = {
	hash: "svelte-137z9nv",
	code: ".x-nav-drawer--native.svelte-137z9nv {display:flex;flex-direction:column;width:var(--x-nav-drawer-width, 256px);height:100%;overflow-y:auto;background:var(--x-glass-bg, rgba(11, 19, 41, 0.75));border-inline-end:1px solid var(--x-glass-border, rgba(98, 201, 255, 0.15));transition:width 0.2s ease;}.x-nav-drawer--native.x-nav-drawer--end.svelte-137z9nv {border-inline-end:none;border-inline-start:1px solid var(--x-glass-border, rgba(98, 201, 255, 0.15));}.x-nav-drawer--native.x-nav-drawer--temporary.svelte-137z9nv {position:fixed;inset-block:0;z-index:2000;}.x-nav-drawer--native.x-nav-drawer--temporary.x-nav-drawer--start.svelte-137z9nv {inset-inline-start:0;}.x-nav-drawer--native.x-nav-drawer--temporary.x-nav-drawer--end.svelte-137z9nv {inset-inline-end:0;}.x-nav-drawer--native.x-nav-drawer--closed.svelte-137z9nv {display:none;}.x-nav-drawer--native.x-nav-drawer--floating.svelte-137z9nv {border:none;}.x-nav-drawer--native.svelte-137z9nv .x-nav-drawer__content:where(.svelte-137z9nv) {flex:1 1 auto;}.x-nav-drawer__scrim.svelte-137z9nv {position:fixed;inset:0;z-index:1999;background:rgba(5, 8, 17, 0.5);}"
};
function gn(t, n) {
	e.push(n, !0), e.append_styles(t, hn);
	let i = e.prop(n, "modelValue", 15, !0), a = e.prop(n, "location", 3, "start"), o = e.prop(n, "rail", 3, !1), s = e.prop(n, "temporary", 3, !1), c = e.prop(n, "permanent", 3, !1), l = e.prop(n, "width", 3, 256), u = e.prop(n, "floating", 3, !1), d = e.prop(n, "class", 3, ""), f = e.derived(() => ({
		modelValue: i(),
		location: a(),
		rail: o(),
		temporary: s(),
		permanent: c(),
		width: l(),
		floating: u()
	})), p = e.derived(() => he(e.get(f), `x-nav-drawer--native ${d()}`.trim()).join(" ")), m = e.derived(() => B(g(e.get(f)))), h = e.derived(() => r(e.get(f)));
	var _ = mn(), v = e.first_child(_), y = (t) => {
		var n = pn();
		e.delegated("click", n, () => {
			i(!1);
		}), e.append(t, n);
	};
	e.if(v, (t) => {
		e.get(h) && t(y);
	});
	var b = e.sibling(v, 2), x = e.child(b);
	e.snippet(x, () => n.prepend ?? e.noop);
	var S = e.sibling(x, 2), C = e.child(S);
	e.snippet(C, () => n.children ?? e.noop), e.reset(S);
	var w = e.sibling(S, 2);
	e.snippet(w, () => n.append ?? e.noop), e.reset(b), e.template_effect(() => {
		e.set_class(b, 1, e.clsx(e.get(p)), "svelte-137z9nv"), e.set_style(b, e.get(m));
	}), e.append(t, _), e.pop();
}
e.delegate(["click"]);
// src/molecules/m-confirm-dialog/m-confirm-dialog.svelte
var _n = e.from_html("<div class=\"x-dialog\" role=\"dialog\" aria-modal=\"true\"><div class=\"x-dialog__surface\"><div class=\"m-confirm-dialog__body svelte-wjql4s\"><h3 class=\"m-confirm-dialog__title svelte-wjql4s\"> </h3> <p class=\"m-confirm-dialog__message svelte-wjql4s\"> </p></div> <div class=\"x-dialog__actions\"><!> <!></div></div></div>"), vn = {
	hash: "svelte-wjql4s",
	code: ":root {--x-tone-primary: rgb(var(--v-theme-primary, 98, 201, 255));--x-tone-secondary: rgb(var(--v-theme-secondary, 56, 189, 248));--x-tone-success: rgb(var(--v-theme-success, 16, 185, 129));--x-tone-warning: rgb(var(--v-theme-warning, 245, 158, 11));--x-tone-error: rgb(var(--v-theme-error, 239, 68, 68));--x-tone-info: rgb(var(--v-theme-info, 56, 189, 248));--x-tone-pink: rgb(var(--v-theme-pink, 244, 114, 182));--x-tone-lime: rgb(var(--v-theme-lime, 163, 230, 53));--x-tone-sky: rgb(var(--v-theme-sky, 56, 189, 248));--x-tone-purple: rgb(var(--v-theme-purple, 167, 139, 250));--x-tone-slate: rgb(var(--v-theme-slate, 148, 163, 184));--x-tone-muted: rgb(var(--v-theme-muted, 100, 116, 139));--x-space-none: 0;--x-space-xs: 4px;--x-space-sm: 8px;--x-space-md: 12px;--x-space-lg: 16px;--x-space-xl: 24px;}:root {--x-glass-bg: rgba(var(--v-theme-surface, 11, 19, 41), 0.75);--x-glass-bg-subtle: rgba(var(--v-theme-surface, 11, 19, 41), 0.5);--x-glass-bg-elevated: rgba(var(--v-theme-surface-bright, 17, 28, 58), 0.85);--x-glass-border: rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-glass-border-hover: rgba(var(--v-theme-primary, 98, 201, 255), 0.35);--x-glass-border-focus: rgba(var(--v-theme-primary, 98, 201, 255), 0.6);--x-glass-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);--x-glass-glow: 0 0 15px rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-text-contrast: rgb(var(--v-theme-on-surface, 248, 250, 252));}.m-confirm-dialog__body.svelte-wjql4s {padding:24px;}.m-confirm-dialog__title.svelte-wjql4s {font-size:1.15rem;font-weight:600;color:#f8fafc;margin-bottom:8px;}.m-confirm-dialog__message.svelte-wjql4s {font-size:0.95rem;color:#94a3b8;line-height:1.5;}"
};
function yn(t, n) {
	e.push(n, !0), e.append_styles(t, vn);
	let r = e.prop(n, "modelValue", 15, !1), i = e.prop(n, "title", 3, "Confirm Action"), a = e.prop(n, "message", 3, "Are you sure you want to proceed?"), o = e.prop(n, "confirmText", 3, "Confirm"), s = e.prop(n, "cancelText", 3, "Cancel"), c = e.prop(n, "confirmColor", 3, "primary"), l = e.prop(n, "loading", 3, !1), u = e.derived(() => T({
		confirmText: o(),
		cancelText: s(),
		confirmColor: c()
	})), d = () => {
		r(!1), n.oncancel?.();
	}, f = () => {
		n.onconfirm?.();
	};
	var p = e.comment(), m = e.first_child(p), h = (t) => {
		var n = _n(), r = e.child(n), o = e.child(r), s = e.child(o), c = e.only_child(s, !0), p = e.sibling(s, 2), m = e.only_child(p, !0);
		e.reset(o);
		var h = e.sibling(o, 2), g = e.child(h);
		H(g, {
			variant: "text",
			get disabled() {
				return l();
			},
			onclick: d,
			children: (t) => {
				e.next();
				var n = e.text();
				e.template_effect(() => e.set_text(n, e.get(u).cancelText)), e.append(t, n);
			},
			$$slots: { default: !0 }
		}), H(e.sibling(g, 2), {
			variant: "elevated",
			get color() {
				return e.get(u).confirmColor;
			},
			get loading() {
				return l();
			},
			onclick: f,
			children: (t) => {
				e.next();
				var n = e.text();
				e.template_effect(() => e.set_text(n, e.get(u).confirmText)), e.append(t, n);
			},
			$$slots: { default: !0 }
		}), e.reset(h), e.reset(r), e.reset(n), e.template_effect(() => {
			e.set_text(c, i()), e.set_text(m, a());
		}), e.append(t, n);
	};
	e.if(m, (e) => {
		r() && e(h);
	}), e.append(t, p), e.pop();
}
// src/molecules/m-kpi-tile/m-kpi-tile.svelte
var bn = e.from_html("<span class=\"m-kpi-tile__icon\"> </span>"), xn = e.from_html("<span> </span>"), Sn = e.from_html("<span class=\"m-kpi-tile__subtext\"> </span>"), Cn = e.from_html("<div class=\"m-kpi-tile__footer svelte-s77j7w\"><!> <!></div>"), wn = e.from_html("<div class=\"m-kpi-tile svelte-s77j7w\"><div class=\"m-kpi-tile__header svelte-s77j7w\"><span class=\"m-kpi-tile__label svelte-s77j7w\"> </span> <!></div> <div class=\"m-kpi-tile__value svelte-s77j7w\"> </div> <!></div>"), Tn = {
	hash: "svelte-s77j7w",
	code: ":root {--x-tone-primary: rgb(var(--v-theme-primary, 98, 201, 255));--x-tone-secondary: rgb(var(--v-theme-secondary, 56, 189, 248));--x-tone-success: rgb(var(--v-theme-success, 16, 185, 129));--x-tone-warning: rgb(var(--v-theme-warning, 245, 158, 11));--x-tone-error: rgb(var(--v-theme-error, 239, 68, 68));--x-tone-info: rgb(var(--v-theme-info, 56, 189, 248));--x-tone-pink: rgb(var(--v-theme-pink, 244, 114, 182));--x-tone-lime: rgb(var(--v-theme-lime, 163, 230, 53));--x-tone-sky: rgb(var(--v-theme-sky, 56, 189, 248));--x-tone-purple: rgb(var(--v-theme-purple, 167, 139, 250));--x-tone-slate: rgb(var(--v-theme-slate, 148, 163, 184));--x-tone-muted: rgb(var(--v-theme-muted, 100, 116, 139));--x-space-none: 0;--x-space-xs: 4px;--x-space-sm: 8px;--x-space-md: 12px;--x-space-lg: 16px;--x-space-xl: 24px;}:root,\n.v-theme--dark.svelte-s77j7w {--x-glass-bg: rgba(var(--v-theme-surface, 11, 19, 41), 0.75);--x-glass-bg-subtle: rgba(var(--v-theme-surface, 11, 19, 41), 0.5);--x-glass-bg-elevated: rgba(var(--v-theme-surface-bright, 17, 28, 58), 0.85);--x-glass-border: rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-glass-border-hover: rgba(var(--v-theme-primary, 98, 201, 255), 0.35);--x-glass-border-focus: rgba(var(--v-theme-primary, 98, 201, 255), 0.6);--x-glass-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);--x-glass-glow: 0 0 15px rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-text-contrast: rgb(var(--v-theme-on-surface, 248, 250, 252));}.v-theme--light.svelte-s77j7w {--x-glass-bg: rgba(255, 255, 255, 0.88);--x-glass-bg-subtle: rgba(255, 255, 255, 0.65);--x-glass-bg-elevated: rgba(255, 255, 255, 0.98);--x-glass-border: rgba(var(--v-theme-on-surface, 15, 23, 42), 0.08);--x-glass-border-hover: rgba(var(--v-theme-primary, 2, 132, 199), 0.35);--x-glass-border-focus: rgba(var(--v-theme-primary, 2, 132, 199), 0.6);--x-glass-shadow: 0 4px 15px rgba(0, 0, 0, 0.04);--x-glass-glow: 0 0 10px rgba(var(--v-theme-primary, 2, 132, 199), 0.1);--x-text-contrast: rgb(var(--v-theme-on-surface, 15, 23, 42));}.m-kpi-tile.svelte-s77j7w {padding:20px;display:flex;flex-direction:column;gap:8px;}.m-kpi-tile__header.svelte-s77j7w {display:flex;justify-content:space-between;align-items:center;}.m-kpi-tile__label.svelte-s77j7w {font-size:0.8rem;text-transform:uppercase;letter-spacing:0.05em;color:#64748b;font-weight:600;}.m-kpi-tile__value.svelte-s77j7w {font-family:\"JetBrains Mono\", monospace;font-size:1.75rem;font-weight:700;color:#f8fafc;line-height:1.2;}.m-kpi-tile__footer.svelte-s77j7w {display:flex;align-items:center;gap:8px;font-size:0.8rem;color:#94a3b8;}.m-kpi-tile__trend.svelte-s77j7w {font-family:\"JetBrains Mono\", monospace;font-weight:600;font-size:0.75rem;padding:2px 6px;border-radius:6px;}.m-kpi-tile__trend--up.svelte-s77j7w {color:#10b981;background:rgba(16, 185, 129, 0.15);}.m-kpi-tile__trend--down.svelte-s77j7w {color:#ef4444;background:rgba(239, 68, 68, 0.15);}.m-kpi-tile__trend--neutral.svelte-s77j7w {color:#64748b;background:rgba(148, 163, 184, 0.15);}"
};
function J(t, n) {
	e.push(n, !0), e.append_styles(t, Tn);
	let r = e.prop(n, "subtext", 3, void 0), i = e.prop(n, "trend", 3, void 0), a = e.prop(n, "trendValue", 3, void 0), o = e.prop(n, "icon", 3, void 0), s = e.derived(() => me(i())), c = e.derived(() => ge(i())), l = e.derived(() => !!(i() && a()));
	U(t, {
		variant: "glass",
		hover: !0,
		children: (t) => {
			var i = wn(), u = e.child(i), d = e.child(u), f = e.only_child(d, !0), p = e.sibling(d, 2), m = (t) => {
				var r = e.comment(), i = e.first_child(r);
				e.snippet(i, () => n.iconSnippet), e.append(t, r);
			}, h = (t) => {
				var n = bn(), r = e.only_child(n, !0);
				e.template_effect(() => e.set_text(r, o())), e.append(t, n);
			};
			e.if(p, (e) => {
				n.iconSnippet ? e(m) : o() && e(h, 1);
			}), e.reset(u);
			var g = e.sibling(u, 2), _ = e.only_child(g, !0), v = e.sibling(g, 2), y = (t) => {
				var n = Cn(), i = e.child(n), o = (t) => {
					var n = xn(), r = e.only_child(n);
					e.template_effect((t) => {
						e.set_class(n, 1, t, "svelte-s77j7w"), e.set_text(r, `${e.get(c) ?? ""}${a() ?? ""}`);
					}, [() => e.clsx(["m-kpi-tile__trend", e.get(s)].join(" "))]), e.append(t, n);
				};
				e.if(i, (t) => {
					e.get(l) && t(o);
				});
				var u = e.sibling(i, 2), d = (t) => {
					var n = Sn(), i = e.only_child(n, !0);
					e.template_effect(() => e.set_text(i, r())), e.append(t, n);
				};
				e.if(u, (e) => {
					r() && e(d);
				}), e.reset(n), e.append(t, n);
			};
			e.if(v, (t) => {
				(r() || e.get(l)) && t(y);
			}), e.reset(i), e.template_effect(() => {
				e.set_text(f, n.label), e.set_text(_, n.value);
			}), e.append(t, i);
		},
		$$slots: { default: !0 }
	}), e.pop();
}
// src/molecules/m-search-input/m-search-input.svelte
var En = e.from_html("<span class=\"m-search-input__icon svelte-195e8nk\">🔍</span>"), Dn = e.from_html("<div><!></div>"), On = {
	hash: "svelte-195e8nk",
	code: ":root {--x-tone-primary: rgb(var(--v-theme-primary, 98, 201, 255));--x-tone-secondary: rgb(var(--v-theme-secondary, 56, 189, 248));--x-tone-success: rgb(var(--v-theme-success, 16, 185, 129));--x-tone-warning: rgb(var(--v-theme-warning, 245, 158, 11));--x-tone-error: rgb(var(--v-theme-error, 239, 68, 68));--x-tone-info: rgb(var(--v-theme-info, 56, 189, 248));--x-tone-pink: rgb(var(--v-theme-pink, 244, 114, 182));--x-tone-lime: rgb(var(--v-theme-lime, 163, 230, 53));--x-tone-sky: rgb(var(--v-theme-sky, 56, 189, 248));--x-tone-purple: rgb(var(--v-theme-purple, 167, 139, 250));--x-tone-slate: rgb(var(--v-theme-slate, 148, 163, 184));--x-tone-muted: rgb(var(--v-theme-muted, 100, 116, 139));--x-space-none: 0;--x-space-xs: 4px;--x-space-sm: 8px;--x-space-md: 12px;--x-space-lg: 16px;--x-space-xl: 24px;}:root,\n.v-theme--dark.svelte-195e8nk {--x-glass-bg: rgba(var(--v-theme-surface, 11, 19, 41), 0.75);--x-glass-bg-subtle: rgba(var(--v-theme-surface, 11, 19, 41), 0.5);--x-glass-bg-elevated: rgba(var(--v-theme-surface-bright, 17, 28, 58), 0.85);--x-glass-border: rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-glass-border-hover: rgba(var(--v-theme-primary, 98, 201, 255), 0.35);--x-glass-border-focus: rgba(var(--v-theme-primary, 98, 201, 255), 0.6);--x-glass-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);--x-glass-glow: 0 0 15px rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-text-contrast: rgb(var(--v-theme-on-surface, 248, 250, 252));}.v-theme--light.svelte-195e8nk {--x-glass-bg: rgba(255, 255, 255, 0.88);--x-glass-bg-subtle: rgba(255, 255, 255, 0.65);--x-glass-bg-elevated: rgba(255, 255, 255, 0.98);--x-glass-border: rgba(var(--v-theme-on-surface, 15, 23, 42), 0.08);--x-glass-border-hover: rgba(var(--v-theme-primary, 2, 132, 199), 0.35);--x-glass-border-focus: rgba(var(--v-theme-primary, 2, 132, 199), 0.6);--x-glass-shadow: 0 4px 15px rgba(0, 0, 0, 0.04);--x-glass-glow: 0 0 10px rgba(var(--v-theme-primary, 2, 132, 199), 0.1);--x-text-contrast: rgb(var(--v-theme-on-surface, 15, 23, 42));}.m-search-input.svelte-195e8nk {position:relative;width:100%;max-width:420px;}.m-search-input__icon.svelte-195e8nk {display:inline-flex;align-items:center;justify-content:center;color:#64748b;font-size:0.9rem;padding-left:8px;}"
};
function kn(t, n) {
	e.push(n, !0), e.append_styles(t, On);
	let r = e.prop(n, "modelValue", 15, ""), i = e.prop(n, "placeholder", 3, "Search..."), a = e.prop(n, "debounceMs", 3, 250), o = e.prop(n, "disabled", 3, !1), s = e.prop(n, "clearable", 3, !0), c = e.prop(n, "class", 3, ""), l = N((e) => {
		n.onsearch?.(e);
	}, a());
	V(l.cancel);
	let u = (e) => {
		let t = e.target;
		r(t.value), l(t.value);
	}, d = () => {
		r(""), n.onclear?.(), n.onsearch?.("");
	};
	var f = Dn();
	K(e.child(f), {
		get placeholder() {
			return i();
		},
		get disabled() {
			return o();
		},
		get clearable() {
			return s();
		},
		oninput: u,
		onclear: d,
		get modelValue() {
			return r();
		},
		set modelValue(e) {
			r(e);
		},
		prependInner: (t) => {
			var n = En();
			e.append(t, n);
		},
		$$slots: { prependInner: !0 }
	}), e.reset(f), e.template_effect((t) => e.set_class(f, 1, t, "svelte-195e8nk"), [() => e.clsx(C({ disabled: o() }, c()).join(" "))]), e.append(t, f), e.pop();
}
// src/molecules/m-pagination/m-pagination.svelte
var An = e.from_html("<div class=\"m-pagination__info svelte-5t8q66\"> </div>"), jn = e.from_html("<div></div>"), Mn = e.from_html("<div class=\"m-pagination svelte-5t8q66\"><!> <div class=\"m-pagination__controls svelte-5t8q66\"><!> <!> <!></div></div>"), Nn = {
	hash: "svelte-5t8q66",
	code: ":root {--x-tone-primary: rgb(var(--v-theme-primary, 98, 201, 255));--x-tone-secondary: rgb(var(--v-theme-secondary, 56, 189, 248));--x-tone-success: rgb(var(--v-theme-success, 16, 185, 129));--x-tone-warning: rgb(var(--v-theme-warning, 245, 158, 11));--x-tone-error: rgb(var(--v-theme-error, 239, 68, 68));--x-tone-info: rgb(var(--v-theme-info, 56, 189, 248));--x-tone-pink: rgb(var(--v-theme-pink, 244, 114, 182));--x-tone-lime: rgb(var(--v-theme-lime, 163, 230, 53));--x-tone-sky: rgb(var(--v-theme-sky, 56, 189, 248));--x-tone-purple: rgb(var(--v-theme-purple, 167, 139, 250));--x-tone-slate: rgb(var(--v-theme-slate, 148, 163, 184));--x-tone-muted: rgb(var(--v-theme-muted, 100, 116, 139));--x-space-none: 0;--x-space-xs: 4px;--x-space-sm: 8px;--x-space-md: 12px;--x-space-lg: 16px;--x-space-xl: 24px;}:root {--x-glass-bg: rgba(var(--v-theme-surface, 11, 19, 41), 0.75);--x-glass-bg-subtle: rgba(var(--v-theme-surface, 11, 19, 41), 0.5);--x-glass-bg-elevated: rgba(var(--v-theme-surface-bright, 17, 28, 58), 0.85);--x-glass-border: rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-glass-border-hover: rgba(var(--v-theme-primary, 98, 201, 255), 0.35);--x-glass-border-focus: rgba(var(--v-theme-primary, 98, 201, 255), 0.6);--x-glass-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);--x-glass-glow: 0 0 15px rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-text-contrast: rgb(var(--v-theme-on-surface, 248, 250, 252));}.m-pagination.svelte-5t8q66 {display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;padding:12px 16px;font-family:\"JetBrains Mono\", monospace;}.m-pagination__info.svelte-5t8q66 {font-size:0.8rem;color:#64748b;}.m-pagination__controls.svelte-5t8q66 {display:flex;align-items:center;gap:6px;}"
};
function Pn(t, n) {
	e.push(n, !0), e.append_styles(t, Nn);
	let r = e.prop(n, "currentPage", 15, 1), i = e.prop(n, "pageSize", 3, 20), a = e.prop(n, "totalItems", 3, 0), o = e.prop(n, "maxVisiblePages", 3, 5), s = e.prop(n, "showRange", 3, !0), c = e.derived(() => k(r(), n.totalPages, o())), l = e.derived(() => oe(r(), i(), a())), u = e.derived(() => r() > 1), d = e.derived(() => r() < n.totalPages), f = (e) => {
		e >= 1 && e <= n.totalPages && e !== r() && (r(e), n.onpagechange?.(e));
	};
	var p = Mn(), m = e.child(p), h = (t) => {
		var n = An(), r = e.only_child(n);
		e.template_effect(() => e.set_text(r, `Showing ${e.get(l).start ?? ""} to ${e.get(l).end ?? ""} of ${e.get(l).total ?? ""} items`)), e.append(t, n);
	}, g = (t) => {
		var n = jn();
		e.append(t, n);
	};
	e.if(m, (e) => {
		s() && a() ? e(h) : e(g, -1);
	});
	var _ = e.sibling(m, 2), v = e.child(_);
	{
		let t = (t) => {
			e.next();
			var n = e.text("Prev");
			e.append(t, n);
		}, n = e.derived(() => !e.get(u));
		H(v, {
			variant: "glass",
			size: "small",
			get disabled() {
				return e.get(n);
			},
			onclick: () => f(r() - 1),
			children: t,
			$$slots: { default: !0 }
		});
	}
	var y = e.sibling(v, 2);
	e.each(y, 16, () => e.get(c), (e) => e, (t, n) => {
		{
			let i = (t) => {
				e.next();
				var r = e.text();
				e.template_effect(() => e.set_text(r, n)), e.append(t, r);
			}, a = e.derived(() => n === r() ? "elevated" : "glass"), o = e.derived(() => n === r() ? "m-pagination__btn m-pagination__btn--active" : "m-pagination__btn");
			H(t, {
				get variant() {
					return e.get(a);
				},
				size: "small",
				get class() {
					return e.get(o);
				},
				onclick: () => f(n),
				children: i,
				$$slots: { default: !0 }
			});
		}
	});
	var b = e.sibling(y, 2);
	{
		let t = (t) => {
			e.next();
			var n = e.text("Next");
			e.append(t, n);
		}, n = e.derived(() => !e.get(d));
		H(b, {
			variant: "glass",
			size: "small",
			get disabled() {
				return e.get(n);
			},
			onclick: () => f(r() + 1),
			children: t,
			$$slots: { default: !0 }
		});
	}
	e.reset(_), e.reset(p), e.append(t, p), e.pop();
}
// src/molecules/m-empty-state/m-empty-state.svelte
var Fn = e.from_html("<span> </span>"), In = e.from_html("<p class=\"m-empty-state__description svelte-1pkzlwk\"> </p>"), Y = e.from_html("<div class=\"m-empty-state__actions svelte-1pkzlwk\"><!></div>"), Ln = e.from_html("<div class=\"m-empty-state__icon-wrap svelte-1pkzlwk\"><!></div> <h3 class=\"m-empty-state__title svelte-1pkzlwk\"> </h3> <!> <!>", 1), Rn = {
	hash: "svelte-1pkzlwk",
	code: ":root {--x-tone-primary: rgb(var(--v-theme-primary, 98, 201, 255));--x-tone-secondary: rgb(var(--v-theme-secondary, 56, 189, 248));--x-tone-success: rgb(var(--v-theme-success, 16, 185, 129));--x-tone-warning: rgb(var(--v-theme-warning, 245, 158, 11));--x-tone-error: rgb(var(--v-theme-error, 239, 68, 68));--x-tone-info: rgb(var(--v-theme-info, 56, 189, 248));--x-tone-pink: rgb(var(--v-theme-pink, 244, 114, 182));--x-tone-lime: rgb(var(--v-theme-lime, 163, 230, 53));--x-tone-sky: rgb(var(--v-theme-sky, 56, 189, 248));--x-tone-purple: rgb(var(--v-theme-purple, 167, 139, 250));--x-tone-slate: rgb(var(--v-theme-slate, 148, 163, 184));--x-tone-muted: rgb(var(--v-theme-muted, 100, 116, 139));--x-space-none: 0;--x-space-xs: 4px;--x-space-sm: 8px;--x-space-md: 12px;--x-space-lg: 16px;--x-space-xl: 24px;}:root {--x-glass-bg: rgba(var(--v-theme-surface, 11, 19, 41), 0.75);--x-glass-bg-subtle: rgba(var(--v-theme-surface, 11, 19, 41), 0.5);--x-glass-bg-elevated: rgba(var(--v-theme-surface-bright, 17, 28, 58), 0.85);--x-glass-border: rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-glass-border-hover: rgba(var(--v-theme-primary, 98, 201, 255), 0.35);--x-glass-border-focus: rgba(var(--v-theme-primary, 98, 201, 255), 0.6);--x-glass-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);--x-glass-glow: 0 0 15px rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-text-contrast: rgb(var(--v-theme-on-surface, 248, 250, 252));}.m-empty-state__icon-wrap.svelte-1pkzlwk {display:inline-flex;align-items:center;justify-content:center;width:64px;height:64px;border-radius:50%;background:rgba(17, 28, 58, 0.85);border:1px solid rgba(98, 201, 255, 0.12);font-size:2rem;margin-bottom:16px;color:#62c9ff;box-shadow:0 0 20px rgba(98, 201, 255, 0.08);}.m-empty-state__title.svelte-1pkzlwk {font-size:1.25rem;font-weight:600;color:#f8fafc;margin-bottom:8px;}.m-empty-state__description.svelte-1pkzlwk {font-size:0.9rem;color:#94a3b8;max-width:440px;line-height:1.5;margin-bottom:24px;}.m-empty-state__actions.svelte-1pkzlwk {display:flex;align-items:center;gap:12px;}"
};
function zn(t, n) {
	e.append_styles(t, Rn);
	let r = e.prop(n, "description", 3, void 0), i = e.prop(n, "icon", 3, "✨"), a = e.prop(n, "actionText", 3, void 0);
	U(t, {
		variant: "glass",
		class: "m-empty-state",
		children: (t) => {
			var o = Ln(), s = e.first_child(o), c = e.child(s), l = (t) => {
				var r = e.comment(), i = e.first_child(r);
				e.snippet(i, () => n.iconSnippet), e.append(t, r);
			}, u = (t) => {
				var n = Fn(), r = e.only_child(n, !0);
				e.template_effect(() => e.set_text(r, i())), e.append(t, n);
			};
			e.if(c, (e) => {
				n.iconSnippet ? e(l) : e(u, -1);
			}), e.reset(s);
			var d = e.sibling(s, 2), f = e.only_child(d, !0), p = e.sibling(d, 2), m = (t) => {
				var n = In(), i = e.only_child(n, !0);
				e.template_effect(() => e.set_text(i, r())), e.append(t, n);
			};
			e.if(p, (e) => {
				r() && e(m);
			});
			var h = e.sibling(p, 2), g = (t) => {
				var r = Y(), i = e.child(r);
				e.snippet(i, () => n.actionSnippet), e.reset(r), e.append(t, r);
			}, _ = (t) => {
				var r = Y();
				H(e.child(r), {
					variant: "elevated",
					color: "primary",
					get onclick() {
						return n.onclickaction;
					},
					children: (t) => {
						e.next();
						var n = e.text();
						e.template_effect(() => e.set_text(n, a())), e.append(t, n);
					},
					$$slots: { default: !0 }
				}), e.reset(r), e.append(t, r);
			};
			e.if(h, (e) => {
				n.actionSnippet ? e(g) : a() && e(_, 1);
			}), e.template_effect(() => e.set_text(f, n.title)), e.append(t, o);
		},
		$$slots: { default: !0 }
	});
}
// src/molecules/m-toast/m-toast.svelte
var Bn = e.from_html("<div role=\"status\"><span class=\"m-toast__message svelte-m2j5ak\"> </span> <div class=\"m-toast__actions svelte-m2j5ak\"><!> <!></div></div>"), Vn = {
	hash: "svelte-m2j5ak",
	code: ":root {--x-tone-primary: rgb(var(--v-theme-primary, 98, 201, 255));--x-tone-secondary: rgb(var(--v-theme-secondary, 56, 189, 248));--x-tone-success: rgb(var(--v-theme-success, 16, 185, 129));--x-tone-warning: rgb(var(--v-theme-warning, 245, 158, 11));--x-tone-error: rgb(var(--v-theme-error, 239, 68, 68));--x-tone-info: rgb(var(--v-theme-info, 56, 189, 248));--x-tone-pink: rgb(var(--v-theme-pink, 244, 114, 182));--x-tone-lime: rgb(var(--v-theme-lime, 163, 230, 53));--x-tone-sky: rgb(var(--v-theme-sky, 56, 189, 248));--x-tone-purple: rgb(var(--v-theme-purple, 167, 139, 250));--x-tone-slate: rgb(var(--v-theme-slate, 148, 163, 184));--x-tone-muted: rgb(var(--v-theme-muted, 100, 116, 139));--x-space-none: 0;--x-space-xs: 4px;--x-space-sm: 8px;--x-space-md: 12px;--x-space-lg: 16px;--x-space-xl: 24px;}:root,\n.v-theme--dark.svelte-m2j5ak {--x-glass-bg: rgba(var(--v-theme-surface, 11, 19, 41), 0.75);--x-glass-bg-subtle: rgba(var(--v-theme-surface, 11, 19, 41), 0.5);--x-glass-bg-elevated: rgba(var(--v-theme-surface-bright, 17, 28, 58), 0.85);--x-glass-border: rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-glass-border-hover: rgba(var(--v-theme-primary, 98, 201, 255), 0.35);--x-glass-border-focus: rgba(var(--v-theme-primary, 98, 201, 255), 0.6);--x-glass-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);--x-glass-glow: 0 0 15px rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-text-contrast: rgb(var(--v-theme-on-surface, 248, 250, 252));}.v-theme--light.svelte-m2j5ak {--x-glass-bg: rgba(255, 255, 255, 0.88);--x-glass-bg-subtle: rgba(255, 255, 255, 0.65);--x-glass-bg-elevated: rgba(255, 255, 255, 0.98);--x-glass-border: rgba(var(--v-theme-on-surface, 15, 23, 42), 0.08);--x-glass-border-hover: rgba(var(--v-theme-primary, 2, 132, 199), 0.35);--x-glass-border-focus: rgba(var(--v-theme-primary, 2, 132, 199), 0.6);--x-glass-shadow: 0 4px 15px rgba(0, 0, 0, 0.04);--x-glass-glow: 0 0 10px rgba(var(--v-theme-primary, 2, 132, 199), 0.1);--x-text-contrast: rgb(var(--v-theme-on-surface, 15, 23, 42));}.m-toast.svelte-m2j5ak {position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;align-items:center;justify-content:space-between;gap:16px;min-width:280px;max-width:440px;padding:12px 18px;border-radius:10px;background:rgba(17, 28, 58, 0.85);border:1px solid rgba(98, 201, 255, 0.12);color:#f8fafc;backdrop-filter:blur(12px);box-shadow:0 10px 30px rgba(0, 0, 0, 0.5), 0 0 15px rgba(98, 201, 255, 0.08);transform:translateY(100px);opacity:0;pointer-events:none;transition:transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease;}.m-toast--open.svelte-m2j5ak {transform:translateY(0);opacity:1;pointer-events:auto;}\n@media (max-width: 600px) {.m-toast.svelte-m2j5ak {bottom:80px;right:16px;left:16px;min-width:auto;max-width:none;}\n}.m-toast__message.svelte-m2j5ak {font-size:0.875rem;font-weight:500;}.m-toast__actions.svelte-m2j5ak {display:flex;align-items:center;gap:8px;}.m-toast--success.svelte-m2j5ak {border-left:4px solid #10b981;}.m-toast--warning.svelte-m2j5ak {border-left:4px solid #f59e0b;}.m-toast--error.svelte-m2j5ak {border-left:4px solid #ef4444;}.m-toast--info.svelte-m2j5ak {border-left:4px solid #62c9ff;}"
};
function Hn(t, n) {
	e.push(n, !0), e.append_styles(t, Vn);
	let r = e.prop(n, "modelValue", 15, !1), i = e.prop(n, "type", 3, "info"), a = e.prop(n, "duration", 3, 4e3), o = e.prop(n, "actionText", 3, void 0), s = e.prop(n, "class", 3, ""), c = () => {
		r(!1), n.onclose?.();
	};
	e.user_effect(() => r() && a() > 0 ? A(a(), c) : void 0);
	let l = e.derived(() => ee({
		message: n.message,
		type: i()
	}, r(), s()).join(" "));
	var u = Bn(), d = e.child(u), f = e.only_child(d, !0), p = e.sibling(d, 2), m = e.child(p), h = (t) => {
		H(t, {
			variant: "text",
			size: "small",
			get onclick() {
				return n.onclickaction;
			},
			children: (t) => {
				e.next();
				var n = e.text();
				e.template_effect(() => e.set_text(n, o())), e.append(t, n);
			},
			$$slots: { default: !0 }
		});
	};
	e.if(m, (e) => {
		o() && e(h);
	}), H(e.sibling(m, 2), {
		variant: "plain",
		size: "x-small",
		icon: !0,
		onclick: c,
		children: (t) => {
			e.next();
			var n = e.text("×");
			e.append(t, n);
		},
		$$slots: { default: !0 }
	}), e.reset(p), e.reset(u), e.template_effect(() => {
		e.set_class(u, 1, e.clsx(e.get(l)), "svelte-m2j5ak"), e.set_text(f, n.message);
	}), e.append(t, u), e.pop();
}
// src/molecules/m-stat-strip/m-stat-strip.svelte
var Un = e.from_html("<div class=\"m-stat-strip svelte-8xcni4\"></div>"), Wn = {
	hash: "svelte-8xcni4",
	code: ":root {--x-tone-primary: rgb(var(--v-theme-primary, 98, 201, 255));--x-tone-secondary: rgb(var(--v-theme-secondary, 56, 189, 248));--x-tone-success: rgb(var(--v-theme-success, 16, 185, 129));--x-tone-warning: rgb(var(--v-theme-warning, 245, 158, 11));--x-tone-error: rgb(var(--v-theme-error, 239, 68, 68));--x-tone-info: rgb(var(--v-theme-info, 56, 189, 248));--x-tone-pink: rgb(var(--v-theme-pink, 244, 114, 182));--x-tone-lime: rgb(var(--v-theme-lime, 163, 230, 53));--x-tone-sky: rgb(var(--v-theme-sky, 56, 189, 248));--x-tone-purple: rgb(var(--v-theme-purple, 167, 139, 250));--x-tone-slate: rgb(var(--v-theme-slate, 148, 163, 184));--x-tone-muted: rgb(var(--v-theme-muted, 100, 116, 139));--x-space-none: 0;--x-space-xs: 4px;--x-space-sm: 8px;--x-space-md: 12px;--x-space-lg: 16px;--x-space-xl: 24px;}:root {--x-glass-bg: rgba(var(--v-theme-surface, 11, 19, 41), 0.75);--x-glass-bg-subtle: rgba(var(--v-theme-surface, 11, 19, 41), 0.5);--x-glass-bg-elevated: rgba(var(--v-theme-surface-bright, 17, 28, 58), 0.85);--x-glass-border: rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-glass-border-hover: rgba(var(--v-theme-primary, 98, 201, 255), 0.35);--x-glass-border-focus: rgba(var(--v-theme-primary, 98, 201, 255), 0.6);--x-glass-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);--x-glass-glow: 0 0 15px rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-text-contrast: rgb(var(--v-theme-on-surface, 248, 250, 252));}.m-stat-strip.svelte-8xcni4 {display:grid;gap:16px;width:100%;}"
};
function Gn(t, n) {
	e.push(n, !0), e.append_styles(t, Wn);
	let r = e.prop(n, "columns", 3, 4), i = e.derived(() => D(r()));
	var a = Un();
	let o;
	e.each(a, 23, () => n.stats, (e, t) => `${e.label}-${t}`, (t, n) => {
		J(t, {
			get label() {
				return e.get(n).label;
			},
			get value() {
				return e.get(n).value;
			},
			get subtext() {
				return e.get(n).subtext;
			},
			get trend() {
				return e.get(n).trend;
			},
			get trendValue() {
				return e.get(n).trendValue;
			},
			get icon() {
				return e.get(n).icon;
			}
		});
	}), e.reset(a), e.template_effect(() => o = e.set_style(a, "", o, { "grid-template-columns": e.get(i).gridTemplateColumns })), e.append(t, a), e.pop();
}
// src/molecules/m-tabs-nav/m-tabs-nav.svelte
var Kn = e.from_html("<span class=\"m-tabs-nav__icon\"> </span>"), qn = e.from_html("<span class=\"m-tabs-nav__badge svelte-1f6dmse\"> </span>"), Jn = e.from_html("<button type=\"button\" role=\"tab\"><!> <span> </span> <!></button>"), Yn = e.from_html("<nav role=\"tablist\"></nav>"), Xn = {
	hash: "svelte-1f6dmse",
	code: ":root {--x-tone-primary: rgb(var(--v-theme-primary, 98, 201, 255));--x-tone-secondary: rgb(var(--v-theme-secondary, 56, 189, 248));--x-tone-success: rgb(var(--v-theme-success, 16, 185, 129));--x-tone-warning: rgb(var(--v-theme-warning, 245, 158, 11));--x-tone-error: rgb(var(--v-theme-error, 239, 68, 68));--x-tone-info: rgb(var(--v-theme-info, 56, 189, 248));--x-tone-pink: rgb(var(--v-theme-pink, 244, 114, 182));--x-tone-lime: rgb(var(--v-theme-lime, 163, 230, 53));--x-tone-sky: rgb(var(--v-theme-sky, 56, 189, 248));--x-tone-purple: rgb(var(--v-theme-purple, 167, 139, 250));--x-tone-slate: rgb(var(--v-theme-slate, 148, 163, 184));--x-tone-muted: rgb(var(--v-theme-muted, 100, 116, 139));--x-space-none: 0;--x-space-xs: 4px;--x-space-sm: 8px;--x-space-md: 12px;--x-space-lg: 16px;--x-space-xl: 24px;}:root,\n.v-theme--dark.svelte-1f6dmse {--x-glass-bg: rgba(var(--v-theme-surface, 11, 19, 41), 0.75);--x-glass-bg-subtle: rgba(var(--v-theme-surface, 11, 19, 41), 0.5);--x-glass-bg-elevated: rgba(var(--v-theme-surface-bright, 17, 28, 58), 0.85);--x-glass-border: rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-glass-border-hover: rgba(var(--v-theme-primary, 98, 201, 255), 0.35);--x-glass-border-focus: rgba(var(--v-theme-primary, 98, 201, 255), 0.6);--x-glass-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);--x-glass-glow: 0 0 15px rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-text-contrast: rgb(var(--v-theme-on-surface, 248, 250, 252));}.v-theme--light.svelte-1f6dmse {--x-glass-bg: rgba(255, 255, 255, 0.88);--x-glass-bg-subtle: rgba(255, 255, 255, 0.65);--x-glass-bg-elevated: rgba(255, 255, 255, 0.98);--x-glass-border: rgba(var(--v-theme-on-surface, 15, 23, 42), 0.08);--x-glass-border-hover: rgba(var(--v-theme-primary, 2, 132, 199), 0.35);--x-glass-border-focus: rgba(var(--v-theme-primary, 2, 132, 199), 0.6);--x-glass-shadow: 0 4px 15px rgba(0, 0, 0, 0.04);--x-glass-glow: 0 0 10px rgba(var(--v-theme-primary, 2, 132, 199), 0.1);--x-text-contrast: rgb(var(--v-theme-on-surface, 15, 23, 42));}.m-tabs-nav.svelte-1f6dmse {display:flex;align-items:center;gap:6px;padding:4px;border-radius:10px;background:rgba(11, 19, 41, 0.5);border:1px solid rgba(98, 201, 255, 0.12);backdrop-filter:blur(8px);width:fit-content;}.m-tabs-nav--grow.svelte-1f6dmse {width:100%;}.m-tabs-nav--grow.svelte-1f6dmse .m-tabs-nav__item:where(.svelte-1f6dmse) {flex:1;}.m-tabs-nav--align-center.svelte-1f6dmse {margin:0 auto;}.m-tabs-nav--align-end.svelte-1f6dmse {margin-left:auto;}.m-tabs-nav__item.svelte-1f6dmse {display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:8px 16px;border-radius:6px;font-size:0.85rem;font-weight:500;color:#94a3b8;background:transparent;border:none;cursor:pointer;user-select:none;transition:all 0.2s ease;}.m-tabs-nav__item.svelte-1f6dmse:hover:not(:disabled) {color:#f8fafc;background:rgba(255, 255, 255, 0.05);}.m-tabs-nav__item.svelte-1f6dmse:disabled {opacity:0.4;cursor:not-allowed;}.m-tabs-nav__item--active.svelte-1f6dmse {color:#050811 !important;background:#62c9ff !important;font-weight:600;box-shadow:0 0 12px rgba(98, 201, 255, 0.4);}.m-tabs-nav__badge.svelte-1f6dmse {padding:2px 6px;border-radius:9999px;font-size:0.7rem;font-weight:700;background:rgba(0, 0, 0, 0.2);}"
};
function X(t, n) {
	e.push(n, !0), e.append_styles(t, Xn);
	let r = e.prop(n, "modelValue", 31, () => e.proxy(n.tabs[0] ? n.tabs[0].id : "")), i = e.prop(n, "grow", 3, !1), a = e.prop(n, "align", 3, "start"), o = e.prop(n, "class", 3, ""), s = e.derived(() => pe({
		tabs: n.tabs,
		grow: i(),
		align: a()
	}, o()).join(" ")), c = (e) => {
		e.disabled || (r(e.id), n.ontabchange?.(e.id));
	};
	var l = Yn();
	e.each(l, 21, () => n.tabs, (e) => e.id, (t, n) => {
		var i = Jn(), a = e.child(i), o = (t) => {
			var r = Kn(), i = e.only_child(r, !0);
			e.template_effect(() => e.set_text(i, e.get(n).icon)), e.append(t, r);
		};
		e.if(a, (t) => {
			e.get(n).icon && t(o);
		});
		var s = e.sibling(a, 2), l = e.only_child(s, !0), u = e.sibling(s, 2), d = (t) => {
			var r = qn(), i = e.only_child(r, !0);
			e.template_effect(() => e.set_text(i, e.get(n).badge)), e.append(t, r);
		};
		e.if(u, (t) => {
			e.get(n).badge && t(d);
		}), e.reset(i), e.template_effect((t) => {
			e.set_attribute(i, "aria-selected", r() === e.get(n).id), i.disabled = e.get(n).disabled, e.set_class(i, 1, t, "svelte-1f6dmse"), e.set_text(l, e.get(n).label);
		}, [() => e.clsx(["m-tabs-nav__item", r() === e.get(n).id ? "m-tabs-nav__item--active" : ""].join(" "))]), e.delegated("click", i, () => c(e.get(n))), e.append(t, i);
	}), e.reset(l), e.template_effect(() => e.set_class(l, 1, e.clsx(e.get(s)), "svelte-1f6dmse")), e.append(t, l), e.pop();
}
e.delegate(["click"]);
// src/molecules/m-action-bar/m-action-bar.svelte
var Zn = e.from_html("<h2 class=\"m-action-bar__title svelte-1mzpk3e\"> </h2>"), Qn = e.from_html("<div class=\"m-action-bar__center\"><!></div>"), $n = e.from_html("<div class=\"m-action-bar__end svelte-1mzpk3e\"><!></div>"), er = e.from_html("<div class=\"m-action-bar__start svelte-1mzpk3e\"><!></div> <!> <!>", 1), tr = {
	hash: "svelte-1mzpk3e",
	code: ":root {--x-tone-primary: rgb(var(--v-theme-primary, 98, 201, 255));--x-tone-secondary: rgb(var(--v-theme-secondary, 56, 189, 248));--x-tone-success: rgb(var(--v-theme-success, 16, 185, 129));--x-tone-warning: rgb(var(--v-theme-warning, 245, 158, 11));--x-tone-error: rgb(var(--v-theme-error, 239, 68, 68));--x-tone-info: rgb(var(--v-theme-info, 56, 189, 248));--x-tone-pink: rgb(var(--v-theme-pink, 244, 114, 182));--x-tone-lime: rgb(var(--v-theme-lime, 163, 230, 53));--x-tone-sky: rgb(var(--v-theme-sky, 56, 189, 248));--x-tone-purple: rgb(var(--v-theme-purple, 167, 139, 250));--x-tone-slate: rgb(var(--v-theme-slate, 148, 163, 184));--x-tone-muted: rgb(var(--v-theme-muted, 100, 116, 139));--x-space-none: 0;--x-space-xs: 4px;--x-space-sm: 8px;--x-space-md: 12px;--x-space-lg: 16px;--x-space-xl: 24px;}:root {--x-glass-bg: rgba(var(--v-theme-surface, 11, 19, 41), 0.75);--x-glass-bg-subtle: rgba(var(--v-theme-surface, 11, 19, 41), 0.5);--x-glass-bg-elevated: rgba(var(--v-theme-surface-bright, 17, 28, 58), 0.85);--x-glass-border: rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-glass-border-hover: rgba(var(--v-theme-primary, 98, 201, 255), 0.35);--x-glass-border-focus: rgba(var(--v-theme-primary, 98, 201, 255), 0.6);--x-glass-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);--x-glass-glow: 0 0 15px rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-text-contrast: rgb(var(--v-theme-on-surface, 248, 250, 252));}.m-action-bar__start.svelte-1mzpk3e {display:flex;align-items:center;gap:12px;}.m-action-bar__title.svelte-1mzpk3e {font-size:1.1rem;font-weight:600;color:#f8fafc;letter-spacing:-0.01em;}.m-action-bar__end.svelte-1mzpk3e {display:flex;align-items:center;gap:8px;margin-left:auto;}"
};
function nr(t, n) {
	e.push(n, !0), e.append_styles(t, tr);
	let r = e.prop(n, "title", 3, void 0), i = e.prop(n, "position", 3, "static"), a = e.prop(n, "bordered", 3, !0), o = e.prop(n, "class", 3, ""), s = e.derived(() => ae({
		position: i(),
		bordered: a()
	}, o()).join(" "));
	G(t, {
		get class() {
			return e.get(s);
		},
		children: (t) => {
			var i = er(), a = e.first_child(i), o = e.child(a), s = (t) => {
				var r = e.comment(), i = e.first_child(r);
				e.snippet(i, () => n.start), e.append(t, r);
			}, c = (t) => {
				var n = Zn(), i = e.only_child(n, !0);
				e.template_effect(() => e.set_text(i, r())), e.append(t, n);
			};
			e.if(o, (e) => {
				n.start ? e(s) : r() && e(c, 1);
			}), e.reset(a);
			var l = e.sibling(a, 2), u = (t) => {
				var r = Qn(), i = e.child(r);
				n.children(i), e.reset(r), e.append(t, r);
			};
			e.if(l, (e) => {
				n.children && e(u);
			});
			var d = e.sibling(l, 2), f = (t) => {
				var r = $n(), i = e.child(r);
				e.snippet(i, () => n.end), e.reset(r), e.append(t, r);
			};
			e.if(d, (e) => {
				n.end && e(f);
			}), e.append(t, i);
		},
		$$slots: { default: !0 }
	}), e.pop();
}
// src/molecules/m-data-table/m-data-table.svelte
var rr = e.from_html("<span class=\"m-data-table__sort-icon svelte-1ymnl0k\"> </span>"), ir = e.from_html("<th> <!></th>"), ar = e.from_html("<tr><td class=\"m-data-table__empty svelte-1ymnl0k\"> </td></tr>"), or = e.from_html("<td> </td>"), sr = e.from_html("<tr class=\"m-data-table__tr svelte-1ymnl0k\"></tr>"), cr = e.from_html("<div><!> <table class=\"m-data-table__table svelte-1ymnl0k\"><thead><tr></tr></thead><tbody><!></tbody></table></div>"), lr = {
	hash: "svelte-1ymnl0k",
	code: ":root {--x-tone-primary: rgb(var(--v-theme-primary, 98, 201, 255));--x-tone-secondary: rgb(var(--v-theme-secondary, 56, 189, 248));--x-tone-success: rgb(var(--v-theme-success, 16, 185, 129));--x-tone-warning: rgb(var(--v-theme-warning, 245, 158, 11));--x-tone-error: rgb(var(--v-theme-error, 239, 68, 68));--x-tone-info: rgb(var(--v-theme-info, 56, 189, 248));--x-tone-pink: rgb(var(--v-theme-pink, 244, 114, 182));--x-tone-lime: rgb(var(--v-theme-lime, 163, 230, 53));--x-tone-sky: rgb(var(--v-theme-sky, 56, 189, 248));--x-tone-purple: rgb(var(--v-theme-purple, 167, 139, 250));--x-tone-slate: rgb(var(--v-theme-slate, 148, 163, 184));--x-tone-muted: rgb(var(--v-theme-muted, 100, 116, 139));--x-space-none: 0;--x-space-xs: 4px;--x-space-sm: 8px;--x-space-md: 12px;--x-space-lg: 16px;--x-space-xl: 24px;}:root,\n.v-theme--dark.svelte-1ymnl0k {--x-glass-bg: rgba(var(--v-theme-surface, 11, 19, 41), 0.75);--x-glass-bg-subtle: rgba(var(--v-theme-surface, 11, 19, 41), 0.5);--x-glass-bg-elevated: rgba(var(--v-theme-surface-bright, 17, 28, 58), 0.85);--x-glass-border: rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-glass-border-hover: rgba(var(--v-theme-primary, 98, 201, 255), 0.35);--x-glass-border-focus: rgba(var(--v-theme-primary, 98, 201, 255), 0.6);--x-glass-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);--x-glass-glow: 0 0 15px rgba(var(--v-theme-primary, 98, 201, 255), 0.15);--x-text-contrast: rgb(var(--v-theme-on-surface, 248, 250, 252));}.v-theme--light.svelte-1ymnl0k {--x-glass-bg: rgba(255, 255, 255, 0.88);--x-glass-bg-subtle: rgba(255, 255, 255, 0.65);--x-glass-bg-elevated: rgba(255, 255, 255, 0.98);--x-glass-border: rgba(var(--v-theme-on-surface, 15, 23, 42), 0.08);--x-glass-border-hover: rgba(var(--v-theme-primary, 2, 132, 199), 0.35);--x-glass-border-focus: rgba(var(--v-theme-primary, 2, 132, 199), 0.6);--x-glass-shadow: 0 4px 15px rgba(0, 0, 0, 0.04);--x-glass-glow: 0 0 10px rgba(var(--v-theme-primary, 2, 132, 199), 0.1);--x-text-contrast: rgb(var(--v-theme-on-surface, 15, 23, 42));}.m-data-table.svelte-1ymnl0k {width:100%;overflow-x:auto;background:rgba(11, 19, 41, 0.75);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(98, 201, 255, 0.12);border-radius:12px;}.m-data-table__table.svelte-1ymnl0k {width:100%;border-collapse:collapse;font-size:0.875rem;color:#f8fafc;}.m-data-table__th.svelte-1ymnl0k {padding:12px 16px;text-align:left;font-weight:600;color:#94a3b8;border-bottom:1px solid rgba(98, 201, 255, 0.12);user-select:none;white-space:nowrap;}.m-data-table__th--sortable.svelte-1ymnl0k {cursor:pointer;}.m-data-table__th--sortable.svelte-1ymnl0k:hover {color:#62c9ff;}.m-data-table__th--align-center.svelte-1ymnl0k {text-align:center;}.m-data-table__th--align-end.svelte-1ymnl0k {text-align:right;}.m-data-table__sort-icon.svelte-1ymnl0k {display:inline-block;margin-left:6px;font-size:0.75rem;color:#62c9ff;}.m-data-table__td.svelte-1ymnl0k {padding:14px 16px;border-bottom:1px solid rgba(98, 201, 255, 0.12);color:#f8fafc;}.m-data-table__td--align-center.svelte-1ymnl0k {text-align:center;}.m-data-table__td--align-end.svelte-1ymnl0k {text-align:right;}.m-data-table__empty.svelte-1ymnl0k {padding:32px 16px;text-align:center;color:#94a3b8;}.m-data-table--hoverable.svelte-1ymnl0k .m-data-table__tr:where(.svelte-1ymnl0k):hover .m-data-table__td:where(.svelte-1ymnl0k) {background:rgba(98, 201, 255, 0.05);cursor:pointer;}.m-data-table--dense.svelte-1ymnl0k .m-data-table__th:where(.svelte-1ymnl0k) {padding:8px 12px;}.m-data-table--dense.svelte-1ymnl0k .m-data-table__td:where(.svelte-1ymnl0k) {padding:8px 12px;}"
};
function ur(t, n) {
	e.push(n, !0), e.append_styles(t, lr);
	let r = e.prop(n, "headers", 19, () => []), i = e.prop(n, "items", 19, () => []), a = e.prop(n, "loading", 3, !1), o = e.prop(n, "emptyText", 3, "No records found"), s = e.prop(n, "itemKey", 3, "id"), c = e.prop(n, "sortBy", 3, null), l = e.prop(n, "sortDesc", 3, !1), u = e.prop(n, "hoverable", 3, !0), d = e.prop(n, "dense", 3, !1), f = e.prop(n, "class", 3, ""), p = e.derived(() => te({
		hoverable: u(),
		dense: d(),
		loading: a()
	}, f()).join(" ")), m = e.derived(() => !a() && i().length === 0), h = (e) => {
		if (!(e.sortable && n.onsortchange)) return;
		let t = w({
			sortBy: c(),
			sortDesc: l()
		}, e.key);
		n.onsortchange?.(t);
	}, g = (e) => {
		n.onrowclick && n.onrowclick(e);
	};
	var _ = cr(), v = e.child(_), y = (e) => {
		q(e, {
			indeterminate: !0,
			color: "primary"
		});
	};
	e.if(v, (e) => {
		a() && e(y);
	});
	var b = e.sibling(v, 2), x = e.child(b), S = e.child(x);
	e.each(S, 21, r, (e) => e.key, (t, n) => {
		var r = ir(), i = e.child(r), a = e.sibling(i), o = (t) => {
			var n = rr(), r = e.only_child(n, !0);
			e.template_effect(() => e.set_text(r, l() ? "▼" : "▲")), e.append(t, n);
		};
		e.if(a, (t) => {
			c() === e.get(n).key && t(o);
		}), e.reset(r), e.template_effect((t) => {
			e.set_class(r, 1, t, "svelte-1ymnl0k"), e.set_text(i, `${e.get(n).title ?? ""} `);
		}, [() => e.clsx([
			"m-data-table__th",
			e.get(n).sortable && "m-data-table__th--sortable",
			e.get(n).align && `m-data-table__th--align-${e.get(n).align}`
		].filter(Boolean).join(" "))]), e.delegated("click", r, () => h(e.get(n))), e.append(t, r);
	}), e.reset(S), e.reset(x);
	var C = e.sibling(x), T = e.child(C), E = (t) => {
		var n = ar(), i = e.child(n), a = e.only_child(i, !0);
		e.reset(n), e.template_effect(() => {
			e.set_attribute(i, "colspan", r().length), e.set_text(a, o());
		}), e.append(t, n);
	}, D = (t) => {
		var n = e.comment(), a = e.first_child(n);
		e.each(a, 19, i, (e, t) => de(e, s(), t), (t, n) => {
			var i = sr();
			e.each(i, 21, r, (e) => e.key, (t, r) => {
				var i = or(), a = e.only_child(i, !0);
				e.template_effect((t, n) => {
					e.set_class(i, 1, t, "svelte-1ymnl0k"), e.set_text(a, n);
				}, [() => e.clsx(["m-data-table__td", e.get(r).align && `m-data-table__td--align-${e.get(r).align}`].filter(Boolean).join(" ")), () => String(ce(e.get(n), e.get(r)))]), e.append(t, i);
			}), e.reset(i), e.delegated("click", i, () => g(e.get(n))), e.append(t, i);
		}), e.append(t, n);
	};
	e.if(T, (t) => {
		e.get(m) ? t(E) : t(D, -1);
	}), e.reset(C), e.reset(b), e.reset(_), e.template_effect(() => e.set_class(_, 1, e.clsx(e.get(p)), "svelte-1ymnl0k")), e.append(t, _), e.pop();
}
e.delegate(["click"]);
// src/adapters/svelte/useDisposer.ts
var Z = (e) => {
	let [, t] = z(() => V(e));
	return t === null;
}, Q = (...e) => {
	let t = P(...e);
	return Z(t), t;
}, $ = (e, t) => (Q(e.stop), t.immediate && e.start(), e), dr = (e, t, n = {}) => $(L(e, t), n), fr = (e, t, n = {}) => $(I(e, t), n), pr = (e, t = {}) => {
	let { immediate: n = !0 } = t, r = {
		data: null,
		error: null,
		isLoading: n
	}, i = Je(r), a = M(e, i.set, r);
	return Q(a.cancel), n && a.run(), {
		subscribe: i.subscribe,
		execute: a.run,
		cancel: a.cancel
	};
}, mr = (e) => typeof e?.subscribe == "function", hr = (e, ...t) => {
	let n = F(...t), r = mr(e) ? e : qe(e);
	return Ke(r, (e) => {
		let t = n(e);
		return {
			filtered: t,
			count: t.length,
			hasMatches: t.length > 0
		};
	});
};
export { nr as MActionBar, yn as MConfirmDialog, ur as MDataTable, zn as MEmptyState, J as MKpiTile, Pn as MPagination, kn as MSearchInput, Gn as MStatStrip, X as MTabsNav, Hn as MToast, Ut as XAlert, xt as XAvatar, wt as XBadge, H as XBtn, U as XCard, Ot as XCheckbox, st as XChip, W as XDialog, W as XModal, Nt as XDivider, sn as XGrid, Jt as XList, en as XListItem, gn as XNavDrawer, q as XProgressLinear, G as XSheet, Ft as XSkeleton, an as XStack, jt as XSwitch, nn as XText, K as XTextField, fn as XTextarea, Kt as XTooltip, A as after, ve as all, ye as allPass, be as any, xe as anyPass, j as assertRuleTree, Z as bindToComponent, M as createAsyncRunner, N as createDebounce, P as createDisposer, Se as createLatestGate, F as createPredicateFilter, I as createRestartableInterval, L as createRestartableTimeout, Ce as createRuleSet, we as deepFreeze, Te as evaluateRules, Ee as every, De as fallback, Oe as glassTokens, ke as isErr, Ae as isOk, R as listen, je as mapResult, Me as matchesAllPredicates, Ne as matchesAnyPattern, Pe as none, Fe as nonePass, Ie as normalizeArray, Le as not, Re as radiiTokens, ze as ruleTree, Be as spaceTokens, Ve as starshipColors, He as toError, Ue as toResult, z as toResultSync, B as toStyleString, We as toneColors, Ge as unwrapOr, pr as useAsyncData, Q as useDisposer, hr as usePredicateFilter, fr as useSelfCleaningInterval, dr as useSelfCleaningTimeout };
