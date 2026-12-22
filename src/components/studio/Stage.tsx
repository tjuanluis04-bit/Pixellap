import { useEffect, useRef, useState } from "react";
import { hitTest, renderScene } from "@/studio/render";
import { activeDoc, useStudio } from "@/studio/store";
import type { Metric } from "@/studio/types";

type Drag =
  | { kind: "draw"; committed: boolean }
  | { kind: "move"; id: string; sx: number; sy: number; ox: number; oy: number; committed: boolean }
  | {
      kind: "scale";
      id: string;
      cx: number;
      cy: number;
      dist: number;
      ow: number;
      oh: number;
      font: number;
      box: number;
      committed: boolean;
    }
  | { kind: "rotate"; id: string; cx: number; cy: number; start: number; rot: number; committed: boolean };

export function Stage() {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const metricsRef = useRef<Metric[]>([]);
  const zoomRef = useRef(1);
  const dragRef = useRef<Drag | null>(null);
  const [zoom, setZoom] = useState(1);
  const [rev, setRev] = useState(0);
  const [guides, setGuides] = useState({ v: false, h: false });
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
    const scale = Math.max(0.02, fit * zoomRef.current);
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

  useEffect(() => {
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
    // paint reads refs and the live store
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    zoomRef.current = zoom;
    paint();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoom]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const pointers = new Map<number, { x: number; y: number }>();
    let pinch: { dist: number; zoom: number } | null = null;

    const toDoc = (clientX: number, clientY: number) => {
      const current = activeDoc();
      const rect = canvas.getBoundingClientRect();
      if (!current || rect.width === 0) return null;
      return {
        x: ((clientX - rect.left) / rect.width) * current.width,
        y: ((clientY - rect.top) / rect.height) * current.height,
      };
    };

    const down = (event: PointerEvent) => {
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pointers.size === 2) {
        dragRef.current = null;
        const pts = [...pointers.values()];
        pinch = {
          dist: Math.hypot(pts[0]!.x - pts[1]!.x, pts[0]!.y - pts[1]!.y),
          zoom: zoomRef.current,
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
        dragRef.current = { kind: "draw", committed: true };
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
        committed: false,
      };
    };

    const move = (event: PointerEvent) => {
      if (pointers.has(event.pointerId)) {
        pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      }
      if (pointers.size >= 2 && pinch) {
        event.preventDefault();
        const pts = [...pointers.values()];
        const dist = Math.hypot(pts[0]!.x - pts[1]!.x, pts[0]!.y - pts[1]!.y);
        const next = Math.min(4, Math.max(0.4, pinch.zoom * (dist / Math.max(8, pinch.dist))));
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
        const snap = Math.min(current.width, current.height) * 0.015;
        const v = Math.abs(x - current.width / 2) < snap;
        const h = Math.abs(y - current.height / 2) < snap;
        if (v) x = current.width / 2;
        if (h) y = current.height / 2;
        setGuides({ v, h });
        state.patchLayer(drag.id, { x, y });
        return;
      }
      if (drag.kind === "scale") {
        const dist = Math.hypot(point.x - drag.cx, point.y - drag.cy);
        const factor = Math.max(0.12, dist / drag.dist);
        const layer = current.layers.find((item) => item.id === drag.id);
        if (!layer) return;
        if (layer.type === "text") {
          state.patchLayer(drag.id, {
            fontSize: Math.max(8, drag.font * factor),
            width: Math.max(40, drag.box * factor),
          });
        } else if (layer.type === "shape" || layer.type === "image") {
          state.patchLayer(drag.id, {
            width: Math.max(12, drag.ow * factor),
            height: Math.max(12, drag.oh * factor),
          });
        }
        return;
      }
      let rot = drag.rot + (Math.atan2(point.y - drag.cy, point.x - drag.cx) * 180) / Math.PI - drag.start;
      for (const target of [0, 90, 180, -90, -180, 270]) {
        if (Math.abs(rot - target) < 4) rot = target === 270 ? -90 : target;
      }
      state.patchLayer(drag.id, { rotation: rot });
    };

    const up = (event: PointerEvent) => {
      pointers.delete(event.pointerId);
      if (pointers.size < 2) pinch = null;
      if (dragRef.current?.kind === "draw") useStudio.getState().endStroke();
      dragRef.current = null;
      setGuides({ v: false, h: false });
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
  const frame =
    metric && doc && canvasBox
      ? {
          x: (metric.cx / doc.width) * canvasBox.clientWidth,
          y: (metric.cy / doc.height) * canvasBox.clientHeight,
          w: (metric.w / doc.width) * canvasBox.clientWidth,
          h: (metric.h / doc.height) * canvasBox.clientHeight,
          rot: metric.rot,
        }
      : null;
  void rev;

  const startHandle = (kind: "scale" | "rotate", event: React.PointerEvent) => {
    event.stopPropagation();
    event.preventDefault();
    const current = activeDoc();
    const layer = current?.layers.find((item) => item.id === selectedId);
    const canvas = canvasRef.current;
    if (!current || !layer || layer.locked || !canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * current.width;
    const y = ((event.clientY - rect.top) / rect.height) * current.height;
    if (kind === "scale") {
      dragRef.current = {
        kind: "scale",
        id: layer.id,
        cx: layer.x,
        cy: layer.y,
        dist: Math.max(8, Math.hypot(x - layer.x, y - layer.y)),
        ow: "width" in layer ? layer.width : 10,
        oh: "height" in layer ? layer.height : 10,
        font: layer.type === "text" ? layer.fontSize : 0,
        box: layer.type === "text" ? layer.width : 0,
        committed: false,
      };
    } else {
      dragRef.current = {
        kind: "rotate",
        id: layer.id,
        cx: layer.x,
        cy: layer.y,
        start: (Math.atan2(y - layer.y, x - layer.x) * 180) / Math.PI,
        rot: layer.rotation,
        committed: false,
      };
    }
  };

  return (
    <div ref={hostRef} className="relative min-h-0 flex-1 overflow-auto bg-bg touch-none" onContextMenu={(event) => event.preventDefault()}>
      <div className="flex min-h-full min-w-full items-center justify-center p-3">
        <div className="relative">
          <canvas ref={canvasRef} className="block rounded-sm shadow-2xl" />
          {guides.v && <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-accent" />}
          {guides.h && <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-accent" />}
          {frame && (
            <div
              className="pointer-events-none absolute border border-accent"
              style={{
                left: frame.x,
                top: frame.y,
                width: frame.w,
                height: frame.h,
                transform: `translate(-50%, -50%) rotate(${frame.rot}deg)`,
              }}
            >
              <button
                type="button"
                aria-label="Girar"
                className="pointer-events-auto absolute -top-8 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full border border-accent bg-surface"
                onPointerDown={(event) => startHandle("rotate", event)}
              />
              <button
                type="button"
                aria-label="Escalar"
                className="pointer-events-auto absolute -right-2 -bottom-2 h-5 w-5 rounded-full border border-accent bg-accent"
                onPointerDown={(event) => startHandle("scale", event)}
              />
            </div>
          )}
        </div>
      </div>
      <div className="absolute top-3 right-3 flex items-center gap-1 rounded-lg border border-line bg-surface p-1">
        <button type="button" className="h-9 w-9 text-sm" onClick={() => setZoom((value) => Math.max(0.4, value / 1.2))} aria-label="Alejar">
          −
        </button>
        <button type="button" className="h-9 px-2 text-xs text-muted" onClick={() => setZoom(1)}>
          {Math.round(zoom * 100)}%
        </button>
        <button type="button" className="h-9 w-9 text-sm" onClick={() => setZoom((value) => Math.min(4, value * 1.2))} aria-label="Acercar">
          +
        </button>
      </div>
    </div>
  );
}
