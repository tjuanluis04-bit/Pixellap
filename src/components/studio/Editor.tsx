import { useEffect } from "react";
import {
  ArrowLeft,
  Image as ImageIcon,
  Layers,
  MousePointer2,
  Palette,
  Pencil,
  Redo2,
  Square,
  Type,
  Undo2,
  Download,
} from "lucide-react";
import { Inspector } from "@/components/studio/Inspector";
import { Stage } from "@/components/studio/Stage";
import { exportDataUrl, saveExport } from "@/studio/render";
import { activeDoc, useStudio } from "@/studio/store";
import type { Tool } from "@/studio/types";

const TOOLS: { id: Tool; label: string; icon: typeof Type }[] = [
  { id: "select", label: "Mover", icon: MousePointer2 },
  { id: "text", label: "Texto", icon: Type },
  { id: "shape", label: "Forma", icon: Square },
  { id: "image", label: "Foto", icon: ImageIcon },
  { id: "draw", label: "Lápiz", icon: Pencil },
  { id: "background", label: "Fondo", icon: Palette },
  { id: "layers", label: "Capas", icon: Layers },
];

export function Editor() {
  const doc = useStudio((s) => s.projects.find((p) => p.id === s.activeId) ?? null);
  const tool = useStudio((s) => s.tool);
  const sheet = useStudio((s) => s.sheet);
  const notice = useStudio((s) => s.notice);
  const past = useStudio((s) => s.past.length);
  const future = useStudio((s) => s.future.length);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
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

  const choose = (next: Tool) => {
    const state = useStudio.getState();
    if (next === "text") {
      const selected = doc.layers.find((layer) => layer.id === state.selectedId);
      if (selected?.type === "text") {
        state.setTool("text");
        return;
      }
      state.addText();
      return;
    }
    if (next === "shape") {
      const selected = doc.layers.find((layer) => layer.id === state.selectedId);
      if (selected?.type === "shape") {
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

  const exportAs = async (type: "image/png" | "image/jpeg") => {
    const current = activeDoc();
    if (!current) return;
    const ext = type === "image/png" ? "png" : "jpg";
    const slug = current.name.toLowerCase().replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "lienzo";
    const data = await exportDataUrl(current, type);
    const mode = await saveExport(`${slug}.${ext}`, data);
    useStudio.getState().setNotice(mode === "apk" ? "Guardado en Descargas" : mode === "share" ? "Listo para compartir" : "Imagen descargada");
    window.setTimeout(() => useStudio.getState().setNotice(""), 2200);
  };

  return (
    <div className="flex h-dvh flex-col bg-bg text-fg md:flex-row">
      <nav className="order-last flex shrink-0 border-t border-line bg-surface md:order-none md:w-16 md:flex-col md:border-t-0 md:border-r">
        {TOOLS.map((item) => {
          const Icon = item.icon;
          const active = tool === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-label={item.label}
              onClick={() => choose(item.id)}
              className={`flex h-14 flex-1 flex-col items-center justify-center gap-0.5 md:h-16 md:flex-none ${active ? "text-accent" : "text-muted"}`}
            >
              <Icon className="size-5" />
              <span className="text-xs md:sr-only">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="relative flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-2">
          <button type="button" aria-label="Volver" className="flex h-10 w-10 items-center justify-center" onClick={() => useStudio.getState().close()}>
            <ArrowLeft className="size-5" />
          </button>
          <input
            value={doc.name}
            aria-label="Nombre del diseño"
            onChange={(event) => useStudio.getState().patchDoc({ name: event.target.value })}
            className="min-w-0 flex-1 bg-transparent text-sm font-medium outline-none"
          />
          <button type="button" aria-label="Deshacer" disabled={!past} className="flex h-10 w-10 items-center justify-center disabled:opacity-30" onClick={() => useStudio.getState().undo()}>
            <Undo2 className="size-4" />
          </button>
          <button type="button" aria-label="Rehacer" disabled={!future} className="flex h-10 w-10 items-center justify-center disabled:opacity-30" onClick={() => useStudio.getState().redo()}>
            <Redo2 className="size-4" />
          </button>
          <button type="button" className="h-9 rounded-md bg-accent px-3 text-xs font-semibold text-ink" onClick={() => void exportAs("image/png")}>
            <span className="inline-flex items-center gap-1">
              <Download className="size-3.5" />
              PNG
            </span>
          </button>
          <button type="button" className="h-9 rounded-md border border-line px-2 text-xs" onClick={() => void exportAs("image/jpeg")}>
            JPG
          </button>
        </header>
        <Stage />
        {notice && <p className="absolute bottom-20 left-1/2 z-10 -translate-x-1/2 rounded-full bg-accent px-3 py-2 text-xs font-semibold text-ink">{notice}</p>}
        {sheet && (
          <div className="h-72 shrink-0 border-t border-line md:hidden">
            <Inspector />
          </div>
        )}
      </div>

      <aside className="hidden w-80 shrink-0 border-l border-line md:block">
        <Inspector />
      </aside>
    </div>
  );
}
