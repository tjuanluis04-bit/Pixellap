import { create } from "zustand";
import { makeDraw, makeImage, makeShape, makeText, inkFor } from "./model";
import { makeThumb } from "./render";
import type { Brush, Doc, Layer, Project, ShapeKind, Tool } from "./types";

const KEY = "lienzo.v1";

interface StudioState {
  ready: boolean;
  projects: Project[];
  activeId: string | null;
  selectedId: string | null;
  tool: Tool;
  sheet: boolean;
  brush: Brush;
  past: string[];
  future: string[];
  notice: string;
  boot: () => void;
  openNew: (doc: Doc) => void;
  openProject: (id: string) => void;
  close: () => void;
  deleteProject: (id: string) => void;
  commit: () => void;
  undo: () => void;
  redo: () => void;
  patchDoc: (partial: Partial<Doc>) => void;
  patchLayer: (id: string, partial: object) => void;
  select: (id: string | null) => void;
  setTool: (tool: Tool) => void;
  setSheet: (open: boolean) => void;
  setBrush: (partial: Partial<Brush>) => void;
  setNotice: (notice: string) => void;
  addText: () => void;
  addShape: (shape?: ShapeKind) => void;
  addImage: (src: string, w: number, h: number) => void;
  beginStroke: (x: number, y: number) => void;
  extendStroke: (x: number, y: number) => void;
  endStroke: () => void;
  deleteSelected: () => void;
  duplicateSelected: () => void;
  moveSelected: (dir: -1 | 1) => void;
  toggleLock: (id: string) => void;
  toggleVisible: (id: string) => void;
}

let persistTimer = 0;
let thumbTimer = 0;

function strip(project: Project): Doc {
  const { thumb: _thumb, ...doc } = project;
  return doc;
}

function persist(projects: Project[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ projects }));
  } catch {
    try {
      localStorage.setItem(KEY, JSON.stringify({ projects: projects.map((p) => ({ ...p, thumb: "" })) }));
    } catch {
      /* Cuota llena: el diseño sigue en memoria. */
    }
  }
}

export const useStudio = create<StudioState>((set, get) => {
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
      const next = projects.map((p) => (p.id === doc.id ? { ...p, thumb, updatedAt: Date.now() } : p));
      set({ projects: next });
      persist(next);
    }, 500);
  };

  const updateActive = (recipe: (doc: Project) => Project, touch = true) => {
    const { projects, activeId } = get();
    if (!activeId) return;
    const next = projects.map((p) => (p.id === activeId ? recipe(p) : p));
    set({ projects: next });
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
    brush: { color: "#1a1408", size: 14, erase: false },
    past: [],
    future: [],
    notice: "",
    boot: () => {
      if (get().ready) return;
      let projects: Project[] = [];
      try {
        const raw = localStorage.getItem(KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as { projects?: Project[] };
          if (Array.isArray(parsed.projects)) projects = parsed.projects;
        }
      } catch {
        projects = [];
      }
      set({ projects, ready: true });
    },
    openNew: (doc) => {
      const project: Project = { ...doc, thumb: "" };
      const projects = [project, ...get().projects].slice(0, 16);
      set({
        projects,
        activeId: project.id,
        selectedId: project.layers.at(-1)?.id ?? null,
        past: [],
        future: [],
        tool: "select",
        sheet: project.layers.some((layer) => layer.type === "text"),
      });
      scheduleThumb();
    },
    openProject: (id) => {
      const project = get().projects.find((p) => p.id === id);
      if (!project) return;
      set({
        activeId: id,
        selectedId: null,
        past: [],
        future: [],
        tool: "select",
        sheet: false,
      });
    },
    close: () => {
      scheduleThumb();
      set({ activeId: null, selectedId: null, sheet: false, tool: "select" });
    },
    deleteProject: (id) => {
      const projects = get().projects.filter((p) => p.id !== id);
      set({
        projects,
        activeId: get().activeId === id ? null : get().activeId,
      });
      persist(projects);
    },
    commit: () => {
      const doc = current();
      if (!doc) return;
      const snap = JSON.stringify(strip(doc));
      const past = [...get().past, snap].slice(-30);
      set({ past, future: [] });
    },
    undo: () => {
      const { past, future, activeId } = get();
      const doc = current();
      if (!doc || !past.length || !activeId) return;
      const prev = past[past.length - 1]!;
      const restored = JSON.parse(prev) as Doc;
      const nextFuture = [JSON.stringify(strip(doc)), ...future].slice(0, 30);
      updateActive(() => ({ ...restored, thumb: doc.thumb }), true);
      set({ past: past.slice(0, -1), future: nextFuture, selectedId: null });
    },
    redo: () => {
      const { past, future } = get();
      const doc = current();
      if (!doc || !future.length) return;
      const next = future[0]!;
      const restored = JSON.parse(next) as Doc;
      set({ past: [...past, JSON.stringify(strip(doc))].slice(-30), future: future.slice(1) });
      updateActive(() => ({ ...restored, thumb: doc.thumb }), true);
    },
    patchDoc: (partial) => {
      updateActive((doc) => ({ ...doc, ...partial, updatedAt: Date.now() }));
    },
    patchLayer: (id, partial) => {
      updateActive((doc) => ({
        ...doc,
        updatedAt: Date.now(),
        layers: doc.layers.map((layer) => (layer.id === id ? ({ ...layer, ...partial } as Layer) : layer)),
      }));
    },
    select: (id) => {
      const doc = current();
      const layer = doc?.layers.find((item) => item.id === id);
      const tool: Tool =
        layer?.type === "text"
          ? "text"
          : layer?.type === "shape"
            ? "shape"
            : layer?.type === "image"
              ? "image"
              : layer?.type === "draw"
                ? "draw"
                : get().tool === "draw"
                  ? "draw"
                  : "select";
      set({ selectedId: id, tool: id ? tool : get().tool, sheet: Boolean(id) || get().sheet });
    },
    setTool: (tool) => set({ tool, sheet: tool !== "select" }),
    setSheet: (sheet) => set({ sheet }),
    setBrush: (partial) => set({ brush: { ...get().brush, ...partial } }),
    setNotice: (notice) => set({ notice }),
    addText: () => {
      const doc = current();
      if (!doc) return;
      get().commit();
      const fill = inkFor(doc.background.color);
      const layer = makeText(doc.width, doc.height, fill);
      updateActive((project) => ({ ...project, layers: [...project.layers, layer], updatedAt: Date.now() }));
      set({ selectedId: layer.id, tool: "text", sheet: true });
    },
    addShape: (shape = "rect") => {
      const doc = current();
      if (!doc) return;
      get().commit();
      const layer = makeShape(doc.width, doc.height, shape);
      updateActive((project) => ({ ...project, layers: [...project.layers, layer], updatedAt: Date.now() }));
      set({ selectedId: layer.id, tool: "shape", sheet: true });
    },
    addImage: (src, w, h) => {
      const doc = current();
      if (!doc) return;
      get().commit();
      const layer = makeImage(doc.width, doc.height, src, w, h);
      updateActive((project) => ({ ...project, layers: [...project.layers, layer], updatedAt: Date.now() }));
      set({ selectedId: layer.id, tool: "image", sheet: true });
    },
    beginStroke: (x, y) => {
      const doc = current();
      if (!doc) return;
      const brush = get().brush;
      const selected = doc.layers.find((layer) => layer.id === get().selectedId && layer.type === "draw");
      const point = { x, y };
      if (selected && selected.type === "draw") {
        updateActive((project) => ({
          ...project,
          layers: project.layers.map((layer) =>
            layer.id === selected.id && layer.type === "draw"
              ? {
                  ...layer,
                  strokes: [...layer.strokes, { color: brush.color, size: brush.size, erase: brush.erase, points: [point] }],
                }
              : layer,
          ),
        }));
        return;
      }
      const layer = makeDraw(doc.width, doc.height);
      layer.strokes = [{ color: brush.color, size: brush.size, erase: brush.erase, points: [point] }];
      updateActive((project) => ({ ...project, layers: [...project.layers, layer] }));
      set({ selectedId: layer.id, tool: "draw", sheet: true });
    },
    extendStroke: (x, y) => {
      const id = get().selectedId;
      if (!id) return;
      updateActive((project) => ({
        ...project,
        layers: project.layers.map((layer) => {
          if (layer.id !== id || layer.type !== "draw" || layer.strokes.length === 0) return layer;
          const strokes = layer.strokes.slice();
          const last = strokes[strokes.length - 1]!;
          strokes[strokes.length - 1] = { ...last, points: [...last.points, { x, y }] };
          return { ...layer, strokes };
        }),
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
          return [{ ...layer, strokes }];
        }),
      }));
      if (removed) set({ selectedId: null });
    },
    deleteSelected: () => {
      const id = get().selectedId;
      if (!id) return;
      get().commit();
      updateActive((project) => ({ ...project, layers: project.layers.filter((layer) => layer.id !== id) }));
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
        y: layer.y + 24,
      } as Layer;
      if (copy.type === "draw") {
        copy.strokes = layer.type === "draw" ? layer.strokes.map((stroke) => ({ ...stroke, points: stroke.points.map((p) => ({ ...p })) })) : [];
      }
      updateActive((project) => ({ ...project, layers: [...project.layers, copy] }));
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
        layers.splice(next, 0, item!);
        return { ...project, layers };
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
    },
  };
});

export function activeDoc() {
  const { projects, activeId } = useStudio.getState();
  return projects.find((project) => project.id === activeId) ?? null;
}
