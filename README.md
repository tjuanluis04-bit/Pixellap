# Lienzo

Estudio gráfico para el celular. El diseño corre en el navegador. El APK se compila en GitHub Actions; SPCK Editor sirve para editar el repo y subirlo.

## APK

1. Crea un repositorio en GitHub y sube este proyecto (sin `node_modules`).
2. En SPCK Editor: Git → clonar el repo, o abre la carpeta y haz push a `origin`. SPCK no compila Android.
3. El push a `main` dispara `.github/workflows/apk.yml`.
4. En GitHub → Actions descarga el artefacto `lienzo-apk`.
5. Instala el `.apk`. Si Android lo pide, permite orígenes desconocidos.

La acción exporta el estudio en modo estático (`LIENZO_SPA=1`) y lo mete en el WebView. Si esa exportación falla, el APK muestra una página de respaldo y puedes seguir diseñando en la web.
