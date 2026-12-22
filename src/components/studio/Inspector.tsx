import { useRef, type ReactNode } from "react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Copy,
  Eye,
  EyeOff,
  Italic,
  Lock,
  Strikethrough,
  Trash2,
  Underline,
  Unlock,
  ArrowDown,
  ArrowUp,
} from "lucide-react";
import { ColorField, Section, Segment, Slider } from "@/components/studio/controls";
import { EFFECTS, FONTS } from "@/studio/fonts";
import { SHAPES, compressImage } from "@/studio/model";
import { useStudio } from "@/studio/store";
import type { Align, BgKind, Blend, TextCase, TextEffect, TextLayer } from "@/studio/types";

export function Inspector() {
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
  const fileRef = useRef<HTMLInputElement>(null);

  if (!doc) return null;
  const layer = doc.layers.find((item) => item.id === selectedId) ?? null;

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    const image = await compressImage(file);
    addImage(image.src, image.w, image.h);
  };

  return (
    <div className="flex h-full flex-col gap-3 overflow-y-auto bg-surface px-3 py-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold">{layer ? layer.name : tool === "background" ? "Fondo" : "Capas"}</p>
        <div className="flex items-center">
          <IconButton label="Subir" onClick={() => useStudio.getState().moveSelected(1)} disabled={!layer}>
            <ArrowUp className="size-4" />
          </IconButton>
          <IconButton label="Bajar" onClick={() => useStudio.getState().moveSelected(-1)} disabled={!layer}>
            <ArrowDown className="size-4" />
          </IconButton>
          <IconButton label="Duplicar" onClick={() => useStudio.getState().duplicateSelected()} disabled={!layer}>
            <Copy className="size-4" />
          </IconButton>
          <IconButton label="Borrar" onClick={() => useStudio.getState().deleteSelected()} disabled={!layer}>
            <Trash2 className="size-4" />
          </IconButton>
        </div>
      </div>

      {layer?.type === "text" && (
        <TextInspector layer={layer} onCommit={commit} onChange={(partial) => patchLayer(layer.id, partial)} />
      )}

      {layer?.type === "shape" && (
        <>
          <div className="grid grid-cols-5 gap-1">
            {SHAPES.map((shape) => (
              <button
                key={shape.id}
                type="button"
                aria-label={shape.label}
                onClick={() => {
                  commit();
                  patchLayer(layer.id, { shape: shape.id });
                }}
                className={`h-10 rounded-md border text-xs ${layer.shape === shape.id ? "border-accent text-accent" : "border-line text-muted"}`}
              >
                {shape.label.slice(0, 3)}
              </button>
            ))}
          </div>
          <button type="button" className="h-10 rounded-md border border-line text-sm" onClick={() => addShape(layer.shape)}>
            Añadir otra forma
          </button>
          <ColorField label="Relleno" value={layer.fill} onCommit={commit} onChange={(fill) => patchLayer(layer.id, { fill })} />
          <label className="flex items-center justify-between text-sm">
            Degradado
            <input
              type="checkbox"
              checked={layer.useGradient}
              onChange={(event) => {
                commit();
                patchLayer(layer.id, { useGradient: event.target.checked });
              }}
            />
          </label>
          {layer.useGradient && (
            <>
              <ColorField
                label="Desde"
                value={layer.gradientFrom}
                onCommit={commit}
                onChange={(gradientFrom) => patchLayer(layer.id, { gradientFrom })}
              />
              <ColorField
                label="Hasta"
                value={layer.gradientTo}
                onCommit={commit}
                onChange={(gradientTo) => patchLayer(layer.id, { gradientTo })}
              />
              <Slider
                label="Ángulo"
                min={0}
                max={360}
                value={layer.gradientAngle}
                onCommit={commit}
                onChange={(gradientAngle) => patchLayer(layer.id, { gradientAngle })}
              />
            </>
          )}
          <ColorField label="Contorno" value={layer.stroke} onCommit={commit} onChange={(stroke) => patchLayer(layer.id, { stroke })} />
          <Slider label="Grosor" min={0} max={48} value={layer.strokeWidth} onCommit={commit} onChange={(strokeWidth) => patchLayer(layer.id, { strokeWidth })} />
          <Slider label="Radio" min={0} max={240} value={layer.radius} onCommit={commit} onChange={(radius) => patchLayer(layer.id, { radius })} />
          <Slider label="Ancho" min={12} max={doc.width} value={layer.width} onCommit={commit} onChange={(width) => patchLayer(layer.id, { width })} />
          <Slider label="Alto" min={12} max={doc.height} value={layer.height} onCommit={commit} onChange={(height) => patchLayer(layer.id, { height })} />
        </>
      )}

      {layer?.type === "image" && (
        <>
          <button type="button" className="h-10 rounded-md bg-accent text-sm font-semibold text-ink" onClick={() => fileRef.current?.click()}>
            Reemplazar foto
          </button>
          <Slider label="Brillo" min={20} max={180} value={layer.brightness} onCommit={commit} onChange={(brightness) => patchLayer(layer.id, { brightness })} />
          <Slider label="Contraste" min={20} max={180} value={layer.contrast} onCommit={commit} onChange={(contrast) => patchLayer(layer.id, { contrast })} />
          <Slider label="Saturación" min={0} max={200} value={layer.saturate} onCommit={commit} onChange={(saturate) => patchLayer(layer.id, { saturate })} />
          <Slider label="Desenfoque" min={0} max={20} value={layer.blur} onCommit={commit} onChange={(blur) => patchLayer(layer.id, { blur })} />
          <Slider label="Gris" min={0} max={100} value={layer.grayscale} onCommit={commit} onChange={(grayscale) => patchLayer(layer.id, { grayscale })} />
          <Slider label="Tono" min={0} max={360} value={layer.hue} onCommit={commit} onChange={(hue) => patchLayer(layer.id, { hue })} />
        </>
      )}

      {(tool === "draw" || layer?.type === "draw") && (
        <Section title="Pincel">
          <ColorField label="Color" value={brush.color} onCommit={() => {}} onChange={(color) => setBrush({ color })} />
          <Slider label="Grosor" min={2} max={80} value={brush.size} onCommit={() => {}} onChange={(size) => setBrush({ size })} />
          <Segment
            value={brush.erase ? "erase" : "draw"}
            options={[
              { id: "draw", label: "Dibujar" },
              { id: "erase", label: "Borrar" },
            ]}
            onChange={(id) => setBrush({ erase: id === "erase" })}
          />
          <p className="text-xs text-muted">Traza con el dedo sobre el lienzo. Mover para seleccionar de nuevo.</p>
        </Section>
      )}

      {tool === "image" && !layer && (
        <button type="button" className="h-11 rounded-md bg-accent text-sm font-semibold text-ink" onClick={() => fileRef.current?.click()}>
          Elegir foto
        </button>
      )}

      {(tool === "background" || !layer) && tool !== "draw" && (
        <BackgroundFields />
      )}

      {layer && layer.type !== "draw" && (
        <Section title="Colocación">
          <div className="grid grid-cols-2 gap-2">
            <button type="button" className="h-10 rounded-md border border-line text-xs" onClick={() => { commit(); patchLayer(layer.id, { x: doc.width / 2 }); }}>
              Centro horizontal
            </button>
            <button type="button" className="h-10 rounded-md border border-line text-xs" onClick={() => { commit(); patchLayer(layer.id, { y: doc.height / 2 }); }}>
              Centro vertical
            </button>
          </div>
          <Slider label="Rotación" min={-180} max={180} value={layer.rotation} onCommit={commit} onChange={(rotation) => patchLayer(layer.id, { rotation })} />
          <Slider label="Opacidad" min={5} max={100} value={Math.round(layer.opacity * 100)} onCommit={commit} onChange={(value) => patchLayer(layer.id, { opacity: value / 100 })} />
          <Segment
            value={layer.blend}
            options={[
              { id: "source-over" as Blend, label: "Normal" },
              { id: "multiply" as Blend, label: "Multiplica" },
              { id: "screen" as Blend, label: "Trama" },
              { id: "overlay" as Blend, label: "Superpone" },
            ]}
            onChange={(blend) => {
              commit();
              patchLayer(layer.id, { blend });
            }}
          />
        </Section>
      )}

      <Section title="Capas">
        <ul className="flex flex-col gap-1">
          {[...doc.layers].reverse().map((item) => (
            <li key={item.id}>
              <div className={`flex items-center gap-1 rounded-md border px-1 ${item.id === selectedId ? "border-accent" : "border-line"}`}>
                <button type="button" className="h-10 min-w-0 flex-1 truncate px-2 text-left text-sm" onClick={() => select(item.id)}>
                  {item.name}
                </button>
                <IconButton label={item.visible ? "Ocultar" : "Mostrar"} onClick={() => useStudio.getState().toggleVisible(item.id)}>
                  {item.visible ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
                </IconButton>
                <IconButton label={item.locked ? "Desbloquear" : "Bloquear"} onClick={() => useStudio.getState().toggleLock(item.id)}>
                  {item.locked ? <Lock className="size-4" /> : <Unlock className="size-4" />}
                </IconButton>
              </div>
            </li>
          ))}
          {doc.layers.length === 0 && <li className="text-xs text-muted">Sin capas. Añade texto o una forma.</li>}
        </ul>
      </Section>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          void onFile(file);
          event.target.value = "";
        }}
      />
    </div>
  );
}

function BackgroundFields() {
  const doc = useStudio((s) => s.projects.find((p) => p.id === s.activeId) ?? null);
  const commit = useStudio((s) => s.commit);
  const patchDoc = useStudio((s) => s.patchDoc);
  if (!doc) return null;
  const bg = doc.background;
  const kinds: { id: BgKind; label: string }[] = [
    { id: "solid", label: "Sólido" },
    { id: "linear", label: "Lineal" },
    { id: "radial", label: "Radial" },
    { id: "dots", label: "Puntos" },
    { id: "grid", label: "Grilla" },
    { id: "diagonal", label: "Diagonal" },
  ];
  return (
    <Section title="Fondo">
      <Segment
        value={bg.kind}
        options={kinds}
        onChange={(kind) => {
          commit();
          patchDoc({ background: { ...bg, kind } });
        }}
      />
      <ColorField
        label="Color"
        value={bg.color}
        onCommit={commit}
        onChange={(color) => patchDoc({ background: { ...bg, color } })}
      />
      {bg.kind !== "solid" && (
        <ColorField
          label="Segundo"
          value={bg.color2}
          onCommit={commit}
          onChange={(color2) => patchDoc({ background: { ...bg, color2 } })}
        />
      )}
      {(bg.kind === "linear" || bg.kind === "diagonal") && (
        <Slider
          label="Ángulo"
          min={0}
          max={360}
          value={bg.angle}
          onCommit={commit}
          onChange={(angle) => patchDoc({ background: { ...bg, angle } })}
        />
      )}
    </Section>
  );
}

function TextInspector({
  layer,
  onCommit,
  onChange,
}: {
  layer: TextLayer;
  onCommit: () => void;
  onChange: (partial: Partial<TextLayer>) => void;
}) {
  const armed = useRef(false);
  const edit = (partial: Partial<TextLayer>) => {
    if (!armed.current) {
      onCommit();
      armed.current = true;
    }
    onChange(partial);
  };
  return (
    <div className="flex flex-col gap-3">
      <textarea
        value={layer.text}
        rows={3}
        className="w-full resize-none rounded-md border border-line bg-bg px-3 py-2 text-sm"
        onFocus={() => {
          armed.current = false;
        }}
        onChange={(event) => edit({ text: event.target.value, name: event.target.value.split("\n")[0]?.slice(0, 22) || "Texto" })}
      />
      <p className="truncate text-lg" style={{ fontFamily: layer.fontFamily }}>
        {layer.text || "Aa"}
      </p>
      <label className="flex flex-col gap-1 text-xs text-muted">
        Familia
        <select
          className="h-11 rounded-md border border-line bg-bg px-2 text-sm text-fg"
          value={layer.fontFamily}
          onChange={(event) => {
            onCommit();
            onChange({ fontFamily: event.target.value });
          }}
        >
          {FONTS.map((font) => (
            <option key={font.family} value={font.family} style={{ fontFamily: font.family }}>
              {font.label}
            </option>
          ))}
        </select>
      </label>
      <div className="flex gap-1 overflow-x-auto pb-1">
        {FONTS.map((font) => (
          <button
            key={font.family}
            type="button"
            style={{ fontFamily: font.family }}
            onClick={() => {
              onCommit();
              onChange({ fontFamily: font.family });
            }}
            className={`h-10 shrink-0 rounded-md border px-3 text-sm ${layer.fontFamily === font.family ? "border-accent text-fg" : "border-line text-muted"}`}
          >
            {font.label}
          </button>
        ))}
      </div>
      <Slider label="Tamaño" min={8} max={420} value={layer.fontSize} onCommit={onCommit} onChange={(fontSize) => onChange({ fontSize })} />
      <Slider label="Peso" min={400} max={900} step={100} value={layer.fontWeight} onCommit={onCommit} onChange={(fontWeight) => onChange({ fontWeight })} />
      <div className="flex gap-1">
        <Toggle on={layer.fontWeight >= 700} label="Negrita" onClick={() => { onCommit(); onChange({ fontWeight: layer.fontWeight >= 700 ? 500 : 800 }); }}>
          <Bold className="size-4" />
        </Toggle>
        <Toggle on={layer.italic} label="Cursiva" onClick={() => { onCommit(); onChange({ italic: !layer.italic }); }}>
          <Italic className="size-4" />
        </Toggle>
        <Toggle on={layer.underline} label="Subrayado" onClick={() => { onCommit(); onChange({ underline: !layer.underline }); }}>
          <Underline className="size-4" />
        </Toggle>
        <Toggle on={layer.strike} label="Tachado" onClick={() => { onCommit(); onChange({ strike: !layer.strike }); }}>
          <Strikethrough className="size-4" />
        </Toggle>
      </div>
      <div className="flex gap-1">
        <Toggle on={layer.align === "left"} label="Izquierda" onClick={() => { onCommit(); onChange({ align: "left" satisfies Align }); }}>
          <AlignLeft className="size-4" />
        </Toggle>
        <Toggle on={layer.align === "center"} label="Centro" onClick={() => { onCommit(); onChange({ align: "center" }); }}>
          <AlignCenter className="size-4" />
        </Toggle>
        <Toggle on={layer.align === "right"} label="Derecha" onClick={() => { onCommit(); onChange({ align: "right" }); }}>
          <AlignRight className="size-4" />
        </Toggle>
      </div>
      <Segment
        value={layer.textCase}
        options={[
          { id: "none" as TextCase, label: "Aa" },
          { id: "upper" as TextCase, label: "AA" },
          { id: "lower" as TextCase, label: "aa" },
          { id: "title" as TextCase, label: "Título" },
        ]}
        onChange={(textCase) => {
          onCommit();
          onChange({ textCase });
        }}
      />
      <Slider label="Tracking" min={-20} max={80} value={layer.letterSpacing} onCommit={onCommit} onChange={(letterSpacing) => onChange({ letterSpacing })} />
      <Slider label="Interlineado" min={0.7} max={2.2} step={0.05} value={layer.lineHeight} onCommit={onCommit} onChange={(lineHeight) => onChange({ lineHeight })} />
      <Slider label="Ancho de caja" min={40} max={1600} value={layer.width} onCommit={onCommit} onChange={(width) => onChange({ width })} />
      <Slider label="Curva" min={-180} max={180} value={layer.curve} onCommit={onCommit} onChange={(curve) => onChange({ curve })} />
      <ColorField label="Color" value={layer.fill} onCommit={onCommit} onChange={(fill) => onChange({ fill })} />
      <label className="flex items-center justify-between text-sm">
        Degradado en el texto
        <input
          type="checkbox"
          checked={layer.useGradient}
          onChange={(event) => {
            onCommit();
            onChange({ useGradient: event.target.checked });
          }}
        />
      </label>
      {layer.useGradient && (
        <>
          <ColorField label="Desde" value={layer.gradientFrom} onCommit={onCommit} onChange={(gradientFrom) => onChange({ gradientFrom })} />
          <ColorField label="Hasta" value={layer.gradientTo} onCommit={onCommit} onChange={(gradientTo) => onChange({ gradientTo })} />
          <Slider label="Ángulo del degradado" min={0} max={360} value={layer.gradientAngle} onCommit={onCommit} onChange={(gradientAngle) => onChange({ gradientAngle })} />
        </>
      )}
      <div className="flex flex-wrap gap-1">
        {EFFECTS.map((effect) => (
          <button
            key={effect.id}
            type="button"
            onClick={() => {
              onCommit();
              onChange({ effect: effect.id as TextEffect });
            }}
            className={`h-9 rounded-full border px-3 text-xs ${layer.effect === effect.id ? "border-accent bg-accent text-ink" : "border-line text-muted"}`}
          >
            {effect.label}
          </button>
        ))}
      </div>
      <ColorField label="Contorno" value={layer.stroke} onCommit={onCommit} onChange={(stroke) => onChange({ stroke })} />
      <Slider label="Grosor del contorno" min={0} max={40} value={layer.strokeWidth} onCommit={onCommit} onChange={(strokeWidth) => onChange({ strokeWidth })} />
      <ColorField label="Sombra" value={layer.shadowColor.startsWith("#") ? layer.shadowColor : "#1a1408"} onCommit={onCommit} onChange={(shadowColor) => onChange({ shadowColor })} />
      <Slider label="Desenfoque de sombra" min={0} max={80} value={layer.shadowBlur} onCommit={onCommit} onChange={(shadowBlur) => onChange({ shadowBlur })} />
      <Slider label="Sombra X" min={-80} max={80} value={layer.shadowX} onCommit={onCommit} onChange={(shadowX) => onChange({ shadowX })} />
      <Slider label="Sombra Y" min={-80} max={80} value={layer.shadowY} onCommit={onCommit} onChange={(shadowY) => onChange({ shadowY })} />
      <ColorField label="Resaltado" value={layer.highlight || "#000000"} onCommit={onCommit} onChange={(highlight) => onChange({ highlight })} />
      <button type="button" className="h-9 text-left text-xs text-muted" onClick={() => { onCommit(); onChange({ highlight: "" }); }}>
        Quitar resaltado
      </button>
      <Slider label="Padding" min={0} max={80} value={layer.highlightPad} onCommit={onCommit} onChange={(highlightPad) => onChange({ highlightPad })} />
      <Slider label="Radio del resaltado" min={0} max={80} value={layer.highlightRadius} onCommit={onCommit} onChange={(highlightRadius) => onChange({ highlightRadius })} />
    </div>
  );
}

function Toggle({
  on,
  label,
  onClick,
  children,
}: {
  on: boolean;
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={on}
      onClick={onClick}
      className={`flex h-11 flex-1 items-center justify-center rounded-md border ${on ? "border-accent bg-accent text-ink" : "border-line text-fg"}`}
    >
      {children}
    </button>
  );
}

function IconButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button type="button" aria-label={label} disabled={disabled} onClick={onClick} className="flex h-10 w-10 items-center justify-center rounded-md text-fg disabled:opacity-30">
      {children}
    </button>
  );
}
