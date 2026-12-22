import type { ReactNode } from "react";
import { SWATCHES } from "@/studio/fonts";

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2 border-t border-line pt-3">
      <h3 className="text-xs font-semibold tracking-wide text-muted">{title}</h3>
      {children}
    </section>
  );
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  onCommit,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  onCommit: () => void;
}) {
  const shown = Number.isInteger(step) ? Math.round(value) : Math.round(value * 10) / 10;
  return (
    <label className="flex flex-col gap-1">
      <span className="flex items-center justify-between text-xs text-muted">
        <span>{label}</span>
        <span className="text-fg">{shown}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onPointerDown={onCommit}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

export function ColorField({
  label,
  value,
  onChange,
  onCommit,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onCommit: () => void;
}) {
  const hex = /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#1a1408";
  return (
    <div className="flex flex-col gap-2">
      <label className="flex items-center justify-between gap-3">
        <span className="text-xs text-muted">{label}</span>
        <span className="flex items-center gap-2">
          <input
            aria-label={label}
            type="color"
            value={hex}
            className="h-9 w-11 rounded-md border border-line bg-transparent"
            onPointerDown={onCommit}
            onChange={(event) => onChange(event.target.value)}
          />
          <span className="w-16 text-xs uppercase text-fg">{hex}</span>
        </span>
      </label>
      <div className="flex flex-wrap gap-2">
        {SWATCHES.map((swatch) => (
          <button
            key={swatch}
            type="button"
            aria-label={swatch}
            className="h-7 w-7 rounded-full border border-line"
            style={{ background: swatch }}
            onClick={() => {
              onCommit();
              onChange(swatch);
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function Segment<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: { id: T; label: string }[];
  onChange: (id: T) => void;
}) {
  return (
    <div className="flex rounded-md border border-line p-1">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          onClick={() => onChange(option.id)}
          className={`flex-1 rounded-sm px-2 py-2 text-xs ${value === option.id ? "bg-accent text-ink" : "text-muted"}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
