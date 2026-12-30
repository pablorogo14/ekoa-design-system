## Cuándo usarlo
- Para una fila de ajuste, navegación o dato dentro de una `GroupedList`.

## Cuándo no usarlo
- No la uses fuera de una `GroupedList`.
- No pongas más de un control en la parte final.

## Cómo elegir
- Con `onClick` es una fila pulsable y muestra chevron.
- Sin `onClick` es informativa. Para un ajuste, pon un `Switch` en `trailing`.
- `icon` acepta el nombre de un icono o un nodo propio.

## Accesibilidad
- Con `onClick` es un `<button>`, con alto mínimo de 56 pt.
- Con `onClick` el título y el subtítulo forman el nombre del botón.
