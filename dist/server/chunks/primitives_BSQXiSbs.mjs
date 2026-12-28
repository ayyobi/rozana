import { useId } from "react";
import { Check } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
// src/lib/utils/cn.ts
/** Concatène des classes CSS en ignorant les valeurs vides. */
function cn(...parts) {
	return parts.filter(Boolean).join(" ");
}
// src/components/ui/Button.tsx
var variants = {
	primary: "bg-coral text-ink hover:bg-[#cf9670] active:bg-[#c58a63] shadow-soft",
	secondary: "bg-surface text-ink border border-line hover:bg-surface-2",
	ghost: "bg-transparent text-ink hover:bg-ink/5",
	danger: "bg-danger text-white hover:bg-[#8f322e]"
};
var sizes = {
	sm: "h-9 px-3.5 text-sm gap-1.5",
	md: "h-11 px-5 text-[0.95rem] gap-2",
	lg: "h-13 px-6 text-base gap-2",
	icon: "h-11 w-11 justify-center"
};
function buttonClasses(variant = "primary", size = "md", extra) {
	return cn("inline-flex items-center justify-center rounded-pill font-medium select-none", "transition-[background-color,transform,box-shadow] duration-200 ease-soft", "active:scale-[0.98] disabled:opacity-55 disabled:pointer-events-none", variants[variant], sizes[size], extra);
}
function Button({ variant = "primary", size = "md", loading = false, icon, className, children, disabled, type = "button", ...rest }) {
	return /* @__PURE__ */ jsxs("button", {
		type,
		className: buttonClasses(variant, size, className),
		disabled: disabled || loading,
		"aria-busy": loading || void 0,
		...rest,
		children: [loading ? /* @__PURE__ */ jsx("span", {
			className: "size-4 animate-spin rounded-full border-2 border-current border-t-transparent",
			"aria-hidden": true
		}) : icon, children]
	});
}
// src/components/ui/primitives.tsx
var tones = {
	surface: "bg-surface",
	peach: "bg-peach-soft",
	apricot: "bg-apricot-soft",
	coral: "bg-coral-soft",
	sage: "bg-[#e6ece1]"
};
function Card({ tone = "surface", className, ...rest }) {
	return /* @__PURE__ */ jsx("section", {
		className: cn("rounded-card border border-line/70 shadow-soft", tones[tone], className),
		...rest
	});
}
var badgeTones = {
	neutral: "bg-ink/6 text-ink",
	peach: "bg-peach text-ink",
	apricot: "bg-apricot text-ink",
	coral: "bg-coral text-ink",
	sage: "bg-sage text-ink",
	danger: "bg-danger/12 text-danger"
};
function Badge({ tone = "neutral", className, ...rest }) {
	return /* @__PURE__ */ jsx("span", {
		className: cn("inline-flex items-center gap-1 rounded-pill px-2.5 py-0.5 text-xs font-medium", badgeTones[tone], className),
		...rest
	});
}
function RoundCheckbox({ checked, onChange, label, disabled }) {
	return /* @__PURE__ */ jsx("button", {
		type: "button",
		role: "checkbox",
		"aria-checked": checked,
		"aria-label": label,
		disabled,
		onClick: () => onChange(!checked),
		className: cn("grid size-6 shrink-0 place-items-center rounded-full border-2 transition-all duration-200 ease-soft", "before:absolute before:-inset-2.5 relative", checked ? "border-coral-strong bg-coral-strong text-white" : "border-ink-2/50 bg-white/60 hover:border-coral-strong"),
		children: /* @__PURE__ */ jsx(Check, {
			className: cn("size-3.5 transition-transform duration-200", checked ? "scale-100" : "scale-0"),
			strokeWidth: 3,
			"aria-hidden": true
		})
	});
}
function Progress({ value, label, color = "var(--color-coral-strong)" }) {
	const v = Math.max(0, Math.min(100, Math.round(value)));
	return /* @__PURE__ */ jsx("div", {
		role: "progressbar",
		"aria-label": label,
		"aria-valuenow": v,
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		className: "h-2 w-full overflow-hidden rounded-pill bg-ink/8",
		children: /* @__PURE__ */ jsx("div", {
			className: "h-full rounded-pill transition-[width] duration-500 ease-soft",
			style: {
				width: `${v}%`,
				background: color
			}
		})
	});
}
function Skeleton({ className }) {
	return /* @__PURE__ */ jsx("div", {
		className: cn("skeleton", className),
		"aria-hidden": true
	});
}
function EmptyState({ illustration, title, hint, action, compact }) {
	return /* @__PURE__ */ jsxs("div", {
		className: cn("flex flex-col items-center text-center", compact ? "gap-1.5 py-3" : "gap-3 py-8"),
		children: [
			/* @__PURE__ */ jsx("div", {
				className: cn("text-coral-strong/80", compact ? "w-16" : "w-28"),
				"aria-hidden": true,
				children: illustration
			}),
			/* @__PURE__ */ jsx("p", {
				className: "font-medium text-ink",
				children: title
			}),
			hint && /* @__PURE__ */ jsx("p", {
				className: "max-w-[28ch] text-sm text-ink-2",
				children: hint
			}),
			action
		]
	});
}
function Field({ label, error, hint, className, ...rest }) {
	const id = useId();
	const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : void 0;
	return /* @__PURE__ */ jsxs("div", {
		className: cn("flex flex-col gap-1.5", className),
		children: [
			/* @__PURE__ */ jsx("label", {
				htmlFor: id,
				className: "text-sm font-medium text-ink",
				children: label
			}),
			/* @__PURE__ */ jsx("input", {
				id,
				"aria-invalid": error ? true : void 0,
				"aria-describedby": describedBy,
				className: cn("h-12 rounded-field border bg-white/70 px-4 text-base text-ink placeholder:text-ink-2/70", "transition-[border-color,box-shadow] duration-200 outline-none", "focus:border-coral-strong focus:shadow-[0_0_0_4px_rgb(217_164_127/0.35)]", error ? "border-danger" : "border-line"),
				...rest
			}),
			error ? /* @__PURE__ */ jsx("p", {
				id: `${id}-err`,
				className: "text-sm text-danger",
				role: "alert",
				children: error
			}) : hint ? /* @__PURE__ */ jsx("p", {
				id: `${id}-hint`,
				className: "text-sm text-ink-2",
				children: hint
			}) : null
		]
	});
}
export { Progress as a, Button as c, Field as i, buttonClasses as l, Card as n, RoundCheckbox as o, EmptyState as r, Skeleton as s, Badge as t, cn as u };
