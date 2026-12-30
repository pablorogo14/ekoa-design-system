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
| `GroupedList` | Contenedor sin rol; las filas pulsables son botones | Cabecera como `<h2>` |
| `ListRow` | `<button>` si hay `onClick` | Título y subtítulo forman el nombre |
| `NavigationBar` | `<header>`; título grande como `<h1>` | Volver: el texto de `back` o «Volver» (`backLabel`) |
| `TabBar` | `<nav>` con botones | `aria-current="page"` en la activa |
| `Sheet` | `role="dialog"`, `aria-modal`; el foco entra, queda atrapado y vuelve; Escape cierra | Nombre = `title` |

El foco se ve con un anillo de 2 pt (`outline` de `ink`) en teclado y Switch Control. Con `prefers-reduced-motion` se quitan las transiciones.

## Limitaciones conocidas

1. **Texto en rem, sin probar en dispositivo.** Los estilos de texto (`--text-*`) van en rem y siguen el tamaño de letra del navegador o de la app (1 rem = 16 px por defecto, igual que en Figma). Se ha probado con la letra al 200 % en Storybook, pero no con Dynamic Type en un iPhone. Las alturas de barra son mínimas y crecen con el texto; los iconos, el Switch y los radios siguen en px.

## Corregido

- `ListRow` pulsable ya es un botón sin rol de lista encima (antes `role="listitem"` anulaba el de botón); `GroupedList` ya no declara `role="list"`.
- `NavigationBar` con `back={true}` tiene nombre accesible («Volver», configurable con `backLabel`).
- `Sheet` mueve el foco al abrirse, lo atrapa dentro, lo devuelve al cerrar y se cierra con Escape.

## Qué no está comprobado

- Ninguna prueba con VoiceOver ni con TalkBack.
- Ninguna prueba con Dynamic Type ni con zoom del 200 %.
- axe detecta solo una parte de los problemas; no sustituye una prueba manual.
