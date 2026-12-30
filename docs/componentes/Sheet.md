## Cuándo usarlo
- Para una tarea breve que no cambia de pantalla: filtros, una confirmación, una elección.

## Cuándo no usarlo
- No la uses para flujos largos: usa una pantalla nueva.
- No apiles hojas.

## Cómo elegir
- Pon un botón principal dentro y deja el cierre en `closeLabel`.
- El contenedor debe ser `position: relative` y tener la altura de la pantalla.

## Accesibilidad
- `role="dialog"` con `aria-modal` y nombre tomado de `title`.
- Al abrirse mueve el foco a la hoja, lo mantiene dentro, lo devuelve al elemento anterior al cerrar y se cierra con Escape.
