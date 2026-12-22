import { displayText } from "./model";
import type { Doc, DrawLayer, Layer, Metric, ShapeLayer, TextLayer } from "./types";

const imageCache = new Map<string, HTMLImageElement>();

export function renderScene(ctx: CanvasRenderingContext2D, doc: Doc, onImage: () => void): Metric[] {
  ctx.clearRect(0, 0, doc.width, doc.height);
  drawBackground(ctx, doc);
  const metrics: Metric[] = [];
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

function drawLayer(
  ctx: CanvasRenderingContext2D,
  doc: Doc,
  layer: Layer,
  onImage: () => void,
): Metric | null {
  if (layer.type === "text") return drawText(ctx, layer);
  if (layer.type === "shape") return drawShape(ctx, layer);
  if (layer.type === "image") return drawImageLayer(ctx, layer, onImage);
  return drawInk(ctx, doc, layer);
}

function drawBackground(ctx: CanvasRenderingContext2D, doc: Doc) {
  const { width: w, height: h, background: bg } = doc;
  if (bg.kind === "linear") {
    ctx.fillStyle = linear(ctx, w, h, bg.angle, bg.color, bg.color2);
    ctx.fillRect(0, 0, w, h);
    return;
  }
  if (bg.kind === "radial") {
    const g = ctx.createRadialGradient(w / 2, h / 2, w * 0.05, w / 2, h / 2, Math.max(w, h) * 0.72);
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
  ctx.globalAlpha = 0.55;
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
    for (let y = step / 2; y < h; y += step) {
      for (let x = step / 2; x < w; x += step) {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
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

function linear(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  angle: number,
  from: string,
  to: string,
) {
  const rad = (angle * Math.PI) / 180;
  const cx = w / 2;
  const cy = h / 2;
  const len = Math.abs(w * Math.cos(rad)) + Math.abs(h * Math.sin(rad));
  const g = ctx.createLinearGradient(
    cx - Math.cos(rad) * len * 0.5,
    cy - Math.sin(rad) * len * 0.5,
    cx + Math.cos(rad) * len * 0.5,
    cy + Math.sin(rad) * len * 0.5,
  );
  g.addColorStop(0, from);
  g.addColorStop(1, to);
  return g;
}

function localLinear(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  angle: number,
  from: string,
  to: string,
) {
  const rad = (angle * Math.PI) / 180;
  const len = Math.max(w, h);
  const g = ctx.createLinearGradient(
    -Math.cos(rad) * len * 0.5,
    -Math.sin(rad) * len * 0.5,
    Math.cos(rad) * len * 0.5,
    Math.sin(rad) * len * 0.5,
  );
  g.addColorStop(0, from);
  g.addColorStop(1, to);
  return g;
}

function fontOf(layer: TextLayer) {
  const style = layer.italic ? "italic" : "normal";
  return `${style} ${layer.fontWeight} ${layer.fontSize}px "${layer.fontFamily}", sans-serif`;
}

function setSpacing(ctx: CanvasRenderingContext2D, px: number) {
  (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${px}px`;
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const lines: string[] = [];
  for (const paragraph of text.split("\n")) {
    const words = paragraph.split(" ");
    let line = "";
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(test).width > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    }
    lines.push(line);
  }
  return lines.length ? lines : [""];
}

function shade(hex: string, amount: number) {
  const n = hex.replace("#", "");
  if (n.length < 6) return hex;
  const pick = (i: number) =>
    Math.max(0, Math.min(255, Math.round(parseInt(n.slice(i, i + 2), 16) * amount)));
  const parts = [pick(0), pick(2), pick(4)].map((v) => v.toString(16).padStart(2, "0"));
  return `#${parts.join("")}`;
}

function textFill(ctx: CanvasRenderingContext2D, layer: TextLayer, w: number, h: number) {
  if (!layer.useGradient) return layer.fill;
  return localLinear(ctx, w, h, layer.gradientAngle, layer.gradientFrom, layer.gradientTo);
}

function drawText(ctx: CanvasRenderingContext2D, layer: TextLayer): Metric {
  const content = displayText(layer);
  ctx.font = fontOf(layer);
  setSpacing(ctx, layer.letterSpacing);
  ctx.textBaseline = "alphabetic";
  const curved = Math.abs(layer.curve) >= 4;
  if (curved) return drawCurved(ctx, layer, content.replace(/\n/g, " "));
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
  ctx.rotate((layer.rotation * Math.PI) / 180);
  if (layer.highlight) {
    roundRect(
      ctx,
      -blockW / 2 - pad,
      -blockH / 2 - pad,
      blockW + pad * 2,
      blockH + pad * 2,
      layer.highlightRadius,
    );
    ctx.fillStyle = layer.highlight;
    ctx.fill();
  }
  const start = -blockH / 2 + layer.fontSize * 0.82;
  const paint = (mode: "fill" | "stroke") => {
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
        const uy = y + layer.fontSize * 0.16;
        ctx.moveTo(x, uy);
        ctx.lineTo(x + width, uy);
      }
      if (layer.strike) {
        const sy = y - layer.fontSize * 0.28;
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

function lineX(lineWidth: number, blockW: number, align: TextLayer["align"]) {
  if (align === "center") return -lineWidth / 2;
  if (align === "right") return blockW / 2 - lineWidth;
  return -blockW / 2;
}

function drawCurved(ctx: CanvasRenderingContext2D, layer: TextLayer, text: string): Metric {
  const chars = [...text];
  ctx.font = fontOf(layer);
  setSpacing(ctx, 0);
  const widths = chars.map((ch) => ctx.measureText(ch).width + layer.letterSpacing);
  const total = widths.reduce((sum, w) => sum + w, 0) || 1;
  const arc = (Math.max(-220, Math.min(220, layer.curve)) * Math.PI) / 180;
  const abs = Math.max(0.08, Math.abs(arc));
  const radius = total / abs;
  const sign = arc >= 0 ? 1 : -1;
  ctx.save();
  ctx.translate(layer.x, layer.y);
  ctx.rotate((layer.rotation * Math.PI) / 180);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const paint = (mode: "fill" | "stroke") => {
    let theta = -abs / 2;
    chars.forEach((ch, i) => {
      const w = widths[i] ?? 0;
      const half = w / radius / 2;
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

function paintEffects(
  ctx: CanvasRenderingContext2D,
  layer: TextLayer,
  w: number,
  h: number,
  paint: (mode: "fill" | "stroke") => void,
) {
  const effect = layer.effect;
  const main = () => {
    ctx.fillStyle = textFill(ctx, layer, w, h);
    paint("fill");
  };
  if (effect === "echo") {
    for (let i = 4; i >= 1; i -= 1) {
      ctx.save();
      ctx.globalAlpha *= 0.16;
      ctx.translate(i * layer.fontSize * 0.07, i * layer.fontSize * 0.045);
      ctx.fillStyle = layer.fill;
      paint("fill");
      ctx.restore();
    }
  }
  if (effect === "glitch") {
    ctx.save();
    ctx.translate(-layer.fontSize * 0.055, 0);
    ctx.fillStyle = "#3ecfcf";
    paint("fill");
    ctx.restore();
    ctx.save();
    ctx.translate(layer.fontSize * 0.055, 0);
    ctx.fillStyle = "#e23d6a";
    paint("fill");
    ctx.restore();
  }
  if (effect === "retro" || effect === "longshadow") {
    const steps = effect === "longshadow" ? 26 : 7;
    const col = shade(layer.fill, 0.42);
    const step =
      effect === "longshadow" ? Math.max(1.2, layer.fontSize * 0.035) : Math.max(1.5, layer.fontSize * 0.045);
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
    ctx.shadowBlur = layer.fontSize * 0.55;
    main();
    ctx.shadowBlur = layer.fontSize * 0.18;
    main();
  } else if (effect === "soft") {
    ctx.shadowColor = "rgba(18,17,15,0.45)";
    ctx.shadowBlur = layer.fontSize * 0.22;
    ctx.shadowOffsetY = layer.fontSize * 0.06;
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
  const strokeWidth =
    layer.strokeWidth > 0
      ? layer.strokeWidth
      : effect === "outline" || effect === "hollow"
        ? Math.max(2, layer.fontSize * 0.045)
        : 0;
  if (strokeWidth > 0) {
    ctx.shadowColor = "transparent";
    ctx.lineWidth = strokeWidth;
    ctx.lineJoin = "round";
    ctx.strokeStyle = layer.stroke || layer.fill;
    paint("stroke");
  }
  ctx.restore();
}

function drawShape(ctx: CanvasRenderingContext2D, layer: ShapeLayer): Metric {
  ctx.save();
  ctx.translate(layer.x, layer.y);
  ctx.rotate((layer.rotation * Math.PI) / 180);
  const fill = layer.useGradient
    ? localLinear(ctx, layer.width, layer.height, layer.gradientAngle, layer.gradientFrom, layer.gradientTo)
    : layer.fill;
  traceShape(ctx, layer);
  if (layer.shape !== "line" && layer.shape !== "ring") {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  const strokeW =
    layer.shape === "line" || layer.shape === "ring"
      ? Math.max(
          layer.strokeWidth,
          layer.shape === "line" ? Math.max(6, layer.height * 0.35) : Math.max(10, Math.min(layer.width, layer.height) * 0.08),
        )
      : layer.strokeWidth;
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

function traceShape(ctx: CanvasRenderingContext2D, layer: ShapeLayer) {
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
    const shaft = h * 0.36;
    ctx.moveTo(-w / 2, -shaft / 2);
    ctx.lineTo(w * 0.12, -shaft / 2);
    ctx.lineTo(w * 0.12, -h / 2);
    ctx.lineTo(w / 2, 0);
    ctx.lineTo(w * 0.12, h / 2);
    ctx.lineTo(w * 0.12, shaft / 2);
    ctx.lineTo(-w / 2, shaft / 2);
    ctx.closePath();
  }
}

function polygon(ctx: CanvasRenderingContext2D, sides: number, w: number, h: number) {
  for (let i = 0; i < sides; i += 1) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / sides;
    const x = Math.cos(a) * (w / 2);
    const y = Math.sin(a) * (h / 2);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function star(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const points = 5;
  for (let i = 0; i < points * 2; i += 1) {
    const outer = i % 2 === 0;
    const a = -Math.PI / 2 + (i * Math.PI) / points;
    const x = Math.cos(a) * (outer ? w / 2 : (w / 2) * 0.42);
    const y = Math.sin(a) * (outer ? h / 2 : (h / 2) * 0.42);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function heart(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.moveTo(0, h * 0.32);
  ctx.bezierCurveTo(w * 0.55, -h * 0.05, w * 0.32, -h * 0.48, 0, -h * 0.14);
  ctx.bezierCurveTo(-w * 0.32, -h * 0.48, -w * 0.55, -h * 0.05, 0, h * 0.32);
  ctx.closePath();
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const radius = Math.min(Math.max(0, r), w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawImageLayer(
  ctx: CanvasRenderingContext2D,
  layer: Extract<Layer, { type: "image" }>,
  onImage: () => void,
): Metric {
  const img = ensureImage(layer.src, onImage);
  ctx.save();
  ctx.translate(layer.x, layer.y);
  ctx.rotate((layer.rotation * Math.PI) / 180);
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

function ensureImage(src: string, onImage: () => void) {
  let img = imageCache.get(src);
  if (!img) {
    img = new Image();
    img.onload = onImage;
    img.src = src;
    imageCache.set(src, img);
  }
  return img.complete && img.naturalWidth > 0 ? img : null;
}

let scratch: HTMLCanvasElement | null = null;

function drawInk(ctx: CanvasRenderingContext2D, doc: Doc, layer: DrawLayer): Metric | null {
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
    locked: layer.locked,
  };
}

function traceStroke(ctx: CanvasRenderingContext2D, points: { x: number; y: number }[]) {
  ctx.beginPath();
  ctx.moveTo(points[0]!.x, points[0]!.y);
  if (points.length === 1) {
    ctx.lineTo(points[0]!.x + 0.2, points[0]!.y);
    return;
  }
  for (let i = 1; i < points.length - 1; i += 1) {
    const midX = (points[i]!.x + points[i + 1]!.x) / 2;
    const midY = (points[i]!.y + points[i + 1]!.y) / 2;
    ctx.quadraticCurveTo(points[i]!.x, points[i]!.y, midX, midY);
  }
  const last = points[points.length - 1]!;
  ctx.lineTo(last.x, last.y);
}

function strokeBounds(layer: DrawLayer) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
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
  return { x: minX - pad, y: minY - pad, w: maxX - minX + pad * 2, h: maxY - minY + pad * 2 };
}

function box(
  layer: { id: string; x: number; y: number; rotation: number; locked: boolean },
  w: number,
  h: number,
): Metric {
  return {
    id: layer.id,
    cx: layer.x,
    cy: layer.y,
    w: Math.max(8, w),
    h: Math.max(8, h),
    rot: layer.rotation,
    locked: layer.locked,
  };
}

export function hitTest(metrics: Metric[], x: number, y: number) {
  for (let i = metrics.length - 1; i >= 0; i -= 1) {
    const m = metrics[i]!;
    if (m.locked) continue;
    const dx = x - m.cx;
    const dy = y - m.cy;
    const rad = (-m.rot * Math.PI) / 180;
    const lx = dx * Math.cos(rad) - dy * Math.sin(rad);
    const ly = dx * Math.sin(rad) + dy * Math.cos(rad);
    if (Math.abs(lx) <= m.w / 2 && Math.abs(ly) <= m.h / 2) return m.id;
  }
  return null;
}

export async function exportDataUrl(doc: Doc, type: "image/png" | "image/jpeg") {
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
  return canvas.toDataURL(type, 0.92);
}

export function makeThumb(doc: Doc) {
  const canvas = document.createElement("canvas");
  const edge = 360;
  const scale = edge / Math.max(doc.width, doc.height);
  canvas.width = Math.max(1, Math.round(doc.width * scale));
  canvas.height = Math.max(1, Math.round(doc.height * scale));
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  renderScene(ctx, doc, () => {});
  return canvas.toDataURL("image/jpeg", 0.72);
}

function waitForImages(doc: Doc) {
  const pending = doc.layers.flatMap((layer) => {
    if (layer.type !== "image") return [];
    const img = imageCache.get(layer.src);
    if (img?.complete) return [];
    return [
      new Promise<void>((resolve) => {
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
      }),
    ];
  });
  return Promise.all(pending);
}

export async function saveExport(filename: string, dataUrl: string) {
  const native = (
    window as unknown as { LienzoNative?: { saveImage: (name: string, data: string) => void } }
  ).LienzoNative;
  if (native?.saveImage) {
    native.saveImage(filename, dataUrl);
    return "apk" as const;
  }
  const blob = await (await fetch(dataUrl)).blob();
  const file = new File([blob], filename, { type: blob.type });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: filename });
      return "share" as const;
    } catch {
      /* cancelado */
    }
  }
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = filename;
  a.click();
  return "download" as const;
}
