import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const root = process.cwd();
const dest = join(root, "android/app/src/main/assets/www");

function findIndexes(dir, acc) {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) findIndexes(path, acc);
    else if (name === "index.html") acc.push(path);
  }
}

const found = [];
findIndexes(join(root, ".output"), found);
findIndexes(join(root, "dist"), found);
const index =
  found.find((path) => path.endsWith(`${join("public", "index.html")}`)) ||
  found.find((path) => path.endsWith(`${join("client", "index.html")}`)) ||
  found[0];

rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });

if (!index) {
  writeFileSync(join(dest, "index.html"), fallbackHtml(), "utf8");
  console.log("[pack] no apareció index.html; el APK lleva la página de respaldo");
  process.exit(0);
}

cpSync(dirname(index), dest, { recursive: true });
console.log("[pack] copiado", dirname(index));

function fallbackHtml() {
  return `<!doctype html>
<html lang="es">
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Lienzo</title>
<body style="margin:0;background:#12110f;color:#f6f1e7;font-family:sans-serif">
  <main style="padding:32px;max-width:28rem">
    <p style="color:#e8a317;letter-spacing:.2em;font-size:12px">ESTUDIO</p>
    <h1 style="font-size:48px;margin:8px 0">Lienzo</h1>
    <p>Esta compilación no incluyó el estudio estático. Vuelve a lanzar la acción de GitHub con el proyecto completo.</p>
  </main>
</body>
</html>`;
}
