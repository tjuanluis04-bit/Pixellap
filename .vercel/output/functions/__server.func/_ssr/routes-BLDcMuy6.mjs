import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as ArrowUp, D as AlignRight, E as AlignLeft, O as AlignCenter, S as Bold, T as ArrowDown, _ as Image$1, a as Trash2, b as Download, c as Redo2, d as Palette, f as MousePointer2, g as Italic, h as Layers, l as Plus, m as LockOpen, n as Underline, o as Strikethrough, p as Lock, r as Type, s as Square, t as Undo2, u as Pencil, v as Eye, w as ArrowLeft, x as Copy, y as EyeOff } from "../_libs/lucide-react.mjs";
import { t as create } from "../_libs/zustand.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-BLDcMuy6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FONTS = [
	{
		label: "Outfit",
		family: "Outfit"
	},
	{
		label: "Fraunces",
		family: "Fraunces"
	},
	{
		label: "Playfair",
		family: "Playfair Display"
	},
	{
		label: "Baskerville",
		family: "Libre Baskerville"
	},
	{
		label: "Cinzel",
		family: "Cinzel"
	},
	{
		label: "Abril",
		family: "Abril Fatface"
	},
	{
		label: "Bebas",
		family: "Bebas Neue"
	},
	{
		label: "Anton",
		family: "Anton"
	},
	{
		label: "Oswald",
		family: "Oswald"
	},
	{
		label: "Archivo Black",
		family: "Archivo Black"
	},
	{
		label: "Teko",
		family: "Teko"
	},
	{
		label: "Russo",
		family: "Russo One"
	},
	{
		label: "Space Grotesk",
		family: "Space Grotesk"
	},
	{
		label: "Raleway",
		family: "Raleway"
	},
	{
		label: "Comfortaa",
		family: "Comfortaa"
	},
	{
		label: "Pacifico",
		family: "Pacifico"
	},
	{
		label: "Lobster",
		family: "Lobster"
	},
	{
		label: "Caveat",
		family: "Caveat"
	},
	{
		label: "Marker",
		family: "Permanent Marker"
	},
	{
		label: "Plex Mono",
		family: "IBM Plex Mono"
	}
];
var SWATCHES = [
	"#f6f1e7",
	"#ffffff",
	"#1a1408",
	"#12110f",
	"#e8a317",
	"#ffd36a",
	"#c4523a",
	"#2f6f62",
	"#3d5a80",
	"#c47b5a",
	"#8d6b4a",
	"#d9cbb8"
];
var EFFECTS = [
	{
		id: "none",
		label: "Ninguno"
	},
	{
		id: "neon",
		label: "Neón"
	},
	{
		id: "outline",
		label: "Contorno"
	},
	{
		id: "hollow",
		label: "Hueco"
	},
	{
		id: "echo",
		label: "Eco"
	},
	{
		id: "glitch",
		label: "Glitch"
	},
	{
		id: "retro",
		label: "Retro"
	},
	{
		id: "longshadow",
		label: "Sombra"
	},
	{
		id: "soft",
		label: "Suave"
	}
];
function Section({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col gap-2 border-t border-line pt-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "text-xs font-semibold tracking-wide text-muted",
			children: title
		}), children]
	});
}
function Slider({ label, value, min, max, step = 1, onChange, onCommit }) {
	const shown = Number.isInteger(step) ? Math.round(value) : Math.round(value * 10) / 10;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex flex-col gap-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-center justify-between text-xs text-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-fg",
				children: shown
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "range",
			min,
			max,
			step,
			value,
			onPointerDown: onCommit,
			onChange: (event) => onChange(Number(event.target.value))
		})]
	});
}
function ColorField({ label, value, onChange, onCommit }) {
	const hex = /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#1a1408";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs text-muted",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					"aria-label": label,
					type: "color",
					value: hex,
					className: "h-9 w-11 rounded-md border border-line bg-transparent",
					onPointerDown: onCommit,
					onChange: (event) => onChange(event.target.value)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "w-16 text-xs uppercase text-fg",
					children: hex
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-2",
			children: SWATCHES.map((swatch) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": swatch,
				className: "h-7 w-7 rounded-full border border-line",
				style: { background: swatch },
				onClick: () => {
					onCommit();
					onChange(swatch);
				}
			}, swatch))
		})]
	});
}
function Segment({ value, options, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex rounded-md border border-line p-1",
		children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => onChange(option.id),
			className: `flex-1 rounded-sm px-2 py-2 text-xs ${value === option.id ? "bg-accent text-ink" : "text-muted"}`,
			children: option.label
		}, option.id))
	});
}
var SIZES = [
	{
		id: "post",
		name: "Post",
		detail: "1080×1080",
		w: 1080,
		h: 1080
	},
	{
		id: "story",
		name: "Historia",
		detail: "1080×1920",
		w: 1080,
		h: 1920
	},
	{
		id: "thumb",
		name: "Miniatura",
		detail: "1280×720",
		w: 1280,
		h: 720
	},
	{
		id: "portrait",
		name: "Retrato",
		detail: "1080×1350",
		w: 1080,
		h: 1350
	},
	{
		id: "logo",
		name: "Logo",
		detail: "800×800",
		w: 800,
		h: 800
	},
	{
		id: "cover",
		name: "Portada",
		detail: "1640×624",
		w: 1640,
		h: 624
	},
	{
		id: "poster",
		name: "Cartel",
		detail: "1240×1754",
		w: 1240,
		h: 1754
	},
	{
		id: "banner",
		name: "Banner",
		detail: "1920×1080",
		w: 1920,
		h: 1080
	}
];
var TEMPLATES = [
	{
		id: "blank",
		name: "En blanco",
		blurb: "Papel limpio"
	},
	{
		id: "cita",
		name: "Cita",
		blurb: "Frase grande"
	},
	{
		id: "oferta",
		name: "Oferta",
		blurb: "Precio y sello"
	},
	{
		id: "miniatura",
		name: "Miniatura",
		blurb: "Título de video"
	},
	{
		id: "logo",
		name: "Marca",
		blurb: "Wordmark"
	},
	{
		id: "historia",
		name: "Historia",
		blurb: "Pieza vertical"
	}
];
var SHAPES = [
	{
		id: "rect",
		label: "Rectángulo"
	},
	{
		id: "ellipse",
		label: "Elipse"
	},
	{
		id: "triangle",
		label: "Triángulo"
	},
	{
		id: "star",
		label: "Estrella"
	},
	{
		id: "hex",
		label: "Hexágono"
	},
	{
		id: "heart",
		label: "Corazón"
	},
	{
		id: "diamond",
		label: "Rombo"
	},
	{
		id: "arrow",
		label: "Flecha"
	},
	{
		id: "line",
		label: "Línea"
	},
	{
		id: "ring",
		label: "Aro"
	}
];
function uid() {
	return crypto.randomUUID();
}
function paperBackground() {
	return {
		kind: "solid",
		color: "#f4efe6",
		color2: "#e8a317",
		angle: 135
	};
}
function luminance(hex) {
	const n = hex.replace("#", "");
	if (n.length < 6) return 200;
	const r = parseInt(n.slice(0, 2), 16);
	const g = parseInt(n.slice(2, 4), 16);
	const b = parseInt(n.slice(4, 6), 16);
	return (r * 299 + g * 587 + b * 114) / 1e3;
}
function inkFor(hex) {
	return luminance(hex) < 150 ? "#f6f1e7" : "#1a1408";
}
function makeText(docW, docH, fill, partial = {}) {
	const fontSize = partial.fontSize ?? Math.round(Math.min(docW, docH) * .09);
	return {
		id: uid(),
		type: "text",
		name: "Texto",
		text: "Tu texto",
		x: docW / 2,
		y: docH / 2,
		rotation: 0,
		opacity: 1,
		locked: false,
		visible: true,
		blend: "source-over",
		fontFamily: "Fraunces",
		fontSize,
		fontWeight: 700,
		italic: false,
		underline: false,
		strike: false,
		align: "center",
		letterSpacing: 0,
		lineHeight: 1.12,
		width: Math.round(docW * .82),
		fill,
		useGradient: false,
		gradientFrom: fill,
		gradientTo: "#e8a317",
		gradientAngle: 90,
		stroke: luminance(fill) < 150 ? "#f6f1e7" : "#1a1408",
		strokeWidth: 0,
		shadowColor: "rgba(26,20,8,0.35)",
		shadowBlur: 0,
		shadowX: 0,
		shadowY: 0,
		highlight: "",
		highlightPad: 18,
		highlightRadius: 12,
		curve: 0,
		textCase: "none",
		effect: "none",
		...partial
	};
}
function makeShape(docW, docH, shape = "rect") {
	const size = Math.round(Math.min(docW, docH) * (shape === "line" ? .7 : .38));
	return {
		id: uid(),
		type: "shape",
		name: "Forma",
		shape,
		x: docW / 2,
		y: docH / 2,
		width: shape === "line" ? size : size,
		height: shape === "line" ? Math.max(18, size * .08) : size,
		rotation: 0,
		opacity: 1,
		locked: false,
		visible: true,
		blend: "source-over",
		fill: "#e8a317",
		useGradient: false,
		gradientFrom: "#e8a317",
		gradientTo: "#c4523a",
		gradientAngle: 120,
		stroke: "#1a1408",
		strokeWidth: 0,
		radius: Math.round(size * .08)
	};
}
function makeImage(docW, docH, src, iw, ih) {
	const maxW = docW * .78;
	const maxH = docH * .78;
	const scale = Math.min(maxW / iw, maxH / ih, 1);
	return {
		id: uid(),
		type: "image",
		name: "Foto",
		src,
		x: docW / 2,
		y: docH / 2,
		width: Math.round(iw * scale),
		height: Math.round(ih * scale),
		rotation: 0,
		opacity: 1,
		locked: false,
		visible: true,
		blend: "source-over",
		brightness: 100,
		contrast: 100,
		saturate: 100,
		blur: 0,
		grayscale: 0,
		hue: 0
	};
}
function makeDraw(docW, docH) {
	return {
		id: uid(),
		type: "draw",
		name: "Trazo",
		x: docW / 2,
		y: docH / 2,
		rotation: 0,
		opacity: 1,
		locked: false,
		visible: true,
		blend: "source-over",
		strokes: []
	};
}
function text(docW, docH, fill, partial) {
	const layer = makeText(docW, docH, fill, partial);
	layer.name = (partial.text ?? layer.text).split("\n")[0]?.slice(0, 18) || "Texto";
	return layer;
}
function makeDoc(width, height, template) {
	const background = paperBackground();
	const layers = [];
	const docBase = {
		id: uid(),
		name: TEMPLATES.find((t) => t.id === template)?.name ?? "Sin título",
		width,
		height,
		background,
		layers,
		updatedAt: Date.now()
	};
	if (template === "blank") return docBase;
	if (template === "cita") {
		docBase.background = {
			kind: "solid",
			color: "#1a1408",
			color2: "#e8a317",
			angle: 0
		};
		layers.push(text(width, height, "#f6f1e7", {
			text: "La forma\nsigue a la idea.",
			fontFamily: "Fraunces",
			italic: true,
			fontWeight: 560,
			fontSize: Math.round(Math.min(width, height) * .11),
			y: height * .46,
			lineHeight: 1.05
		}), text(width, height, "#e8a317", {
			text: "LIENZO",
			fontFamily: "Outfit",
			fontWeight: 600,
			fontSize: Math.round(Math.min(width, height) * .035),
			letterSpacing: Math.round(Math.min(width, height) * .012),
			y: height * .72,
			textCase: "upper"
		}));
	}
	if (template === "oferta") {
		docBase.background = {
			kind: "solid",
			color: "#f4efe6",
			color2: "#e8a317",
			angle: 0
		};
		const seal = makeShape(width, height, "star");
		seal.width = Math.min(width, height) * .62;
		seal.height = seal.width;
		seal.y = height * .42;
		layers.push(seal, text(width, height, "#1a1408", {
			text: "−40%",
			fontFamily: "Archivo Black",
			fontSize: Math.round(Math.min(width, height) * .16),
			y: height * .4,
			width: width * .7
		}), text(width, height, "#1a1408", {
			text: "solo hoy",
			fontFamily: "Fraunces",
			italic: true,
			fontWeight: 560,
			fontSize: Math.round(Math.min(width, height) * .055),
			y: height * .72
		}));
	}
	if (template === "miniatura") {
		docBase.background = {
			kind: "linear",
			color: "#14120f",
			color2: "#6a4514",
			angle: 118
		};
		const bar = makeShape(width, height, "rect");
		bar.fill = "#e8a317";
		bar.width = width;
		bar.height = Math.max(28, height * .045);
		bar.radius = 0;
		bar.x = width / 2;
		bar.y = height - bar.height / 2;
		layers.push(bar, text(width, height, "#f6f1e7", {
			text: "HAZLO\nGRANDE",
			fontFamily: "Anton",
			fontSize: Math.round(Math.min(width, height) * .16),
			y: height * .42,
			lineHeight: .92,
			width: width * .88,
			effect: "soft"
		}));
	}
	if (template === "logo") {
		docBase.background = {
			kind: "solid",
			color: "#f6f1e7",
			color2: "#1a1408",
			angle: 0
		};
		layers.push(text(width, height, "#1a1408", {
			text: "NORTE",
			fontFamily: "Archivo Black",
			fontSize: Math.round(Math.min(width, height) * .16),
			y: height * .46,
			letterSpacing: -2
		}), text(width, height, "#8d6b4a", {
			text: "estudio",
			fontFamily: "Fraunces",
			italic: true,
			fontWeight: 560,
			fontSize: Math.round(Math.min(width, height) * .055),
			y: height * .6
		}));
	}
	if (template === "historia") {
		docBase.background = {
			kind: "radial",
			color: "#3a2c1c",
			color2: "#12110f",
			angle: 0
		};
		layers.push(text(width, height, "#e8a317", {
			text: "NUEVO",
			fontFamily: "Teko",
			fontWeight: 600,
			fontSize: Math.round(width * .09),
			letterSpacing: width * .02,
			y: height * .22,
			textCase: "upper"
		}), text(width, height, "#f6f1e7", {
			text: "Colección\nde noche",
			fontFamily: "Fraunces",
			fontWeight: 560,
			fontSize: Math.round(width * .12),
			y: height * .4,
			lineHeight: 1.02,
			width: width * .8
		}));
	}
	return docBase;
}
function displayText(layer) {
	const raw = layer.text ?? "";
	if (layer.textCase === "upper") return raw.toUpperCase();
	if (layer.textCase === "lower") return raw.toLowerCase();
	if (layer.textCase === "title") return raw.replace(/\S+/g, (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
	return raw;
}
async function compressImage(file) {
	const blobUrl = URL.createObjectURL(file);
	try {
		const img = await loadHtmlImage(blobUrl);
		const scale = Math.min(1, 1400 / Math.max(img.width, img.height));
		const canvas = document.createElement("canvas");
		canvas.width = Math.max(1, Math.round(img.width * scale));
		canvas.height = Math.max(1, Math.round(img.height * scale));
		const ctx = canvas.getContext("2d");
		if (!ctx) throw new Error("Sin lienzo");
		ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
		return {
			src: canvas.toDataURL("image/jpeg", .85),
			w: canvas.width,
			h: canvas.height
		};
	} finally {
		URL.revokeObjectURL(blobUrl);
	}
}
function loadHtmlImage(src) {
	return new Promise((resolve, reject) => {
		const img = new Image();
		img.onload = () => resolve(img);
		img.onerror = () => reject(/* @__PURE__ */ new Error("No se pudo leer la imagen"));
		img.src = src;
	});
}
var imageCache = /* @__PURE__ */ new Map();
function renderScene(ctx, doc, onImage) {
	ctx.clearRect(0, 0, doc.width, doc.height);
	drawBackground(ctx, doc);
	const metrics = [];
	for (const layer of doc.layers) {
		if (!layer.visible || layer.opacity <= 0) continue;
		ctx.save();
		ctx.globalAlpha = layer.opacity;
		ctx.globalCompositeOperation = layer.blend;
		const metric = drawLayer(ctx, doc, layer, onImage);
		if (metric) metrics.push(metric);
		ctx.restore();
	}
	return metrics;
}
function drawLayer(ctx, doc, layer, onImage) {
	if (layer.type === "text") return drawText(ctx, layer);
	if (layer.type === "shape") return drawShape(ctx, layer);
	if (layer.type === "image") return drawImageLayer(ctx, layer, onImage);
	return drawInk(ctx, doc, layer);
}
function drawBackground(ctx, doc) {
	const { width: w, height: h, background: bg } = doc;
	if (bg.kind === "linear") {
		ctx.fillStyle = linear(ctx, w, h, bg.angle, bg.color, bg.color2);
		ctx.fillRect(0, 0, w, h);
		return;
	}
	if (bg.kind === "radial") {
		const g = ctx.createRadialGradient(w / 2, h / 2, w * .05, w / 2, h / 2, Math.max(w, h) * .72);
		g.addColorStop(0, bg.color);
		g.addColorStop(1, bg.color2);
		ctx.fillStyle = g;
		ctx.fillRect(0, 0, w, h);
		return;
	}
	ctx.fillStyle = bg.color;
	ctx.fillRect(0, 0, w, h);
	if (bg.kind === "solid") return;
	const step = Math.max(24, Math.round(Math.min(w, h) / 16));
	ctx.save();
	ctx.strokeStyle = bg.color2;
	ctx.fillStyle = bg.color2;
	ctx.globalAlpha = .55;
	ctx.lineWidth = Math.max(2, w / 420);
	if (bg.kind === "grid") {
		ctx.beginPath();
		for (let x = step; x < w; x += step) {
			ctx.moveTo(x, 0);
			ctx.lineTo(x, h);
		}
		for (let y = step; y < h; y += step) {
			ctx.moveTo(0, y);
			ctx.lineTo(w, y);
		}
		ctx.stroke();
	} else if (bg.kind === "dots") {
		const r = Math.max(2.5, step / 9);
		for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) {
			ctx.beginPath();
			ctx.arc(x, y, r, 0, Math.PI * 2);
			ctx.fill();
		}
	} else if (bg.kind === "diagonal") {
		ctx.beginPath();
		for (let i = -h; i < w + h; i += step) {
			ctx.moveTo(i, 0);
			ctx.lineTo(i - h, h);
		}
		ctx.stroke();
	}
	ctx.restore();
}
function linear(ctx, w, h, angle, from, to) {
	const rad = angle * Math.PI / 180;
	const cx = w / 2;
	const cy = h / 2;
	const len = Math.abs(w * Math.cos(rad)) + Math.abs(h * Math.sin(rad));
	const g = ctx.createLinearGradient(cx - Math.cos(rad) * len * .5, cy - Math.sin(rad) * len * .5, cx + Math.cos(rad) * len * .5, cy + Math.sin(rad) * len * .5);
	g.addColorStop(0, from);
	g.addColorStop(1, to);
	return g;
}
function localLinear(ctx, w, h, angle, from, to) {
	const rad = angle * Math.PI / 180;
	const len = Math.max(w, h);
	const g = ctx.createLinearGradient(-Math.cos(rad) * len * .5, -Math.sin(rad) * len * .5, Math.cos(rad) * len * .5, Math.sin(rad) * len * .5);
	g.addColorStop(0, from);
	g.addColorStop(1, to);
	return g;
}
function fontOf(layer) {
	return `${layer.italic ? "italic" : "normal"} ${layer.fontWeight} ${layer.fontSize}px "${layer.fontFamily}", sans-serif`;
}
function setSpacing(ctx, px) {
	ctx.letterSpacing = `${px}px`;
}
function wrapLines(ctx, text, maxWidth) {
	const lines = [];
	for (const paragraph of text.split("\n")) {
		const words = paragraph.split(" ");
		let line = "";
		for (const word of words) {
			const test = line ? `${line} ${word}` : word;
			if (line && ctx.measureText(test).width > maxWidth) {
				lines.push(line);
				line = word;
			} else line = test;
		}
		lines.push(line);
	}
	return lines.length ? lines : [""];
}
function shade(hex, amount) {
	const n = hex.replace("#", "");
	if (n.length < 6) return hex;
	const pick = (i) => Math.max(0, Math.min(255, Math.round(parseInt(n.slice(i, i + 2), 16) * amount)));
	return `#${[
		pick(0),
		pick(2),
		pick(4)
	].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}
function textFill(ctx, layer, w, h) {
	if (!layer.useGradient) return layer.fill;
	return localLinear(ctx, w, h, layer.gradientAngle, layer.gradientFrom, layer.gradientTo);
}
function drawText(ctx, layer) {
	const content = displayText(layer);
	ctx.font = fontOf(layer);
	setSpacing(ctx, layer.letterSpacing);
	ctx.textBaseline = "alphabetic";
	if (Math.abs(layer.curve) >= 4) return drawCurved(ctx, layer, content.replace(/\n/g, " "));
	const lines = wrapLines(ctx, content, Math.max(20, layer.width));
	const lineH = layer.fontSize * layer.lineHeight;
	let blockW = 0;
	const widths = lines.map((line) => {
		const width = ctx.measureText(line).width;
		blockW = Math.max(blockW, width);
		return width;
	});
	const blockH = Math.max(lineH, lines.length * lineH);
	const pad = layer.highlight ? layer.highlightPad : 0;
	ctx.save();
	ctx.translate(layer.x, layer.y);
	ctx.rotate(layer.rotation * Math.PI / 180);
	if (layer.highlight) {
		roundRect(ctx, -blockW / 2 - pad, -blockH / 2 - pad, blockW + pad * 2, blockH + pad * 2, layer.highlightRadius);
		ctx.fillStyle = layer.highlight;
		ctx.fill();
	}
	const start = -blockH / 2 + layer.fontSize * .82;
	const paint = (mode) => {
		lines.forEach((line, i) => {
			const x = lineX(widths[i] ?? 0, blockW, layer.align);
			const y = start + i * lineH;
			if (mode === "fill") ctx.fillText(line, x, y);
			else ctx.strokeText(line, x, y);
		});
	};
	paintEffects(ctx, layer, blockW, blockH, paint);
	if (layer.underline || layer.strike) {
		ctx.save();
		ctx.shadowColor = "transparent";
		ctx.strokeStyle = layer.fill;
		ctx.lineWidth = Math.max(1, layer.fontSize / 14);
		lines.forEach((_line, i) => {
			const x = lineX(widths[i] ?? 0, blockW, layer.align);
			const y = start + i * lineH;
			const width = widths[i] ?? 0;
			ctx.beginPath();
			if (layer.underline) {
				const uy = y + layer.fontSize * .16;
				ctx.moveTo(x, uy);
				ctx.lineTo(x + width, uy);
			}
			if (layer.strike) {
				const sy = y - layer.fontSize * .28;
				ctx.moveTo(x, sy);
				ctx.lineTo(x + width, sy);
			}
			ctx.stroke();
		});
		ctx.restore();
	}
	ctx.restore();
	return box(layer, Math.max(blockW, 8) + pad * 2, Math.max(blockH, layer.fontSize) + pad * 2);
}
function lineX(lineWidth, blockW, align) {
	if (align === "center") return -lineWidth / 2;
	if (align === "right") return blockW / 2 - lineWidth;
	return -blockW / 2;
}
function drawCurved(ctx, layer, text) {
	const chars = [...text];
	ctx.font = fontOf(layer);
	setSpacing(ctx, 0);
	const widths = chars.map((ch) => ctx.measureText(ch).width + layer.letterSpacing);
	const total = widths.reduce((sum, w) => sum + w, 0) || 1;
	const arc = Math.max(-220, Math.min(220, layer.curve)) * Math.PI / 180;
	const abs = Math.max(.08, Math.abs(arc));
	const radius = total / abs;
	const sign = arc >= 0 ? 1 : -1;
	ctx.save();
	ctx.translate(layer.x, layer.y);
	ctx.rotate(layer.rotation * Math.PI / 180);
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	const paint = (mode) => {
		let theta = -abs / 2;
		chars.forEach((ch, i) => {
			const half = (widths[i] ?? 0) / radius / 2;
			theta += half;
			ctx.save();
			ctx.rotate(sign * theta);
			ctx.translate(0, sign * -radius);
			if (mode === "fill") ctx.fillText(ch, 0, 0);
			else ctx.strokeText(ch, 0, 0);
			ctx.restore();
			theta += half;
		});
	};
	paintEffects(ctx, layer, total, layer.fontSize * 2, paint);
	ctx.restore();
	const chord = 2 * radius * Math.sin(abs / 2);
	const sagitta = radius * (1 - Math.cos(abs / 2));
	return box(layer, Math.max(chord, layer.fontSize) + layer.fontSize, sagitta + layer.fontSize * 2.2);
}
function paintEffects(ctx, layer, w, h, paint) {
	const effect = layer.effect;
	const main = () => {
		ctx.fillStyle = textFill(ctx, layer, w, h);
		paint("fill");
	};
	if (effect === "echo") for (let i = 4; i >= 1; i -= 1) {
		ctx.save();
		ctx.globalAlpha *= .16;
		ctx.translate(i * layer.fontSize * .07, i * layer.fontSize * .045);
		ctx.fillStyle = layer.fill;
		paint("fill");
		ctx.restore();
	}
	if (effect === "glitch") {
		ctx.save();
		ctx.translate(-layer.fontSize * .055, 0);
		ctx.fillStyle = "#3ecfcf";
		paint("fill");
		ctx.restore();
		ctx.save();
		ctx.translate(layer.fontSize * .055, 0);
		ctx.fillStyle = "#e23d6a";
		paint("fill");
		ctx.restore();
	}
	if (effect === "retro" || effect === "longshadow") {
		const steps = effect === "longshadow" ? 26 : 7;
		const col = shade(layer.fill, .42);
		const step = effect === "longshadow" ? Math.max(1.2, layer.fontSize * .035) : Math.max(1.5, layer.fontSize * .045);
		for (let i = steps; i >= 1; i -= 1) {
			ctx.save();
			ctx.translate(i * step, i * step);
			ctx.fillStyle = col;
			paint("fill");
			ctx.restore();
		}
	}
	ctx.save();
	if (effect === "neon") {
		ctx.shadowColor = layer.fill;
		ctx.shadowBlur = layer.fontSize * .55;
		main();
		ctx.shadowBlur = layer.fontSize * .18;
		main();
	} else if (effect === "soft") {
		ctx.shadowColor = "rgba(18,17,15,0.45)";
		ctx.shadowBlur = layer.fontSize * .22;
		ctx.shadowOffsetY = layer.fontSize * .06;
		main();
	} else if (effect !== "hollow") {
		if (effect === "none" || effect === "outline") {
			ctx.shadowColor = layer.shadowColor;
			ctx.shadowBlur = layer.shadowBlur;
			ctx.shadowOffsetX = layer.shadowX;
			ctx.shadowOffsetY = layer.shadowY;
		}
		main();
	}
	const strokeWidth = layer.strokeWidth > 0 ? layer.strokeWidth : effect === "outline" || effect === "hollow" ? Math.max(2, layer.fontSize * .045) : 0;
	if (strokeWidth > 0) {
		ctx.shadowColor = "transparent";
		ctx.lineWidth = strokeWidth;
		ctx.lineJoin = "round";
		ctx.strokeStyle = layer.stroke || layer.fill;
		paint("stroke");
	}
	ctx.restore();
}
function drawShape(ctx, layer) {
	ctx.save();
	ctx.translate(layer.x, layer.y);
	ctx.rotate(layer.rotation * Math.PI / 180);
	const fill = layer.useGradient ? localLinear(ctx, layer.width, layer.height, layer.gradientAngle, layer.gradientFrom, layer.gradientTo) : layer.fill;
	traceShape(ctx, layer);
	if (layer.shape !== "line" && layer.shape !== "ring") {
		ctx.fillStyle = fill;
		ctx.fill();
	}
	const strokeW = layer.shape === "line" || layer.shape === "ring" ? Math.max(layer.strokeWidth, layer.shape === "line" ? Math.max(6, layer.height * .35) : Math.max(10, Math.min(layer.width, layer.height) * .08)) : layer.strokeWidth;
	if (strokeW > 0) {
		ctx.lineWidth = strokeW;
		ctx.lineJoin = "round";
		ctx.lineCap = "round";
		ctx.strokeStyle = layer.shape === "line" || layer.shape === "ring" ? fill : layer.stroke;
		ctx.stroke();
	}
	ctx.restore();
	const minH = layer.shape === "line" ? Math.max(layer.height, 24) : layer.height;
	return box(layer, layer.width, minH);
}
function traceShape(ctx, layer) {
	const w = layer.width;
	const h = layer.height;
	ctx.beginPath();
	if (layer.shape === "rect") {
		roundRect(ctx, -w / 2, -h / 2, w, h, Math.max(0, layer.radius));
		return;
	}
	if (layer.shape === "ellipse" || layer.shape === "ring") {
		ctx.ellipse(0, 0, Math.max(1, w / 2), Math.max(1, h / 2), 0, 0, Math.PI * 2);
		return;
	}
	if (layer.shape === "line") {
		ctx.moveTo(-w / 2, 0);
		ctx.lineTo(w / 2, 0);
		return;
	}
	if (layer.shape === "triangle") {
		ctx.moveTo(0, -h / 2);
		ctx.lineTo(w / 2, h / 2);
		ctx.lineTo(-w / 2, h / 2);
		ctx.closePath();
		return;
	}
	if (layer.shape === "diamond") {
		polygon(ctx, 4, w, h);
		return;
	}
	if (layer.shape === "hex") {
		polygon(ctx, 6, w, h);
		return;
	}
	if (layer.shape === "star") {
		star(ctx, w, h);
		return;
	}
	if (layer.shape === "heart") {
		heart(ctx, w, h);
		return;
	}
	if (layer.shape === "arrow") {
		const shaft = h * .36;
		ctx.moveTo(-w / 2, -shaft / 2);
		ctx.lineTo(w * .12, -shaft / 2);
		ctx.lineTo(w * .12, -h / 2);
		ctx.lineTo(w / 2, 0);
		ctx.lineTo(w * .12, h / 2);
		ctx.lineTo(w * .12, shaft / 2);
		ctx.lineTo(-w / 2, shaft / 2);
		ctx.closePath();
	}
}
function polygon(ctx, sides, w, h) {
	for (let i = 0; i < sides; i += 1) {
		const a = -Math.PI / 2 + i * 2 * Math.PI / sides;
		const x = Math.cos(a) * (w / 2);
		const y = Math.sin(a) * (h / 2);
		if (i === 0) ctx.moveTo(x, y);
		else ctx.lineTo(x, y);
	}
	ctx.closePath();
}
function star(ctx, w, h) {
	const points = 5;
	for (let i = 0; i < 10; i += 1) {
		const outer = i % 2 === 0;
		const a = -Math.PI / 2 + i * Math.PI / points;
		const x = Math.cos(a) * (outer ? w / 2 : w / 2 * .42);
		const y = Math.sin(a) * (outer ? h / 2 : h / 2 * .42);
		if (i === 0) ctx.moveTo(x, y);
		else ctx.lineTo(x, y);
	}
	ctx.closePath();
}
function heart(ctx, w, h) {
	ctx.moveTo(0, h * .32);
	ctx.bezierCurveTo(w * .55, -h * .05, w * .32, -h * .48, 0, -h * .14);
	ctx.bezierCurveTo(-w * .32, -h * .48, -w * .55, -h * .05, 0, h * .32);
	ctx.closePath();
}
function roundRect(ctx, x, y, w, h, r) {
	const radius = Math.min(Math.max(0, r), w / 2, h / 2);
	ctx.beginPath();
	ctx.moveTo(x + radius, y);
	ctx.arcTo(x + w, y, x + w, y + h, radius);
	ctx.arcTo(x + w, y + h, x, y + h, radius);
	ctx.arcTo(x, y + h, x, y, radius);
	ctx.arcTo(x, y, x + w, y, radius);
	ctx.closePath();
}
function drawImageLayer(ctx, layer, onImage) {
	const img = ensureImage(layer.src, onImage);
	ctx.save();
	ctx.translate(layer.x, layer.y);
	ctx.rotate(layer.rotation * Math.PI / 180);
	if (img) {
		ctx.filter = `brightness(${layer.brightness}%) contrast(${layer.contrast}%) saturate(${layer.saturate}%) blur(${layer.blur}px) grayscale(${layer.grayscale}%) hue-rotate(${layer.hue}deg)`;
		ctx.drawImage(img, -layer.width / 2, -layer.height / 2, layer.width, layer.height);
		ctx.filter = "none";
	} else {
		ctx.fillStyle = "#d9cbb8";
		ctx.fillRect(-layer.width / 2, -layer.height / 2, layer.width, layer.height);
	}
	ctx.restore();
	return box(layer, layer.width, layer.height);
}
function ensureImage(src, onImage) {
	let img = imageCache.get(src);
	if (!img) {
		img = new Image();
		img.onload = onImage;
		img.src = src;
		imageCache.set(src, img);
	}
	return img.complete && img.naturalWidth > 0 ? img : null;
}
var scratch = null;
function drawInk(ctx, doc, layer) {
	if (!layer.strokes.length) return null;
	if (!scratch) scratch = document.createElement("canvas");
	if (scratch.width !== doc.width || scratch.height !== doc.height) {
		scratch.width = doc.width;
		scratch.height = doc.height;
	}
	const off = scratch.getContext("2d");
	if (!off) return null;
	off.clearRect(0, 0, doc.width, doc.height);
	off.lineCap = "round";
	off.lineJoin = "round";
	for (const stroke of layer.strokes) {
		if (stroke.points.length === 0) continue;
		off.globalCompositeOperation = stroke.erase ? "destination-out" : "source-over";
		off.strokeStyle = stroke.color;
		off.lineWidth = stroke.size;
		traceStroke(off, stroke.points);
		off.stroke();
	}
	ctx.drawImage(scratch, 0, 0);
	const bounds = strokeBounds(layer);
	if (!bounds) return null;
	return {
		id: layer.id,
		cx: bounds.x + bounds.w / 2,
		cy: bounds.y + bounds.h / 2,
		w: bounds.w,
		h: bounds.h,
		rot: 0,
		locked: layer.locked
	};
}
function traceStroke(ctx, points) {
	ctx.beginPath();
	ctx.moveTo(points[0].x, points[0].y);
	if (points.length === 1) {
		ctx.lineTo(points[0].x + .2, points[0].y);
		return;
	}
	for (let i = 1; i < points.length - 1; i += 1) {
		const midX = (points[i].x + points[i + 1].x) / 2;
		const midY = (points[i].y + points[i + 1].y) / 2;
		ctx.quadraticCurveTo(points[i].x, points[i].y, midX, midY);
	}
	const last = points[points.length - 1];
	ctx.lineTo(last.x, last.y);
}
function strokeBounds(layer) {
	let minX = 1e400;
	let minY = 1e400;
	let maxX = -1e400;
	let maxY = -1e400;
	for (const stroke of layer.strokes) {
		if (stroke.erase) continue;
		for (const p of stroke.points) {
			minX = Math.min(minX, p.x);
			minY = Math.min(minY, p.y);
			maxX = Math.max(maxX, p.x);
			maxY = Math.max(maxY, p.y);
		}
	}
	if (!Number.isFinite(minX)) return null;
	const pad = 16;
	return {
		x: minX - pad,
		y: minY - pad,
		w: maxX - minX + 32,
		h: maxY - minY + 32
	};
}
function box(layer, w, h) {
	return {
		id: layer.id,
		cx: layer.x,
		cy: layer.y,
		w: Math.max(8, w),
		h: Math.max(8, h),
		rot: layer.rotation,
		locked: layer.locked
	};
}
function hitTest(metrics, x, y) {
	for (let i = metrics.length - 1; i >= 0; i -= 1) {
		const m = metrics[i];
		if (m.locked) continue;
		const dx = x - m.cx;
		const dy = y - m.cy;
		const rad = -m.rot * Math.PI / 180;
		const lx = dx * Math.cos(rad) - dy * Math.sin(rad);
		const ly = dx * Math.sin(rad) + dy * Math.cos(rad);
		if (Math.abs(lx) <= m.w / 2 && Math.abs(ly) <= m.h / 2) return m.id;
	}
	return null;
}
async function exportDataUrl(doc, type) {
	await waitForImages(doc);
	if (document.fonts?.ready) await document.fonts.ready;
	const canvas = document.createElement("canvas");
	const maxEdge = 2048;
	const edge = Math.max(doc.width, doc.height);
	const q = edge > maxEdge ? maxEdge / edge : 1;
	canvas.width = Math.max(1, Math.round(doc.width * q));
	canvas.height = Math.max(1, Math.round(doc.height * q));
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("Sin lienzo");
	ctx.setTransform(q, 0, 0, q, 0, 0);
	renderScene(ctx, doc, () => {});
	return canvas.toDataURL(type, .92);
}
function makeThumb(doc) {
	const canvas = document.createElement("canvas");
	const scale = 360 / Math.max(doc.width, doc.height);
	canvas.width = Math.max(1, Math.round(doc.width * scale));
	canvas.height = Math.max(1, Math.round(doc.height * scale));
	const ctx = canvas.getContext("2d");
	if (!ctx) return "";
	ctx.setTransform(scale, 0, 0, scale, 0, 0);
	renderScene(ctx, doc, () => {});
	return canvas.toDataURL("image/jpeg", .72);
}
function waitForImages(doc) {
	const pending = doc.layers.flatMap((layer) => {
		if (layer.type !== "image") return [];
		const img = imageCache.get(layer.src);
		if (img?.complete) return [];
		return [new Promise((resolve) => {
			const el = img ?? new Image();
			if (!img) {
				el.src = layer.src;
				imageCache.set(layer.src, el);
			}
			if (el.complete) resolve();
			else {
				el.onload = () => resolve();
				el.onerror = () => resolve();
			}
		})];
	});
	return Promise.all(pending);
}
async function saveExport(filename, dataUrl) {
	const native = window.LienzoNative;
	if (native?.saveImage) {
		native.saveImage(filename, dataUrl);
		return "apk";
	}
	const blob = await (await fetch(dataUrl)).blob();
	const file = new File([blob], filename, { type: blob.type });
	if (navigator.canShare?.({ files: [file] })) try {
		await navigator.share({
			files: [file],
			title: filename
		});
		return "share";
	} catch {}
	const a = document.createElement("a");
	a.href = dataUrl;
	a.download = filename;
	a.click();
	return "download";
}
var KEY = "lienzo.v1";
var persistTimer = 0;
var thumbTimer = 0;
function strip(project) {
	const { thumb: _thumb, ...doc } = project;
	return doc;
}
function persist(projects) {
	try {
		localStorage.setItem(KEY, JSON.stringify({ projects }));
	} catch {
		try {
			localStorage.setItem(KEY, JSON.stringify({ projects: projects.map((p) => ({
				...p,
				thumb: ""
			})) }));
		} catch {}
	}
}
var useStudio = create((set, get) => {
	const schedulePersist = () => {
		window.clearTimeout(persistTimer);
		persistTimer = window.setTimeout(() => persist(get().projects), 350);
	};
	const scheduleThumb = () => {
		window.clearTimeout(thumbTimer);
		thumbTimer = window.setTimeout(() => {
			const { projects, activeId } = get();
			const doc = projects.find((p) => p.id === activeId);
			if (!doc) {
				persist(projects);
				return;
			}
			const thumb = makeThumb(doc);
			const next = projects.map((p) => p.id === doc.id ? {
				...p,
				thumb,
				updatedAt: Date.now()
			} : p);
			set({ projects: next });
			persist(next);
		}, 500);
	};
	const updateActive = (recipe, touch = true) => {
		const { projects, activeId } = get();
		if (!activeId) return;
		set({ projects: projects.map((p) => p.id === activeId ? recipe(p) : p) });
		if (touch) scheduleThumb();
		else schedulePersist();
	};
	const current = () => get().projects.find((p) => p.id === get().activeId) ?? null;
	return {
		ready: false,
		projects: [],
		activeId: null,
		selectedId: null,
		tool: "select",
		sheet: false,
		brush: {
			color: "#1a1408",
			size: 14,
			erase: false
		},
		past: [],
		future: [],
		notice: "",
		boot: () => {
			if (get().ready) return;
			let projects = [];
			try {
				const raw = localStorage.getItem(KEY);
				if (raw) {
					const parsed = JSON.parse(raw);
					if (Array.isArray(parsed.projects)) projects = parsed.projects;
				}
			} catch {
				projects = [];
			}
			set({
				projects,
				ready: true
			});
		},
		openNew: (doc) => {
			const project = {
				...doc,
				thumb: ""
			};
			set({
				projects: [project, ...get().projects].slice(0, 16),
				activeId: project.id,
				selectedId: project.layers.at(-1)?.id ?? null,
				past: [],
				future: [],
				tool: "select",
				sheet: project.layers.some((layer) => layer.type === "text")
			});
			scheduleThumb();
		},
		openProject: (id) => {
			if (!get().projects.find((p) => p.id === id)) return;
			set({
				activeId: id,
				selectedId: null,
				past: [],
				future: [],
				tool: "select",
				sheet: false
			});
		},
		close: () => {
			scheduleThumb();
			set({
				activeId: null,
				selectedId: null,
				sheet: false,
				tool: "select"
			});
		},
		deleteProject: (id) => {
			const projects = get().projects.filter((p) => p.id !== id);
			set({
				projects,
				activeId: get().activeId === id ? null : get().activeId
			});
			persist(projects);
		},
		commit: () => {
			const doc = current();
			if (!doc) return;
			const snap = JSON.stringify(strip(doc));
			set({
				past: [...get().past, snap].slice(-30),
				future: []
			});
		},
		undo: () => {
			const { past, future, activeId } = get();
			const doc = current();
			if (!doc || !past.length || !activeId) return;
			const prev = past[past.length - 1];
			const restored = JSON.parse(prev);
			const nextFuture = [JSON.stringify(strip(doc)), ...future].slice(0, 30);
			updateActive(() => ({
				...restored,
				thumb: doc.thumb
			}), true);
			set({
				past: past.slice(0, -1),
				future: nextFuture,
				selectedId: null
			});
		},
		redo: () => {
			const { past, future } = get();
			const doc = current();
			if (!doc || !future.length) return;
			const next = future[0];
			const restored = JSON.parse(next);
			set({
				past: [...past, JSON.stringify(strip(doc))].slice(-30),
				future: future.slice(1)
			});
			updateActive(() => ({
				...restored,
				thumb: doc.thumb
			}), true);
		},
		patchDoc: (partial) => {
			updateActive((doc) => ({
				...doc,
				...partial,
				updatedAt: Date.now()
			}));
		},
		patchLayer: (id, partial) => {
			updateActive((doc) => ({
				...doc,
				updatedAt: Date.now(),
				layers: doc.layers.map((layer) => layer.id === id ? {
					...layer,
					...partial
				} : layer)
			}));
		},
		select: (id) => {
			const layer = current()?.layers.find((item) => item.id === id);
			const tool = layer?.type === "text" ? "text" : layer?.type === "shape" ? "shape" : layer?.type === "image" ? "image" : layer?.type === "draw" ? "draw" : get().tool === "draw" ? "draw" : "select";
			set({
				selectedId: id,
				tool: id ? tool : get().tool,
				sheet: Boolean(id) || get().sheet
			});
		},
		setTool: (tool) => set({
			tool,
			sheet: tool !== "select"
		}),
		setSheet: (sheet) => set({ sheet }),
		setBrush: (partial) => set({ brush: {
			...get().brush,
			...partial
		} }),
		setNotice: (notice) => set({ notice }),
		addText: () => {
			const doc = current();
			if (!doc) return;
			get().commit();
			const fill = inkFor(doc.background.color);
			const layer = makeText(doc.width, doc.height, fill);
			updateActive((project) => ({
				...project,
				layers: [...project.layers, layer],
				updatedAt: Date.now()
			}));
			set({
				selectedId: layer.id,
				tool: "text",
				sheet: true
			});
		},
		addShape: (shape = "rect") => {
			const doc = current();
			if (!doc) return;
			get().commit();
			const layer = makeShape(doc.width, doc.height, shape);
			updateActive((project) => ({
				...project,
				layers: [...project.layers, layer],
				updatedAt: Date.now()
			}));
			set({
				selectedId: layer.id,
				tool: "shape",
				sheet: true
			});
		},
		addImage: (src, w, h) => {
			const doc = current();
			if (!doc) return;
			get().commit();
			const layer = makeImage(doc.width, doc.height, src, w, h);
			updateActive((project) => ({
				...project,
				layers: [...project.layers, layer],
				updatedAt: Date.now()
			}));
			set({
				selectedId: layer.id,
				tool: "image",
				sheet: true
			});
		},
		beginStroke: (x, y) => {
			const doc = current();
			if (!doc) return;
			const brush = get().brush;
			const selected = doc.layers.find((layer) => layer.id === get().selectedId && layer.type === "draw");
			const point = {
				x,
				y
			};
			if (selected && selected.type === "draw") {
				updateActive((project) => ({
					...project,
					layers: project.layers.map((layer) => layer.id === selected.id && layer.type === "draw" ? {
						...layer,
						strokes: [...layer.strokes, {
							color: brush.color,
							size: brush.size,
							erase: brush.erase,
							points: [point]
						}]
					} : layer)
				}));
				return;
			}
			const layer = makeDraw(doc.width, doc.height);
			layer.strokes = [{
				color: brush.color,
				size: brush.size,
				erase: brush.erase,
				points: [point]
			}];
			updateActive((project) => ({
				...project,
				layers: [...project.layers, layer]
			}));
			set({
				selectedId: layer.id,
				tool: "draw",
				sheet: true
			});
		},
		extendStroke: (x, y) => {
			const id = get().selectedId;
			if (!id) return;
			updateActive((project) => ({
				...project,
				layers: project.layers.map((layer) => {
					if (layer.id !== id || layer.type !== "draw" || layer.strokes.length === 0) return layer;
					const strokes = layer.strokes.slice();
					const last = strokes[strokes.length - 1];
					strokes[strokes.length - 1] = {
						...last,
						points: [...last.points, {
							x,
							y
						}]
					};
					return {
						...layer,
						strokes
					};
				})
			}));
		},
		endStroke: () => {
			const id = get().selectedId;
			if (!id) return;
			let removed = false;
			updateActive((project) => ({
				...project,
				layers: project.layers.flatMap((layer) => {
					if (layer.id !== id || layer.type !== "draw") return [layer];
					const strokes = layer.strokes.filter((stroke) => stroke.points.length > 1);
					if (!strokes.length) {
						removed = true;
						return [];
					}
					return [{
						...layer,
						strokes
					}];
				})
			}));
			if (removed) set({ selectedId: null });
		},
		deleteSelected: () => {
			const id = get().selectedId;
			if (!id) return;
			get().commit();
			updateActive((project) => ({
				...project,
				layers: project.layers.filter((layer) => layer.id !== id)
			}));
			set({ selectedId: null });
		},
		duplicateSelected: () => {
			const doc = current();
			const id = get().selectedId;
			if (!doc || !id) return;
			const layer = doc.layers.find((item) => item.id === id);
			if (!layer) return;
			get().commit();
			const copy = {
				...layer,
				id: crypto.randomUUID(),
				name: `${layer.name} copia`,
				x: layer.x + 24,
				y: layer.y + 24
			};
			if (copy.type === "draw") copy.strokes = layer.type === "draw" ? layer.strokes.map((stroke) => ({
				...stroke,
				points: stroke.points.map((p) => ({ ...p }))
			})) : [];
			updateActive((project) => ({
				...project,
				layers: [...project.layers, copy]
			}));
			set({ selectedId: copy.id });
		},
		moveSelected: (dir) => {
			const id = get().selectedId;
			if (!id) return;
			get().commit();
			updateActive((project) => {
				const index = project.layers.findIndex((layer) => layer.id === id);
				const next = index + dir;
				if (index < 0 || next < 0 || next >= project.layers.length) return project;
				const layers = project.layers.slice();
				const [item] = layers.splice(index, 1);
				layers.splice(next, 0, item);
				return {
					...project,
					layers
				};
			});
		},
		toggleLock: (id) => {
			const layer = current()?.layers.find((item) => item.id === id);
			if (!layer) return;
			get().patchLayer(id, { locked: !layer.locked });
		},
		toggleVisible: (id) => {
			const layer = current()?.layers.find((item) => item.id === id);
			if (!layer) return;
			get().patchLayer(id, { visible: !layer.visible });
		}
	};
});
function activeDoc() {
	const { projects, activeId } = useStudio.getState();
	return projects.find((project) => project.id === activeId) ?? null;
}
function Inspector() {
	const doc = useStudio((s) => s.projects.find((p) => p.id === s.activeId) ?? null);
	const selectedId = useStudio((s) => s.selectedId);
	const tool = useStudio((s) => s.tool);
	const brush = useStudio((s) => s.brush);
	const commit = useStudio((s) => s.commit);
	const patchLayer = useStudio((s) => s.patchLayer);
	const setBrush = useStudio((s) => s.setBrush);
	const addShape = useStudio((s) => s.addShape);
	const addImage = useStudio((s) => s.addImage);
	const select = useStudio((s) => s.select);
	const fileRef = (0, import_react.useRef)(null);
	if (!doc) return null;
	const layer = doc.layers.find((item) => item.id === selectedId) ?? null;
	const onFile = async (file) => {
		if (!file) return;
		const image = await compressImage(file);
		addImage(image.src, image.w, image.h);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col gap-3 overflow-y-auto bg-surface px-3 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold",
					children: layer ? layer.name : tool === "background" ? "Fondo" : "Capas"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							label: "Subir",
							onClick: () => useStudio.getState().moveSelected(1),
							disabled: !layer,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							label: "Bajar",
							onClick: () => useStudio.getState().moveSelected(-1),
							disabled: !layer,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							label: "Duplicar",
							onClick: () => useStudio.getState().duplicateSelected(),
							disabled: !layer,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							label: "Borrar",
							onClick: () => useStudio.getState().deleteSelected(),
							disabled: !layer,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
						})
					]
				})]
			}),
			layer?.type === "text" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInspector, {
				layer,
				onCommit: commit,
				onChange: (partial) => patchLayer(layer.id, partial)
			}),
			layer?.type === "shape" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-5 gap-1",
					children: SHAPES.map((shape) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": shape.label,
						onClick: () => {
							commit();
							patchLayer(layer.id, { shape: shape.id });
						},
						className: `h-10 rounded-md border text-xs ${layer.shape === shape.id ? "border-accent text-accent" : "border-line text-muted"}`,
						children: shape.label.slice(0, 3)
					}, shape.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-10 rounded-md border border-line text-sm",
					onClick: () => addShape(layer.shape),
					children: "Añadir otra forma"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, {
					label: "Relleno",
					value: layer.fill,
					onCommit: commit,
					onChange: (fill) => patchLayer(layer.id, { fill })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-center justify-between text-sm",
					children: ["Degradado", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: layer.useGradient,
						onChange: (event) => {
							commit();
							patchLayer(layer.id, { useGradient: event.target.checked });
						}
					})]
				}),
				layer.useGradient && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, {
						label: "Desde",
						value: layer.gradientFrom,
						onCommit: commit,
						onChange: (gradientFrom) => patchLayer(layer.id, { gradientFrom })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, {
						label: "Hasta",
						value: layer.gradientTo,
						onCommit: commit,
						onChange: (gradientTo) => patchLayer(layer.id, { gradientTo })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
						label: "Ángulo",
						min: 0,
						max: 360,
						value: layer.gradientAngle,
						onCommit: commit,
						onChange: (gradientAngle) => patchLayer(layer.id, { gradientAngle })
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, {
					label: "Contorno",
					value: layer.stroke,
					onCommit: commit,
					onChange: (stroke) => patchLayer(layer.id, { stroke })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					label: "Grosor",
					min: 0,
					max: 48,
					value: layer.strokeWidth,
					onCommit: commit,
					onChange: (strokeWidth) => patchLayer(layer.id, { strokeWidth })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					label: "Radio",
					min: 0,
					max: 240,
					value: layer.radius,
					onCommit: commit,
					onChange: (radius) => patchLayer(layer.id, { radius })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					label: "Ancho",
					min: 12,
					max: doc.width,
					value: layer.width,
					onCommit: commit,
					onChange: (width) => patchLayer(layer.id, { width })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					label: "Alto",
					min: 12,
					max: doc.height,
					value: layer.height,
					onCommit: commit,
					onChange: (height) => patchLayer(layer.id, { height })
				})
			] }),
			layer?.type === "image" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-10 rounded-md bg-accent text-sm font-semibold text-ink",
					onClick: () => fileRef.current?.click(),
					children: "Reemplazar foto"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					label: "Brillo",
					min: 20,
					max: 180,
					value: layer.brightness,
					onCommit: commit,
					onChange: (brightness) => patchLayer(layer.id, { brightness })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					label: "Contraste",
					min: 20,
					max: 180,
					value: layer.contrast,
					onCommit: commit,
					onChange: (contrast) => patchLayer(layer.id, { contrast })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					label: "Saturación",
					min: 0,
					max: 200,
					value: layer.saturate,
					onCommit: commit,
					onChange: (saturate) => patchLayer(layer.id, { saturate })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					label: "Desenfoque",
					min: 0,
					max: 20,
					value: layer.blur,
					onCommit: commit,
					onChange: (blur) => patchLayer(layer.id, { blur })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					label: "Gris",
					min: 0,
					max: 100,
					value: layer.grayscale,
					onCommit: commit,
					onChange: (grayscale) => patchLayer(layer.id, { grayscale })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					label: "Tono",
					min: 0,
					max: 360,
					value: layer.hue,
					onCommit: commit,
					onChange: (hue) => patchLayer(layer.id, { hue })
				})
			] }),
			(tool === "draw" || layer?.type === "draw") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				title: "Pincel",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, {
						label: "Color",
						value: brush.color,
						onCommit: () => {},
						onChange: (color) => setBrush({ color })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
						label: "Grosor",
						min: 2,
						max: 80,
						value: brush.size,
						onCommit: () => {},
						onChange: (size) => setBrush({ size })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
						value: brush.erase ? "erase" : "draw",
						options: [{
							id: "draw",
							label: "Dibujar"
						}, {
							id: "erase",
							label: "Borrar"
						}],
						onChange: (id) => setBrush({ erase: id === "erase" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: "Traza con el dedo sobre el lienzo. Mover para seleccionar de nuevo."
					})
				]
			}),
			tool === "image" && !layer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "h-11 rounded-md bg-accent text-sm font-semibold text-ink",
				onClick: () => fileRef.current?.click(),
				children: "Elegir foto"
			}),
			(tool === "background" || !layer) && tool !== "draw" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackgroundFields, {}),
			layer && layer.type !== "draw" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				title: "Colocación",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "h-10 rounded-md border border-line text-xs",
							onClick: () => {
								commit();
								patchLayer(layer.id, { x: doc.width / 2 });
							},
							children: "Centro horizontal"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "h-10 rounded-md border border-line text-xs",
							onClick: () => {
								commit();
								patchLayer(layer.id, { y: doc.height / 2 });
							},
							children: "Centro vertical"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
						label: "Rotación",
						min: -180,
						max: 180,
						value: layer.rotation,
						onCommit: commit,
						onChange: (rotation) => patchLayer(layer.id, { rotation })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
						label: "Opacidad",
						min: 5,
						max: 100,
						value: Math.round(layer.opacity * 100),
						onCommit: commit,
						onChange: (value) => patchLayer(layer.id, { opacity: value / 100 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
						value: layer.blend,
						options: [
							{
								id: "source-over",
								label: "Normal"
							},
							{
								id: "multiply",
								label: "Multiplica"
							},
							{
								id: "screen",
								label: "Trama"
							},
							{
								id: "overlay",
								label: "Superpone"
							}
						],
						onChange: (blend) => {
							commit();
							patchLayer(layer.id, { blend });
						}
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				title: "Capas",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "flex flex-col gap-1",
					children: [[...doc.layers].reverse().map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `flex items-center gap-1 rounded-md border px-1 ${item.id === selectedId ? "border-accent" : "border-line"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-10 min-w-0 flex-1 truncate px-2 text-left text-sm",
								onClick: () => select(item.id),
								children: item.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								label: item.visible ? "Ocultar" : "Mostrar",
								onClick: () => useStudio.getState().toggleVisible(item.id),
								children: item.visible ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "size-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								label: item.locked ? "Desbloquear" : "Bloquear",
								onClick: () => useStudio.getState().toggleLock(item.id),
								children: item.locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "size-4" })
							})
						]
					}) }, item.id)), doc.layers.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-xs text-muted",
						children: "Sin capas. Añade texto o una forma."
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: fileRef,
				type: "file",
				accept: "image/*",
				className: "hidden",
				onChange: (event) => {
					const file = event.target.files?.[0];
					onFile(file);
					event.target.value = "";
				}
			})
		]
	});
}
function BackgroundFields() {
	const doc = useStudio((s) => s.projects.find((p) => p.id === s.activeId) ?? null);
	const commit = useStudio((s) => s.commit);
	const patchDoc = useStudio((s) => s.patchDoc);
	if (!doc) return null;
	const bg = doc.background;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
		title: "Fondo",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
				value: bg.kind,
				options: [
					{
						id: "solid",
						label: "Sólido"
					},
					{
						id: "linear",
						label: "Lineal"
					},
					{
						id: "radial",
						label: "Radial"
					},
					{
						id: "dots",
						label: "Puntos"
					},
					{
						id: "grid",
						label: "Grilla"
					},
					{
						id: "diagonal",
						label: "Diagonal"
					}
				],
				onChange: (kind) => {
					commit();
					patchDoc({ background: {
						...bg,
						kind
					} });
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, {
				label: "Color",
				value: bg.color,
				onCommit: commit,
				onChange: (color) => patchDoc({ background: {
					...bg,
					color
				} })
			}),
			bg.kind !== "solid" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, {
				label: "Segundo",
				value: bg.color2,
				onCommit: commit,
				onChange: (color2) => patchDoc({ background: {
					...bg,
					color2
				} })
			}),
			(bg.kind === "linear" || bg.kind === "diagonal") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Ángulo",
				min: 0,
				max: 360,
				value: bg.angle,
				onCommit: commit,
				onChange: (angle) => patchDoc({ background: {
					...bg,
					angle
				} })
			})
		]
	});
}
function TextInspector({ layer, onCommit, onChange }) {
	const armed = (0, import_react.useRef)(false);
	const edit = (partial) => {
		if (!armed.current) {
			onCommit();
			armed.current = true;
		}
		onChange(partial);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				value: layer.text,
				rows: 3,
				className: "w-full resize-none rounded-md border border-line bg-bg px-3 py-2 text-sm",
				onFocus: () => {
					armed.current = false;
				},
				onChange: (event) => edit({
					text: event.target.value,
					name: event.target.value.split("\n")[0]?.slice(0, 22) || "Texto"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "truncate text-lg",
				style: { fontFamily: layer.fontFamily },
				children: layer.text || "Aa"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex flex-col gap-1 text-xs text-muted",
				children: ["Familia", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					className: "h-11 rounded-md border border-line bg-bg px-2 text-sm text-fg",
					value: layer.fontFamily,
					onChange: (event) => {
						onCommit();
						onChange({ fontFamily: event.target.value });
					},
					children: FONTS.map((font) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: font.family,
						style: { fontFamily: font.family },
						children: font.label
					}, font.family))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-1 overflow-x-auto pb-1",
				children: FONTS.map((font) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					style: { fontFamily: font.family },
					onClick: () => {
						onCommit();
						onChange({ fontFamily: font.family });
					},
					className: `h-10 shrink-0 rounded-md border px-3 text-sm ${layer.fontFamily === font.family ? "border-accent text-fg" : "border-line text-muted"}`,
					children: font.label
				}, font.family))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Tamaño",
				min: 8,
				max: 420,
				value: layer.fontSize,
				onCommit,
				onChange: (fontSize) => onChange({ fontSize })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Peso",
				min: 400,
				max: 900,
				step: 100,
				value: layer.fontWeight,
				onCommit,
				onChange: (fontWeight) => onChange({ fontWeight })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						on: layer.fontWeight >= 700,
						label: "Negrita",
						onClick: () => {
							onCommit();
							onChange({ fontWeight: layer.fontWeight >= 700 ? 500 : 800 });
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bold, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						on: layer.italic,
						label: "Cursiva",
						onClick: () => {
							onCommit();
							onChange({ italic: !layer.italic });
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Italic, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						on: layer.underline,
						label: "Subrayado",
						onClick: () => {
							onCommit();
							onChange({ underline: !layer.underline });
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Underline, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						on: layer.strike,
						label: "Tachado",
						onClick: () => {
							onCommit();
							onChange({ strike: !layer.strike });
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Strikethrough, { className: "size-4" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						on: layer.align === "left",
						label: "Izquierda",
						onClick: () => {
							onCommit();
							onChange({ align: "left" });
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlignLeft, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						on: layer.align === "center",
						label: "Centro",
						onClick: () => {
							onCommit();
							onChange({ align: "center" });
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlignCenter, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						on: layer.align === "right",
						label: "Derecha",
						onClick: () => {
							onCommit();
							onChange({ align: "right" });
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlignRight, { className: "size-4" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
				value: layer.textCase,
				options: [
					{
						id: "none",
						label: "Aa"
					},
					{
						id: "upper",
						label: "AA"
					},
					{
						id: "lower",
						label: "aa"
					},
					{
						id: "title",
						label: "Título"
					}
				],
				onChange: (textCase) => {
					onCommit();
					onChange({ textCase });
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Tracking",
				min: -20,
				max: 80,
				value: layer.letterSpacing,
				onCommit,
				onChange: (letterSpacing) => onChange({ letterSpacing })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Interlineado",
				min: .7,
				max: 2.2,
				step: .05,
				value: layer.lineHeight,
				onCommit,
				onChange: (lineHeight) => onChange({ lineHeight })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Ancho de caja",
				min: 40,
				max: 1600,
				value: layer.width,
				onCommit,
				onChange: (width) => onChange({ width })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Curva",
				min: -180,
				max: 180,
				value: layer.curve,
				onCommit,
				onChange: (curve) => onChange({ curve })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, {
				label: "Color",
				value: layer.fill,
				onCommit,
				onChange: (fill) => onChange({ fill })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-center justify-between text-sm",
				children: ["Degradado en el texto", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					checked: layer.useGradient,
					onChange: (event) => {
						onCommit();
						onChange({ useGradient: event.target.checked });
					}
				})]
			}),
			layer.useGradient && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, {
					label: "Desde",
					value: layer.gradientFrom,
					onCommit,
					onChange: (gradientFrom) => onChange({ gradientFrom })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, {
					label: "Hasta",
					value: layer.gradientTo,
					onCommit,
					onChange: (gradientTo) => onChange({ gradientTo })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					label: "Ángulo del degradado",
					min: 0,
					max: 360,
					value: layer.gradientAngle,
					onCommit,
					onChange: (gradientAngle) => onChange({ gradientAngle })
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-1",
				children: EFFECTS.map((effect) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						onCommit();
						onChange({ effect: effect.id });
					},
					className: `h-9 rounded-full border px-3 text-xs ${layer.effect === effect.id ? "border-accent bg-accent text-ink" : "border-line text-muted"}`,
					children: effect.label
				}, effect.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, {
				label: "Contorno",
				value: layer.stroke,
				onCommit,
				onChange: (stroke) => onChange({ stroke })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Grosor del contorno",
				min: 0,
				max: 40,
				value: layer.strokeWidth,
				onCommit,
				onChange: (strokeWidth) => onChange({ strokeWidth })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, {
				label: "Sombra",
				value: layer.shadowColor.startsWith("#") ? layer.shadowColor : "#1a1408",
				onCommit,
				onChange: (shadowColor) => onChange({ shadowColor })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Desenfoque de sombra",
				min: 0,
				max: 80,
				value: layer.shadowBlur,
				onCommit,
				onChange: (shadowBlur) => onChange({ shadowBlur })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Sombra X",
				min: -80,
				max: 80,
				value: layer.shadowX,
				onCommit,
				onChange: (shadowX) => onChange({ shadowX })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Sombra Y",
				min: -80,
				max: 80,
				value: layer.shadowY,
				onCommit,
				onChange: (shadowY) => onChange({ shadowY })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, {
				label: "Resaltado",
				value: layer.highlight || "#000000",
				onCommit,
				onChange: (highlight) => onChange({ highlight })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "h-9 text-left text-xs text-muted",
				onClick: () => {
					onCommit();
					onChange({ highlight: "" });
				},
				children: "Quitar resaltado"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Padding",
				min: 0,
				max: 80,
				value: layer.highlightPad,
				onCommit,
				onChange: (highlightPad) => onChange({ highlightPad })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
				label: "Radio del resaltado",
				min: 0,
				max: 80,
				value: layer.highlightRadius,
				onCommit,
				onChange: (highlightRadius) => onChange({ highlightRadius })
			})
		]
	});
}
function Toggle({ on, label, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		"aria-pressed": on,
		onClick,
		className: `flex h-11 flex-1 items-center justify-center rounded-md border ${on ? "border-accent bg-accent text-ink" : "border-line text-fg"}`,
		children
	});
}
function IconButton({ label, onClick, disabled, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		disabled,
		onClick,
		className: "flex h-10 w-10 items-center justify-center rounded-md text-fg disabled:opacity-30",
		children
	});
}
function Stage() {
	const hostRef = (0, import_react.useRef)(null);
	const canvasRef = (0, import_react.useRef)(null);
	const metricsRef = (0, import_react.useRef)([]);
	const zoomRef = (0, import_react.useRef)(1);
	const dragRef = (0, import_react.useRef)(null);
	const [zoom, setZoom] = (0, import_react.useState)(1);
	const [rev, setRev] = (0, import_react.useState)(0);
	const [guides, setGuides] = (0, import_react.useState)({
		v: false,
		h: false
	});
	const doc = useStudio((s) => s.projects.find((p) => p.id === s.activeId) ?? null);
	const selectedId = useStudio((s) => s.selectedId);
	const paint = () => {
		const canvas = canvasRef.current;
		const host = hostRef.current;
		const current = activeDoc();
		if (!canvas || !host || !current) return;
		const pad = 28;
		const availW = Math.max(40, host.clientWidth - pad);
		const availH = Math.max(40, host.clientHeight - pad);
		const fit = Math.min(availW / current.width, availH / current.height);
		const scale = Math.max(.02, fit * zoomRef.current);
		const cssW = current.width * scale;
		const cssH = current.height * scale;
		const dpr = Math.min(2, window.devicePixelRatio || 1);
		canvas.style.width = `${cssW}px`;
		canvas.style.height = `${cssH}px`;
		canvas.width = Math.max(1, Math.round(cssW * dpr));
		canvas.height = Math.max(1, Math.round(cssH * dpr));
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
		metricsRef.current = renderScene(ctx, current, () => paint());
		setRev((value) => value + 1);
	};
	(0, import_react.useEffect)(() => {
		const unsub = useStudio.subscribe(() => paint());
		paint();
		const host = hostRef.current;
		const obs = new ResizeObserver(() => paint());
		if (host) obs.observe(host);
		document.fonts?.ready.then(() => paint()).catch(() => {});
		return () => {
			unsub();
			obs.disconnect();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		zoomRef.current = zoom;
		paint();
	}, [zoom]);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const pointers = /* @__PURE__ */ new Map();
		let pinch = null;
		const toDoc = (clientX, clientY) => {
			const current = activeDoc();
			const rect = canvas.getBoundingClientRect();
			if (!current || rect.width === 0) return null;
			return {
				x: (clientX - rect.left) / rect.width * current.width,
				y: (clientY - rect.top) / rect.height * current.height
			};
		};
		const down = (event) => {
			pointers.set(event.pointerId, {
				x: event.clientX,
				y: event.clientY
			});
			if (pointers.size === 2) {
				dragRef.current = null;
				const pts = [...pointers.values()];
				pinch = {
					dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y),
					zoom: zoomRef.current
				};
				return;
			}
			const point = toDoc(event.clientX, event.clientY);
			const current = activeDoc();
			if (!point || !current) return;
			const state = useStudio.getState();
			if (state.tool === "draw") {
				state.commit();
				state.beginStroke(point.x, point.y);
				dragRef.current = {
					kind: "draw",
					committed: true
				};
				return;
			}
			const id = hitTest(metricsRef.current, point.x, point.y);
			if (!id) {
				state.select(null);
				state.setSheet(false);
				return;
			}
			const layer = current.layers.find((item) => item.id === id);
			state.select(id);
			if (!layer || layer.locked) return;
			dragRef.current = {
				kind: "move",
				id,
				sx: point.x,
				sy: point.y,
				ox: layer.x,
				oy: layer.y,
				committed: false
			};
		};
		const move = (event) => {
			if (pointers.has(event.pointerId)) pointers.set(event.pointerId, {
				x: event.clientX,
				y: event.clientY
			});
			if (pointers.size >= 2 && pinch) {
				event.preventDefault();
				const pts = [...pointers.values()];
				const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
				const next = Math.min(4, Math.max(.4, pinch.zoom * (dist / Math.max(8, pinch.dist))));
				zoomRef.current = next;
				setZoom(next);
				return;
			}
			const drag = dragRef.current;
			if (!drag) return;
			const point = toDoc(event.clientX, event.clientY);
			const current = activeDoc();
			if (!point || !current) return;
			event.preventDefault();
			const state = useStudio.getState();
			if (drag.kind === "draw") {
				state.extendStroke(point.x, point.y);
				return;
			}
			if (!drag.committed) {
				state.commit();
				drag.committed = true;
			}
			if (drag.kind === "move") {
				let x = drag.ox + (point.x - drag.sx);
				let y = drag.oy + (point.y - drag.sy);
				const snap = Math.min(current.width, current.height) * .015;
				const v = Math.abs(x - current.width / 2) < snap;
				const h = Math.abs(y - current.height / 2) < snap;
				if (v) x = current.width / 2;
				if (h) y = current.height / 2;
				setGuides({
					v,
					h
				});
				state.patchLayer(drag.id, {
					x,
					y
				});
				return;
			}
			if (drag.kind === "scale") {
				const dist = Math.hypot(point.x - drag.cx, point.y - drag.cy);
				const factor = Math.max(.12, dist / drag.dist);
				const layer = current.layers.find((item) => item.id === drag.id);
				if (!layer) return;
				if (layer.type === "text") state.patchLayer(drag.id, {
					fontSize: Math.max(8, drag.font * factor),
					width: Math.max(40, drag.box * factor)
				});
				else if (layer.type === "shape" || layer.type === "image") state.patchLayer(drag.id, {
					width: Math.max(12, drag.ow * factor),
					height: Math.max(12, drag.oh * factor)
				});
				return;
			}
			let rot = drag.rot + Math.atan2(point.y - drag.cy, point.x - drag.cx) * 180 / Math.PI - drag.start;
			for (const target of [
				0,
				90,
				180,
				-90,
				-180,
				270
			]) if (Math.abs(rot - target) < 4) rot = target === 270 ? -90 : target;
			state.patchLayer(drag.id, { rotation: rot });
		};
		const up = (event) => {
			pointers.delete(event.pointerId);
			if (pointers.size < 2) pinch = null;
			if (dragRef.current?.kind === "draw") useStudio.getState().endStroke();
			dragRef.current = null;
			setGuides({
				v: false,
				h: false
			});
		};
		canvas.addEventListener("pointerdown", down);
		window.addEventListener("pointermove", move, { passive: false });
		window.addEventListener("pointerup", up);
		window.addEventListener("pointercancel", up);
		return () => {
			canvas.removeEventListener("pointerdown", down);
			window.removeEventListener("pointermove", move);
			window.removeEventListener("pointerup", up);
			window.removeEventListener("pointercancel", up);
		};
	}, []);
	const metric = metricsRef.current.find((item) => item.id === selectedId) ?? null;
	const canvasBox = canvasRef.current;
	const frame = metric && doc && canvasBox ? {
		x: metric.cx / doc.width * canvasBox.clientWidth,
		y: metric.cy / doc.height * canvasBox.clientHeight,
		w: metric.w / doc.width * canvasBox.clientWidth,
		h: metric.h / doc.height * canvasBox.clientHeight,
		rot: metric.rot
	} : null;
	const startHandle = (kind, event) => {
		event.stopPropagation();
		event.preventDefault();
		const current = activeDoc();
		const layer = current?.layers.find((item) => item.id === selectedId);
		const canvas = canvasRef.current;
		if (!current || !layer || layer.locked || !canvas) return;
		const rect = canvas.getBoundingClientRect();
		const x = (event.clientX - rect.left) / rect.width * current.width;
		const y = (event.clientY - rect.top) / rect.height * current.height;
		if (kind === "scale") dragRef.current = {
			kind: "scale",
			id: layer.id,
			cx: layer.x,
			cy: layer.y,
			dist: Math.max(8, Math.hypot(x - layer.x, y - layer.y)),
			ow: "width" in layer ? layer.width : 10,
			oh: "height" in layer ? layer.height : 10,
			font: layer.type === "text" ? layer.fontSize : 0,
			box: layer.type === "text" ? layer.width : 0,
			committed: false
		};
		else dragRef.current = {
			kind: "rotate",
			id: layer.id,
			cx: layer.x,
			cy: layer.y,
			start: Math.atan2(y - layer.y, x - layer.x) * 180 / Math.PI,
			rot: layer.rotation,
			committed: false
		};
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: hostRef,
		className: "relative min-h-0 flex-1 overflow-auto bg-bg touch-none",
		onContextMenu: (event) => event.preventDefault(),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex min-h-full min-w-full items-center justify-center p-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
						ref: canvasRef,
						className: "block rounded-sm shadow-2xl"
					}),
					guides.v && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-y-0 left-1/2 w-px bg-accent" }),
					guides.h && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 top-1/2 h-px bg-accent" }),
					frame && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pointer-events-none absolute border border-accent",
						style: {
							left: frame.x,
							top: frame.y,
							width: frame.w,
							height: frame.h,
							transform: `translate(-50%, -50%) rotate(${frame.rot}deg)`
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Girar",
							className: "pointer-events-auto absolute -top-8 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full border border-accent bg-surface",
							onPointerDown: (event) => startHandle("rotate", event)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Escalar",
							className: "pointer-events-auto absolute -right-2 -bottom-2 h-5 w-5 rounded-full border border-accent bg-accent",
							onPointerDown: (event) => startHandle("scale", event)
						})]
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute top-3 right-3 flex items-center gap-1 rounded-lg border border-line bg-surface p-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-9 w-9 text-sm",
					onClick: () => setZoom((value) => Math.max(.4, value / 1.2)),
					"aria-label": "Alejar",
					children: "−"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "h-9 px-2 text-xs text-muted",
					onClick: () => setZoom(1),
					children: [Math.round(zoom * 100), "%"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-9 w-9 text-sm",
					onClick: () => setZoom((value) => Math.min(4, value * 1.2)),
					"aria-label": "Acercar",
					children: "+"
				})
			]
		})]
	});
}
var TOOLS = [
	{
		id: "select",
		label: "Mover",
		icon: MousePointer2
	},
	{
		id: "text",
		label: "Texto",
		icon: Type
	},
	{
		id: "shape",
		label: "Forma",
		icon: Square
	},
	{
		id: "image",
		label: "Foto",
		icon: Image$1
	},
	{
		id: "draw",
		label: "Lápiz",
		icon: Pencil
	},
	{
		id: "background",
		label: "Fondo",
		icon: Palette
	},
	{
		id: "layers",
		label: "Capas",
		icon: Layers
	}
];
function Editor() {
	const doc = useStudio((s) => s.projects.find((p) => p.id === s.activeId) ?? null);
	const tool = useStudio((s) => s.tool);
	const sheet = useStudio((s) => s.sheet);
	const notice = useStudio((s) => s.notice);
	const past = useStudio((s) => s.past.length);
	const future = useStudio((s) => s.future.length);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			const tag = document.activeElement?.tagName;
			const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
			const meta = event.metaKey || event.ctrlKey;
			const state = useStudio.getState();
			if (meta && event.key.toLowerCase() === "z") {
				event.preventDefault();
				if (event.shiftKey) state.redo();
				else state.undo();
				return;
			}
			if (meta && event.key.toLowerCase() === "d") {
				event.preventDefault();
				state.duplicateSelected();
				return;
			}
			if (typing) return;
			if (event.key === "Delete" || event.key === "Backspace") {
				event.preventDefault();
				state.deleteSelected();
			}
			const step = event.shiftKey ? 10 : 2;
			const current = activeDoc();
			const id = state.selectedId;
			const layer = current?.layers.find((item) => item.id === id);
			if (!layer || layer.locked) return;
			if (event.key === "ArrowLeft") state.patchLayer(layer.id, { x: layer.x - step });
			if (event.key === "ArrowRight") state.patchLayer(layer.id, { x: layer.x + step });
			if (event.key === "ArrowUp") state.patchLayer(layer.id, { y: layer.y - step });
			if (event.key === "ArrowDown") state.patchLayer(layer.id, { y: layer.y + step });
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	if (!doc) return null;
	const choose = (next) => {
		const state = useStudio.getState();
		if (next === "text") {
			if (doc.layers.find((layer) => layer.id === state.selectedId)?.type === "text") {
				state.setTool("text");
				return;
			}
			state.addText();
			return;
		}
		if (next === "shape") {
			if (doc.layers.find((layer) => layer.id === state.selectedId)?.type === "shape") {
				state.setTool("shape");
				return;
			}
			state.addShape("rect");
			return;
		}
		if (next === "image") {
			state.select(null);
			state.setTool("image");
			return;
		}
		if (next === "select") {
			state.setTool("select");
			state.setSheet(false);
			return;
		}
		state.setTool(next);
	};
	const exportAs = async (type) => {
		const current = activeDoc();
		if (!current) return;
		const ext = type === "image/png" ? "png" : "jpg";
		const slug = current.name.toLowerCase().replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "lienzo";
		const data = await exportDataUrl(current, type);
		const mode = await saveExport(`${slug}.${ext}`, data);
		useStudio.getState().setNotice(mode === "apk" ? "Guardado en Descargas" : mode === "share" ? "Listo para compartir" : "Imagen descargada");
		window.setTimeout(() => useStudio.getState().setNotice(""), 2200);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh flex-col bg-bg text-fg md:flex-row",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "order-last flex shrink-0 border-t border-line bg-surface md:order-none md:w-16 md:flex-col md:border-t-0 md:border-r",
				children: TOOLS.map((item) => {
					const Icon = item.icon;
					const active = tool === item.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-label": item.label,
						onClick: () => choose(item.id),
						className: `flex h-14 flex-1 flex-col items-center justify-center gap-0.5 md:h-16 md:flex-none ${active ? "text-accent" : "text-muted"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs md:sr-only",
							children: item.label
						})]
					}, item.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative flex min-h-0 min-w-0 flex-1 flex-col",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "flex h-12 shrink-0 items-center gap-2 border-b border-line px-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Volver",
								className: "flex h-10 w-10 items-center justify-center",
								onClick: () => useStudio.getState().close(),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: doc.name,
								"aria-label": "Nombre del diseño",
								onChange: (event) => useStudio.getState().patchDoc({ name: event.target.value }),
								className: "min-w-0 flex-1 bg-transparent text-sm font-medium outline-none"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Deshacer",
								disabled: !past,
								className: "flex h-10 w-10 items-center justify-center disabled:opacity-30",
								onClick: () => useStudio.getState().undo(),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Undo2, { className: "size-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Rehacer",
								disabled: !future,
								className: "flex h-10 w-10 items-center justify-center disabled:opacity-30",
								onClick: () => useStudio.getState().redo(),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Redo2, { className: "size-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-9 rounded-md bg-accent px-3 text-xs font-semibold text-ink",
								onClick: () => void exportAs("image/png"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-3.5" }), "PNG"]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-9 rounded-md border border-line px-2 text-xs",
								onClick: () => void exportAs("image/jpeg"),
								children: "JPG"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stage, {}),
					notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "absolute bottom-20 left-1/2 z-10 -translate-x-1/2 rounded-full bg-accent px-3 py-2 text-xs font-semibold text-ink",
						children: notice
					}),
					sheet && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-72 shrink-0 border-t border-line md:hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inspector, {})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "hidden w-80 shrink-0 border-l border-line md:block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inspector, {})
			})
		]
	});
}
function Home$1() {
	const projects = useStudio((s) => s.projects);
	const openNew = useStudio((s) => s.openNew);
	const openProject = useStudio((s) => s.openProject);
	const deleteProject = useStudio((s) => s.deleteProject);
	const [width, setWidth] = (0, import_react.useState)(1080);
	const [height, setHeight] = (0, import_react.useState)(1080);
	const [askId, setAskId] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			if (event.key === "Escape") setAskId(null);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	const create = (w, h, template) => {
		openNew(makeDoc(clamp(w), clamp(h), template));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "h-dvh overflow-y-auto bg-bg text-fg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-6 pb-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex flex-col gap-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-end justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold tracking-widest text-accent",
							children: "ESTUDIO"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-5xl leading-none text-fg",
							children: "Lienzo"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-40 text-right text-xs text-muted",
							children: "Tipografía, formas, fotos y trazos."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "overflow-hidden rounded-xl border border-line bg-ink text-fg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex aspect-video flex-col justify-between p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs tracking-widest text-accent",
								children: "MÁS QUE UN EDITOR DE MINIATURAS"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-4xl leading-none",
								children: "Curva, neón, glitch y degradado."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-sm text-sm text-muted",
								children: "Capas reales, guía al centro y exportación PNG. Pensado para el pulgar."
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2 bg-accent" })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "flex flex-col gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-semibold",
							children: "Tamaño"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2 sm:grid-cols-4",
							children: SIZES.map((size) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => create(size.w, size.h, "blank"),
								className: "flex min-h-16 flex-col items-start justify-center rounded-lg border border-line bg-surface px-3 py-2 text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-medium",
									children: size.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted",
									children: size.detail
								})]
							}, size.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "flex flex-wrap items-end gap-2 rounded-lg border border-line bg-surface p-3",
							onSubmit: (event) => {
								event.preventDefault();
								create(width, height, "blank");
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex flex-col gap-1 text-xs text-muted",
									children: ["Ancho", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										inputMode: "numeric",
										className: "h-11 w-24 rounded-md border border-line bg-bg px-2 text-sm text-fg",
										value: width,
										onChange: (event) => setWidth(Number(event.target.value) || 0)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex flex-col gap-1 text-xs text-muted",
									children: ["Alto", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										inputMode: "numeric",
										className: "h-11 w-24 rounded-md border border-line bg-bg px-2 text-sm text-fg",
										value: height,
										onChange: (event) => setHeight(Number(event.target.value) || 0)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "h-11 rounded-md bg-accent px-4 text-sm font-semibold text-ink",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "Crear"]
									})
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "flex flex-col gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-semibold",
						children: "Plantillas"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-2 sm:grid-cols-3",
						children: TEMPLATES.filter((item) => item.id !== "blank").map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => create(item.id === "miniatura" ? 1280 : 1080, item.id === "miniatura" ? 720 : item.id === "historia" ? 1920 : 1350, item.id),
							className: "min-h-16 rounded-lg border border-line bg-surface-2 px-3 py-3 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm font-medium",
								children: item.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted",
								children: item.blurb
							})]
						}, item.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "flex flex-col gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-semibold",
						children: "Recientes"
					}), projects.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-lg border border-dashed border-line px-3 py-6 text-sm text-muted",
						children: "Todavía no hay diseños. Elige un tamaño para empezar."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "flex flex-col gap-2",
						children: projects.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-3 rounded-lg border border-line bg-surface p-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => openProject(project.id),
								className: "flex min-w-0 flex-1 items-center gap-3 text-left",
								children: [project.thumb ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: project.thumb,
									alt: "",
									className: "h-14 w-14 rounded-md border border-line object-cover"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-14 w-14 rounded-md border border-line bg-surface-2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block truncate text-sm font-medium",
										children: project.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted",
										children: [
											project.width,
											"×",
											project.height
										]
									})]
								})]
							}), askId === project.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-11 rounded-md bg-accent px-3 text-xs font-semibold text-ink",
								onClick: () => {
									deleteProject(project.id);
									setAskId(null);
								},
								children: "Borrar"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": `Borrar ${project.name}`,
								className: "flex h-11 w-11 items-center justify-center rounded-md text-muted",
								onClick: () => setAskId(project.id),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
							})]
						}, project.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-xl border border-line bg-surface p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-semibold",
							children: "APK con GitHub y SPCK Editor"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
							className: "mt-3 flex list-decimal flex-col gap-2 pl-4 text-sm text-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Descarga el proyecto y súbelo a un repositorio de GitHub." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"En SPCK Editor clona ese repo o haz push a ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-fg",
										children: "origin"
									}),
									". SPCK edita y sube el código; no compila el APK."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"Cada push a ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-fg",
										children: "main"
									}),
									" corre la acción «Compilar APK»."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "En GitHub → Actions descarga el artefacto lienzo-apk e instálalo." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-xs text-muted",
							children: "Mientras tanto, en el navegador del teléfono: menú → Añadir a pantalla de inicio."
						})
					]
				})
			]
		})
	});
}
function clamp(value) {
	if (!Number.isFinite(value)) return 1080;
	return Math.max(64, Math.min(4e3, Math.round(value)));
}
function StudioApp() {
	const ready = useStudio((s) => s.ready);
	const activeId = useStudio((s) => s.activeId);
	const boot = useStudio((s) => s.boot);
	(0, import_react.useEffect)(() => {
		boot();
	}, [boot]);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "flex h-dvh items-center justify-center bg-bg text-fg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-3xl",
			children: "Lienzo"
		})
	});
	if (!activeId) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Home$1, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Editor, {});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudioApp, {});
}
export { Home as component };
