## Cuándo usarlo
- Para la navegación principal de la app, de 3 a 5 secciones.

## Cuándo no usarlo
- No la uses para cambiar de vista dentro de una pantalla: usa `SegmentedControl`.
- No pongas más de 5 pestañas.

## Cómo elegir
- Cada elemento lleva `id`, `label` e `icon`. La pestaña activa usa el icono relleno.

## Accesibilidad
- Es un `<nav>` con `aria-label` («Principal» por defecto); la activa lleva `aria-current="page"`.
- Mide 83 pt (49 pt de barra + 34 pt de zona segura).
