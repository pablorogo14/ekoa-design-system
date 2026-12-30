# Accesibilidad

## Objetivo

EKOA apunta a **WCAG 2.2 nivel AA** en lo que mide el sistema: contraste, tamaño de toque, foco, nombres accesibles y estado sin depender del color. Aún no hay una auditoría con lectores de pantalla (ver «Qué no está comprobado»).

## Qué se comprueba y cómo

| Qué | Cómo se comprueba |
| --- | --- |
| Reglas automáticas (axe) | Cada historia de Storybook pasa axe; el resultado está en la pestaña «Accessibility». |
| Contraste de los tokens | Calculado sobre `dist/tokens.css` (tabla de abajo). No lo comprueba el build. |
| Área táctil de 44 pt | Regla de diseño, no comprobada por el build (ver `DESIGN.md`). |
| Nombres, roles y estados | Lectura del código de `components/bundle.js` (tabla por componente). |

## Contrastes de los tokens

Relación de contraste calculada en cada tema. Mínimo: 4,5:1 para texto y 3:1 para bordes y controles.

| Par | Claro | Oscuro | Mínimo |
| --- | --- | --- | --- |
| `text-primary` sobre `surface-base` | 14,03 | 15,93 | 4,5 |
| `text-primary` sobre `surface-raised` | 16,13 | 14,72 | 4,5 |
| `text-primary` sobre `surface-sunken` | 12,32 | 12,83 | 4,5 |
| `text-secondary` sobre `surface-base` | 7,66 | 7,88 | 4,5 |
| `text-secondary` sobre `surface-raised` | 8,81 | 7,27 | 4,5 |
| `text-secondary` sobre `surface-sunken` | 6,73 | 6,34 | 4,5 |
| `action-primary-fg` sobre `action-primary-bg` (botón primario) | 14,03 | 15,93 | 4,5 |
| `status-danger-text` sobre `status-danger-subtle` (botón destructivo) | 4,95 | 5,32 | 4,5 |
| `status-danger-text` sobre `surface-base` (mensaje de error) | 4,93 | 6,66 | 4,5 |
| `status-danger-text` sobre `surface-raised` | 5,67 | 6,15 | 4,5 |
| `category-nature-accent` sobre `category-nature-subtle` (badge) | 4,95 | 6,18 | 4,5 |
| `category-food-text` sobre `category-food-subtle` (badge) | 4,87 | 5,18 | 4,5 |
| `border-strong` sobre `surface-base` (campos) | 3,24 | 4,68 | 3 |
| `border-strong` sobre `surface-raised` | 3,73 | 4,32 | 3 |
| `control-switch-off` sobre `surface-base` | 3,24 | 4,68 | 3 |

Todos los pares cumplen. Un único caso **no cumple y no se usa hoy**: `status-danger-text` sobre `surface-sunken` en claro (4,33). No pongas texto de error sobre una superficie hundida.

## Por componente

| Componente | Rol y teclado | Nombre y estado |
| --- | --- | --- |
| `Icon` | Decorativo (`aria-hidden`); con `title`, `role="img"` | Nombre = `title` |
| `Button` | `<button>`: Enter y Espacio | `loading` → `disabled` + `aria-busy`. Solo icono: pasa `aria-label` |
| `Chip` | `<button>` | `aria-pressed` si lleva `selected` |
| `Badge` | Texto sin rol | La categoría va escrita |
| `SegmentedControl` | Grupo de botones | `aria-pressed` en cada opción; `aria-label` en el grupo (opcional, pásalo) |
| `Switch` | `role="switch"`: Enter y Espacio | `aria-checked`; `aria-label` obligatorio fuera de una fila |
| `TextField` | `<input>` nativo | Etiqueta enlazada; `aria-describedby`; `aria-invalid` con error |
| `GroupedList` | `role="list"` | Cabecera como `<h2>` |
| `ListRow` | `<button>` si hay `onClick` | Ver limitación 1 |
| `NavigationBar` | `<header>`; título grande como `<h1>` | Ver limitación 2 |
| `TabBar` | `<nav>` con botones | `aria-current="page"` en la activa |
| `Sheet` | `role="dialog"`, `aria-modal` | Nombre = `title`. Ver limitación 3 |

El foco se ve con un anillo de 2 pt (`outline` de `ink`) en teclado y Switch Control. Con `prefers-reduced-motion` se quitan las transiciones.

## Limitaciones conocidas

Salen de leer el código; están por corregir:

1. **`ListRow` pulsable pierde su rol de botón.** Es un `<button>` con `role="listitem"`, y el rol explícito sustituye al de botón: un lector de pantalla puede no anunciarla como pulsable. Hay que dejar el rol en un contenedor, no en el botón.
2. **`NavigationBar` con `back={true}` no tiene nombre accesible.** El botón solo contiene el chevron decorativo. Con `back="Viajes"` sí tiene nombre; mientras tanto, pasa siempre un texto.
3. **`Sheet` no gestiona el foco.** No mueve el foco al abrirse, no lo atrapa dentro, no lo devuelve al cerrar y no se cierra con Escape. Solo se cierra con el botón o tocando el velo.
4. **Los tamaños de texto son px fijos.** El texto no sigue el tamaño de letra del sistema (Dynamic Type) y no se ha probado con tamaños grandes.

## Qué no está comprobado

- Ninguna prueba con VoiceOver ni con TalkBack.
- Ninguna prueba con Dynamic Type ni con zoom del 200 %.
- axe detecta solo una parte de los problemas; no sustituye una prueba manual.
