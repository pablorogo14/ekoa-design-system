# DESIGN.md · EKOA

Mapa del design system. Aquí solo hay dónde está cada cosa y qué no se hace; el detalle vive en los archivos enlazados.

## Dónde está cada cosa

| Necesito… | Mira en |
| --- | --- |
| Colores (primitivos y semánticos), espaciado, radios, sombras, tipografía | `tokens/*.tokens.json` (fuente) y `dist/tokens.css` (generado, lo que usa el código) |
| Un componente que ya exista | `docs/components.md` (nombre, para qué sirve, props) y `components/index.d.ts` |
| Criterio de contenido, color, tipografía, navegación y toque | `docs/guidelines.md` |
| Cuándo usar (y cuándo no) cada componente | `docs/componentes/<Nombre>.md` (se muestra en cada página de Storybook) |
| Accesibilidad: contrastes, roles y limitaciones conocidas | `docs/accesibilidad.md` |
| Pantallas tipo (ajustes, formulario, confirmación, filtros) | `stories/Patrones.stories.jsx` |
| Ver el sistema renderizado | [Storybook](https://pablorogo14.github.io/ekoa-design-system/storybook/) (en local, `npm run storybook`); la página estática `index.html` se publica en la [dirección principal](https://pablorogo14.github.io/ekoa-design-system/) |

Antes de crear algo nuevo, busca en `docs/components.md`: si existe, se reutiliza.

## Reglas que el build comprueba (`npm run check`)

Si las incumples, el build falla; no hay avisos.

- **Ningún color literal** en `components/` (`#hex`, `rgb()`, `white`…): usa `var(--color-…)` o el alias del token.
- **Ningún px literal** en `padding`, `margin`, `gap` ni `border-radius`: usa `var(--space-N)` o `var(--radius-…)`.
- **Ningún tamaño, altura de línea, peso ni espaciado de letras literal**: usa `font: var(--text-<estilo>)` y, si el estilo lo tiene, `letter-spacing: var(--text-<estilo>-tracking)`.
- **Ningún `var(--x)` inventado**: toda variable debe existir en `dist/tokens.css`.
- **Los colores semánticos apuntan a la paleta** (`{palette.familia.paso}`); solo los translúcidos llevan valor propio.
- **Tokens válidos** (DTCG 2025.10) y temas claro y oscuro con las mismas claves.
- Una excepción se declara con `/* lint-allow: motivo */` en la línea de encima. El motivo es obligatorio y se lista en cada ejecución.

## Reglas que NO comprueba el build (se cumplen a mano)

- No añadas variantes de botón ni componentes nuevos sin decidirlo antes.
- Categorías solo Naturaleza, Gastronomía y Comunidad local.
- Archivo solo de Title 3 hacia arriba; de Headline hacia abajo, SF Pro.
- Todo control pulsable mide al menos `tap-min` (44 pt).
- Los estilos de texto van en rem (1 rem = 16 px): en Figma siguen siendo los mismos px, y en código escalan con el tamaño de letra del usuario. Las alturas de barra son mínimas, no fijas.
- No uses `ink-faint` para texto ni iconos que informen.
- No reutilices `moss` ni `clay` para parques o agua: hay tokens de mapa.
- El estado nunca se comunica solo con color.

## Flujo de trabajo

**Figma (se diseña) → GitHub (versiona) → Storybook (muestra).**

- **Figma** es el origen: variables, estilos y componentes se crean y cambian ahí primero.
- **GitHub** guarda cada versión del sistema (tokens, componentes y documentación) con ramas, PR y releases.
- **Storybook** es el escaparate principal (tokens, guía, accesibilidad, componentes y patrones). Se lee de este repositorio y se publica en Pages con cada push a `main`, junto a la página estática `index.html`.

## Cómo se cambia el sistema

1. El cambio nace en Figma.
2. Se refleja en el repo: edita el token en `tokens/` (nunca `dist/` a mano) o el componente en `components/`.
3. `npm run check` (valida, regenera `dist/`, lint y smoke test) y sube `dist/` con el cambio.
4. Cambia por rama y PR; `main` no se toca directo.
5. Figma manda: si Figma y el repo difieren, el repo se alinea con Figma mediante un PR, salvo que se decida lo contrario. La skill `auditoria-ds` detecta las diferencias.
