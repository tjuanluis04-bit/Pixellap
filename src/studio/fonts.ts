export interface FontFace {
  label: string;
  family: string;
}

export const FONTS: FontFace[] = [
  { label: "Outfit", family: "Outfit" },
  { label: "Fraunces", family: "Fraunces" },
  { label: "Playfair", family: "Playfair Display" },
  { label: "Baskerville", family: "Libre Baskerville" },
  { label: "Cinzel", family: "Cinzel" },
  { label: "Abril", family: "Abril Fatface" },
  { label: "Bebas", family: "Bebas Neue" },
  { label: "Anton", family: "Anton" },
  { label: "Oswald", family: "Oswald" },
  { label: "Archivo Black", family: "Archivo Black" },
  { label: "Teko", family: "Teko" },
  { label: "Russo", family: "Russo One" },
  { label: "Space Grotesk", family: "Space Grotesk" },
  { label: "Raleway", family: "Raleway" },
  { label: "Comfortaa", family: "Comfortaa" },
  { label: "Pacifico", family: "Pacifico" },
  { label: "Lobster", family: "Lobster" },
  { label: "Caveat", family: "Caveat" },
  { label: "Marker", family: "Permanent Marker" },
  { label: "Plex Mono", family: "IBM Plex Mono" },
];

export const SWATCHES = [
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
  "#d9cbb8",
];

export const EFFECTS: { id: import("./types").TextEffect; label: string }[] = [
  { id: "none", label: "Ninguno" },
  { id: "neon", label: "Neón" },
  { id: "outline", label: "Contorno" },
  { id: "hollow", label: "Hueco" },
  { id: "echo", label: "Eco" },
  { id: "glitch", label: "Glitch" },
  { id: "retro", label: "Retro" },
  { id: "longshadow", label: "Sombra" },
  { id: "soft", label: "Suave" },
];
