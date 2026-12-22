import type {
  Background,
  Doc,
  DrawLayer,
  ImageLayer,
  Layer,
  ShapeKind,
  ShapeLayer,
  TemplateId,
  TextLayer,
} from "./types";

export const SIZES = [
  { id: "post", name: "Post", detail: "1080×1080", w: 1080, h: 1080 },
  { id: "story", name: "Historia", detail: "1080×1920", w: 1080, h: 1920 },
  { id: "thumb", name: "Miniatura", detail: "1280×720", w: 1280, h: 720 },
  { id: "portrait", name: "Retrato", detail: "1080×1350", w: 1080, h: 1350 },
  { id: "logo", name: "Logo", detail: "800×800", w: 800, h: 800 },
  { id: "cover", name: "Portada", detail: "1640×624", w: 1640, h: 624 },
  { id: "poster", name: "Cartel", detail: "1240×1754", w: 1240, h: 1754 },
  { id: "banner", name: "Banner", detail: "1920×1080", w: 1920, h: 1080 },
] as const;

export const TEMPLATES: { id: TemplateId; name: string; blurb: string }[] = [
  { id: "blank", name: "En blanco", blurb: "Papel limpio" },
  { id: "cita", name: "Cita", blurb: "Frase grande" },
  { id: "oferta", name: "Oferta", blurb: "Precio y sello" },
  { id: "miniatura", name: "Miniatura", blurb: "Título de video" },
  { id: "logo", name: "Marca", blurb: "Wordmark" },
  { id: "historia", name: "Historia", blurb: "Pieza vertical" },
];

export const SHAPES: { id: ShapeKind; label: string }[] = [
  { id: "rect", label: "Rectángulo" },
  { id: "ellipse", label: "Elipse" },
  { id: "triangle", label: "Triángulo" },
  { id: "star", label: "Estrella" },
  { id: "hex", label: "Hexágono" },
  { id: "heart", label: "Corazón" },
  { id: "diamond", label: "Rombo" },
  { id: "arrow", label: "Flecha" },
  { id: "line", label: "Línea" },
  { id: "ring", label: "Aro" },
];

function uid() {
  return crypto.randomUUID();
}

export function paperBackground(): Background {
  return { kind: "solid", color: "#f4efe6", color2: "#e8a317", angle: 135 };
}

function luminance(hex: string) {
  const n = hex.replace("#", "");
  if (n.length < 6) return 200;
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000;
}

export function inkFor(hex: string) {
  return luminance(hex) < 150 ? "#f6f1e7" : "#1a1408";
}

export function makeText(
  docW: number,
  docH: number,
  fill: string,
  partial: Partial<TextLayer> = {},
): TextLayer {
  const fontSize = partial.fontSize ?? Math.round(Math.min(docW, docH) * 0.09);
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
    width: Math.round(docW * 0.82),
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
    ...partial,
  };
}

export function makeShape(docW: number, docH: number, shape: ShapeKind = "rect"): ShapeLayer {
  const size = Math.round(Math.min(docW, docH) * (shape === "line" ? 0.7 : 0.38));
  return {
    id: uid(),
    type: "shape",
    name: "Forma",
    shape,
    x: docW / 2,
    y: docH / 2,
    width: shape === "line" ? size : size,
    height: shape === "line" ? Math.max(18, size * 0.08) : size,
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
    radius: Math.round(size * 0.08),
  };
}

export function makeImage(
  docW: number,
  docH: number,
  src: string,
  iw: number,
  ih: number,
): ImageLayer {
  const maxW = docW * 0.78;
  const maxH = docH * 0.78;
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
    hue: 0,
  };
}

export function makeDraw(docW: number, docH: number): DrawLayer {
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
    strokes: [],
  };
}

function text(
  docW: number,
  docH: number,
  fill: string,
  partial: Partial<TextLayer>,
): TextLayer {
  const layer = makeText(docW, docH, fill, partial);
  layer.name = (partial.text ?? layer.text).split("\n")[0]?.slice(0, 18) || "Texto";
  return layer;
}

export function makeDoc(width: number, height: number, template: TemplateId): Doc {
  const background = paperBackground();
  const layers: Layer[] = [];
  const docBase = {
    id: uid(),
    name: TEMPLATES.find((t) => t.id === template)?.name ?? "Sin título",
    width,
    height,
    background,
    layers,
    updatedAt: Date.now(),
  };

  if (template === "blank") return docBase;

  if (template === "cita") {
    docBase.background = { kind: "solid", color: "#1a1408", color2: "#e8a317", angle: 0 };
    layers.push(
      text(width, height, "#f6f1e7", {
        text: "La forma\nsigue a la idea.",
        fontFamily: "Fraunces",
        italic: true,
        fontWeight: 560,
        fontSize: Math.round(Math.min(width, height) * 0.11),
        y: height * 0.46,
        lineHeight: 1.05,
      }),
      text(width, height, "#e8a317", {
        text: "LIENZO",
        fontFamily: "Outfit",
        fontWeight: 600,
        fontSize: Math.round(Math.min(width, height) * 0.035),
        letterSpacing: Math.round(Math.min(width, height) * 0.012),
        y: height * 0.72,
        textCase: "upper",
      }),
    );
  }

  if (template === "oferta") {
    docBase.background = { kind: "solid", color: "#f4efe6", color2: "#e8a317", angle: 0 };
    const seal = makeShape(width, height, "star");
    seal.width = Math.min(width, height) * 0.62;
    seal.height = seal.width;
    seal.y = height * 0.42;
    layers.push(
      seal,
      text(width, height, "#1a1408", {
        text: "−40%",
        fontFamily: "Archivo Black",
        fontSize: Math.round(Math.min(width, height) * 0.16),
        y: height * 0.4,
        width: width * 0.7,
      }),
      text(width, height, "#1a1408", {
        text: "solo hoy",
        fontFamily: "Fraunces",
        italic: true,
        fontWeight: 560,
        fontSize: Math.round(Math.min(width, height) * 0.055),
        y: height * 0.72,
      }),
    );
  }

  if (template === "miniatura") {
    docBase.background = {
      kind: "linear",
      color: "#14120f",
      color2: "#6a4514",
      angle: 118,
    };
    const bar = makeShape(width, height, "rect");
    bar.fill = "#e8a317";
    bar.width = width;
    bar.height = Math.max(28, height * 0.045);
    bar.radius = 0;
    bar.x = width / 2;
    bar.y = height - bar.height / 2;
    layers.push(
      bar,
      text(width, height, "#f6f1e7", {
        text: "HAZLO\nGRANDE",
        fontFamily: "Anton",
        fontSize: Math.round(Math.min(width, height) * 0.16),
        y: height * 0.42,
        lineHeight: 0.92,
        width: width * 0.88,
        effect: "soft",
      }),
    );
  }

  if (template === "logo") {
    docBase.background = { kind: "solid", color: "#f6f1e7", color2: "#1a1408", angle: 0 };
    layers.push(
      text(width, height, "#1a1408", {
        text: "NORTE",
        fontFamily: "Archivo Black",
        fontSize: Math.round(Math.min(width, height) * 0.16),
        y: height * 0.46,
        letterSpacing: -2,
      }),
      text(width, height, "#8d6b4a", {
        text: "estudio",
        fontFamily: "Fraunces",
        italic: true,
        fontWeight: 560,
        fontSize: Math.round(Math.min(width, height) * 0.055),
        y: height * 0.6,
      }),
    );
  }

  if (template === "historia") {
    docBase.background = {
      kind: "radial",
      color: "#3a2c1c",
      color2: "#12110f",
      angle: 0,
    };
    layers.push(
      text(width, height, "#e8a317", {
        text: "NUEVO",
        fontFamily: "Teko",
        fontWeight: 600,
        fontSize: Math.round(width * 0.09),
        letterSpacing: width * 0.02,
        y: height * 0.22,
        textCase: "upper",
      }),
      text(width, height, "#f6f1e7", {
        text: "Colección\nde noche",
        fontFamily: "Fraunces",
        fontWeight: 560,
        fontSize: Math.round(width * 0.12),
        y: height * 0.4,
        lineHeight: 1.02,
        width: width * 0.8,
      }),
    );
  }

  return docBase;
}

export function displayText(layer: TextLayer) {
  const raw = layer.text ?? "";
  if (layer.textCase === "upper") return raw.toUpperCase();
  if (layer.textCase === "lower") return raw.toLowerCase();
  if (layer.textCase === "title") {
    return raw.replace(/\S+/g, (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
  }
  return raw;
}

export async function compressImage(file: File): Promise<{ src: string; w: number; h: number }> {
  const blobUrl = URL.createObjectURL(file);
  try {
    const img = await loadHtmlImage(blobUrl);
    const max = 1400;
    const scale = Math.min(1, max / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(img.width * scale));
    canvas.height = Math.max(1, Math.round(img.height * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Sin lienzo");
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return { src: canvas.toDataURL("image/jpeg", 0.85), w: canvas.width, h: canvas.height };
  } finally {
    URL.revokeObjectURL(blobUrl);
  }
}

function loadHtmlImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("No se pudo leer la imagen"));
    img.src = src;
  });
}
