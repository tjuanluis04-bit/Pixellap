export type Align = "left" | "center" | "right";
export type Blend = "source-over" | "multiply" | "screen" | "overlay";
export type TextEffect =
  | "none"
  | "neon"
  | "outline"
  | "hollow"
  | "echo"
  | "glitch"
  | "retro"
  | "longshadow"
  | "soft";
export type TextCase = "none" | "upper" | "lower" | "title";
export type ShapeKind =
  | "rect"
  | "ellipse"
  | "triangle"
  | "star"
  | "hex"
  | "heart"
  | "diamond"
  | "arrow"
  | "line"
  | "ring";
export type BgKind = "solid" | "linear" | "radial" | "dots" | "grid" | "diagonal";
export type Tool = "select" | "text" | "shape" | "image" | "draw" | "background" | "layers";
export type TemplateId = "blank" | "cita" | "oferta" | "miniatura" | "logo" | "historia";

export interface LayerBase {
  id: string;
  name: string;
  type: "text" | "shape" | "image" | "draw";
  x: number;
  y: number;
  rotation: number;
  opacity: number;
  locked: boolean;
  visible: boolean;
  blend: Blend;
}

export interface TextLayer extends LayerBase {
  type: "text";
  text: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  italic: boolean;
  underline: boolean;
  strike: boolean;
  align: Align;
  letterSpacing: number;
  lineHeight: number;
  width: number;
  fill: string;
  useGradient: boolean;
  gradientFrom: string;
  gradientTo: string;
  gradientAngle: number;
  stroke: string;
  strokeWidth: number;
  shadowColor: string;
  shadowBlur: number;
  shadowX: number;
  shadowY: number;
  highlight: string;
  highlightPad: number;
  highlightRadius: number;
  curve: number;
  textCase: TextCase;
  effect: TextEffect;
}

export interface ShapeLayer extends LayerBase {
  type: "shape";
  shape: ShapeKind;
  width: number;
  height: number;
  fill: string;
  useGradient: boolean;
  gradientFrom: string;
  gradientTo: string;
  gradientAngle: number;
  stroke: string;
  strokeWidth: number;
  radius: number;
}

export interface ImageLayer extends LayerBase {
  type: "image";
  src: string;
  width: number;
  height: number;
  brightness: number;
  contrast: number;
  saturate: number;
  blur: number;
  grayscale: number;
  hue: number;
}

export interface DrawPoint {
  x: number;
  y: number;
}

export interface DrawStroke {
  color: string;
  size: number;
  erase: boolean;
  points: DrawPoint[];
}

export interface DrawLayer extends LayerBase {
  type: "draw";
  strokes: DrawStroke[];
}

export type Layer = TextLayer | ShapeLayer | ImageLayer | DrawLayer;

export interface Background {
  kind: BgKind;
  color: string;
  color2: string;
  angle: number;
}

export interface Doc {
  id: string;
  name: string;
  width: number;
  height: number;
  background: Background;
  layers: Layer[];
  updatedAt: number;
}

export interface Project extends Doc {
  thumb: string;
}

export interface Metric {
  id: string;
  cx: number;
  cy: number;
  w: number;
  h: number;
  rot: number;
  locked: boolean;
}

export interface Brush {
  color: string;
  size: number;
  erase: boolean;
}
