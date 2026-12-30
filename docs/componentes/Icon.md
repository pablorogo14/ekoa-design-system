## Cuándo usarlo
- Para reforzar una etiqueta de texto (fila de lista, botón, tab) o como acción sola con `title`.
- Los 10 iconos existentes cubren navegación, búsqueda, lugar, perfil, borrar y editar.

## Cuándo no usarlo
- No lo uses como único mensaje: un icono sin texto cercano necesita `title`.
- No dibujes iconos nuevos fuera del componente: mismo trazo (1,7; 2,2 en chevrones), cuadrícula de 24 pt y `currentColor`.
- No pongas color propio: hereda el del texto.

## Cómo elegir
- `filled` solo para el estado activo (tab seleccionada).
- `size`: 24 por defecto, 20 en filas, 14 en el chevron.

## Accesibilidad
- Sin `title` es decorativo (`aria-hidden`). Con `title` pasa a `role="img"` con ese nombre.
