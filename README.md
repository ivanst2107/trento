# Trento Solutions — sitio web

Sitio institucional bilingüe (ES/EN) de Trento Solutions (Contabilidad · Finanzas · Fiscal · Auditoría Interna), sin dependencias de runtime y construido con Vite para GitHub Pages.

## Editar textos

- **Español:** directamente en `index.html` (cada texto traducible tiene `data-i18n`).
- **Inglés:** en `src/i18n.js`, usando la misma clave `data-i18n`.
- **Aviso de privacidad:** `aviso-privacidad.html` (solo español).

## Desarrollo local

Requiere Node 20+ para compilar con Vite (o cualquier servidor estático local para previsualizar).

```bash
npm install
npm run dev      # http://localhost:5173/
npm run build    # genera dist/
```

## Publicación

Cada push a `main` compila y publica en GitHub Pages mediante `.github/workflows/deploy.yml`.
