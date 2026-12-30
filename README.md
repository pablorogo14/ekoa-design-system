# EKOA · Design system

Design system de **EKOA**, una app de iPhone de viajes sostenibles. Sigue las convenciones de iOS con un tono cálido de papel y mapa. Incluye tokens de diseño y 12 componentes React.

- **Tokens** en formato [Design Tokens (DTCG) 2025.10](https://www.designtokens.org/), la primera versión estable del estándar del W3C Design Tokens Community Group.
- **Componentes** en `components/`, con React 18 como global y tipos TypeScript.
- **Mapa para agentes y colaboradores**: [`DESIGN.md`](DESIGN.md), con dónde está cada cosa y qué reglas comprueba el build.
- **Guía de uso** (contenido, color, tipografía, forma, navegación, toque): [`docs/guidelines.md`](docs/guidelines.md).
- **Catálogo de componentes**: [`docs/components.md`](docs/components.md).
- **Vista visual**: `index.html`, con secciones de color, tipografía, espaciado, radios, sombras, layout y componentes. Hay que servirla por HTTP (ver más abajo).

## Estructura

```
tokens/
  primitives.tokens.json    paletas de color por familia (neutral, moss, teal, clay, red, sage, sky); el número es el tono
  core.tokens.json          tipografía, espaciado, radios, sombras, layout, fuentes
  theme-light.tokens.json   colores semánticos del tema claro (apuntan a primitivos; con notas de uso)
  theme-dark.tokens.json    colores semánticos del tema oscuro (mismas claves que el claro)
dist/tokens.css             variables CSS y clases tipográficas (generado)
components/
  bundle.js                 define window.EKOA (necesita window.React)
  bundle.css                estilos de los componentes (necesita dist/tokens.css)
  index.d.ts                tipos
docs/                       guía de uso y catálogo de componentes
previews/                   portada y vistas previas de cada componente (se cargan en iframes)
site/                       estilos y lógica de la página de documentación
scripts/                    validate.mjs, build.mjs, lint.mjs (+ lint.test.mjs y fixtures), smoke.mjs
index.html                  página de documentación visual (barra lateral por secciones)
```

## Estándares que cumple

- Tokens con `$type`, `$value` y `$description`; colores en `srgb` con `components`, `alpha` y `hex`; dimensiones como `{ value, unit }` en `px`; tipografía y sombra como tokens compuestos; referencias con `{font.family.display}`.
- Extensión de archivo `.tokens.json`, aceptada por la especificación.
- Los temas claro y oscuro son archivos separados con las mismas claves. El validador comprueba que coinciden.
- Los datos propios que la especificación no cubre van en `$extensions` con la clave `com.ekoa` (altura de línea exacta en px, espaciado de letras en em y `text-transform` del `eyebrow`).
- El espaciado de letras se convirtió de em a px porque DTCG solo admite `px` y `rem`. Las clases CSS generadas conservan el valor en em.

## Comandos

```bash
npm install
npm run validate   # valida los tokens contra DTCG 2025.10
npm run build      # regenera dist/tokens.css
npm run lint       # rechaza colores y px sueltos en components/ (ver DESIGN.md)
npm test           # renderiza los 12 componentes
npm run check      # todo lo anterior
npm run storybook  # abre Storybook en local (puerto 6006)
npm run build-storybook  # genera storybook-static/
```

Después de tocar un `.tokens.json`, ejecuta `npm run build` y sube también `dist/`. El flujo de CI (`.github/workflows/check.yml`) falla si `dist/` no está al día.

## Verlo en el navegador

El escaparate del sistema es **Storybook** (`npm run storybook`): tokens, guía y los 12 componentes con controles y comprobación de accesibilidad. Las historias están en `stories/` y leen `dist/tokens.css` y `components/bundle.js` sin modificarlos.

Además hay una página estática (`index.html`). Las dos están publicadas en GitHub Pages:

- Página estática: https://pablorogo14.github.io/ekoa-design-system/
- Storybook: https://pablorogo14.github.io/ekoa-design-system/storybook/

Para ver la página estática en local hace falta un servidor, porque lee los tokens con `fetch`:

```bash
npx serve .
```

`.github/workflows/storybook-pages.yml` publica las dos con cada push a `main`. Requiere Settings → Pages → Source: «GitHub Actions».

## Uso

Detalle y ejemplo mínimo en [`docs/components.md`](docs/components.md). Para el tema oscuro, pon `data-theme="dark"` en `<html>` o en un contenedor.

## Pendientes conocidos

Vienen del artefacto original y no se han corregido aquí:

1. **`moss` en el tema oscuro** sigue en el verde azulado anterior (`#6eb9b2`), mientras que el claro pasó a verde oliva (`#626549`). Hay que decidir si se alinea o si la diferencia es intencionada.
2. **Archivo no está autoalojada**: se carga desde Google Fonts (pesos 700 y 800). `dist/tokens.css` no incluye `@font-face`.

## Licencia

Todos los derechos reservados. El código y los tokens se publican para consulta como parte de un porfolio, y no se concede permiso para reutilizarlos ni redistribuirlos.

## Origen

Exportado del artefacto "EKOA" (tipo Design System) de Claude, versión del 22/09/2026. Los tokens se convirtieron del formato propio del artefacto a DTCG; los componentes son idénticos byte a byte a los del artefacto.
