import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { makeDoc, SIZES, TEMPLATES } from "@/studio/model";
import type { TemplateId } from "@/studio/types";
import { useStudio } from "@/studio/store";

export function Home() {
  const projects = useStudio((s) => s.projects);
  const openNew = useStudio((s) => s.openNew);
  const openProject = useStudio((s) => s.openProject);
  const deleteProject = useStudio((s) => s.deleteProject);
  const [width, setWidth] = useState(1080);
  const [height, setHeight] = useState(1080);
  const [askId, setAskId] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAskId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const create = (w: number, h: number, template: TemplateId) => {
    openNew(makeDoc(clamp(w), clamp(h), template));
  };

  return (
    <main className="h-dvh overflow-y-auto bg-bg text-fg">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-6 pb-16">
        <header className="flex flex-col gap-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-widest text-accent">ESTUDIO</p>
              <h1 className="font-display text-5xl leading-none text-fg">Lienzo</h1>
            </div>
            <p className="max-w-40 text-right text-xs text-muted">Tipografía, formas, fotos y trazos.</p>
          </div>
          <article className="overflow-hidden rounded-xl border border-line bg-ink text-fg">
            <div className="flex aspect-video flex-col justify-between p-5">
              <p className="text-xs tracking-widest text-accent">MÁS QUE UN EDITOR DE MINIATURAS</p>
              <div>
                <p className="font-display text-4xl leading-none">Curva, neón, glitch y degradado.</p>
                <p className="mt-3 max-w-sm text-sm text-muted">
                  Capas reales, guía al centro y exportación PNG. Pensado para el pulgar.
                </p>
              </div>
            </div>
            <div className="h-2 bg-accent" />
          </article>
        </header>

        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold">Tamaño</h2>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {SIZES.map((size) => (
              <button
                key={size.id}
                type="button"
                onClick={() => create(size.w, size.h, "blank")}
                className="flex min-h-16 flex-col items-start justify-center rounded-lg border border-line bg-surface px-3 py-2 text-left"
              >
                <span className="text-sm font-medium">{size.name}</span>
                <span className="text-xs text-muted">{size.detail}</span>
              </button>
            ))}
          </div>
          <form
            className="flex flex-wrap items-end gap-2 rounded-lg border border-line bg-surface p-3"
            onSubmit={(event) => {
              event.preventDefault();
              create(width, height, "blank");
            }}
          >
            <label className="flex flex-col gap-1 text-xs text-muted">
              Ancho
              <input
                inputMode="numeric"
                className="h-11 w-24 rounded-md border border-line bg-bg px-2 text-sm text-fg"
                value={width}
                onChange={(event) => setWidth(Number(event.target.value) || 0)}
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-muted">
              Alto
              <input
                inputMode="numeric"
                className="h-11 w-24 rounded-md border border-line bg-bg px-2 text-sm text-fg"
                value={height}
                onChange={(event) => setHeight(Number(event.target.value) || 0)}
              />
            </label>
            <button type="submit" className="h-11 rounded-md bg-accent px-4 text-sm font-semibold text-ink">
              <span className="inline-flex items-center gap-1">
                <Plus className="size-4" />
                Crear
              </span>
            </button>
          </form>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold">Plantillas</h2>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {TEMPLATES.filter((item) => item.id !== "blank").map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => create(item.id === "miniatura" ? 1280 : 1080, item.id === "miniatura" ? 720 : item.id === "historia" ? 1920 : 1350, item.id)}
                className="min-h-16 rounded-lg border border-line bg-surface-2 px-3 py-3 text-left"
              >
                <span className="block text-sm font-medium">{item.name}</span>
                <span className="text-xs text-muted">{item.blurb}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold">Recientes</h2>
          {projects.length === 0 ? (
            <p className="rounded-lg border border-dashed border-line px-3 py-6 text-sm text-muted">
              Todavía no hay diseños. Elige un tamaño para empezar.
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {projects.map((project) => (
                <li key={project.id} className="flex items-center gap-3 rounded-lg border border-line bg-surface p-2">
                  <button type="button" onClick={() => openProject(project.id)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                    {project.thumb ? (
                      <img src={project.thumb} alt="" className="h-14 w-14 rounded-md border border-line object-cover" />
                    ) : (
                      <span className="h-14 w-14 rounded-md border border-line bg-surface-2" />
                    )}
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">{project.name}</span>
                      <span className="text-xs text-muted">
                        {project.width}×{project.height}
                      </span>
                    </span>
                  </button>
                  {askId === project.id ? (
                    <button
                      type="button"
                      className="h-11 rounded-md bg-accent px-3 text-xs font-semibold text-ink"
                      onClick={() => {
                        deleteProject(project.id);
                        setAskId(null);
                      }}
                    >
                      Borrar
                    </button>
                  ) : (
                    <button
                      type="button"
                      aria-label={`Borrar ${project.name}`}
                      className="flex h-11 w-11 items-center justify-center rounded-md text-muted"
                      onClick={() => setAskId(project.id)}
                    >
                      <Trash2 className="size-4" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-xl border border-line bg-surface p-4">
          <h2 className="text-sm font-semibold">APK con GitHub y SPCK Editor</h2>
          <ol className="mt-3 flex list-decimal flex-col gap-2 pl-4 text-sm text-muted">
            <li>Descarga el proyecto y súbelo a un repositorio de GitHub.</li>
            <li>
              En SPCK Editor clona ese repo o haz push a <span className="text-fg">origin</span>. SPCK edita y
              sube el código; no compila el APK.
            </li>
            <li>
              Cada push a <span className="text-fg">main</span> corre la acción «Compilar APK».
            </li>
            <li>En GitHub → Actions descarga el artefacto lienzo-apk e instálalo.</li>
          </ol>
          <p className="mt-3 text-xs text-muted">
            Mientras tanto, en el navegador del teléfono: menú → Añadir a pantalla de inicio.
          </p>
        </section>
      </div>
    </main>
  );
}

function clamp(value: number) {
  if (!Number.isFinite(value)) return 1080;
  return Math.max(64, Math.min(4000, Math.round(value)));
}
