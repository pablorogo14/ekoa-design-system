## Cuándo usarlo
- Para elegir preferencias o filtrar una lista, con varias opciones visibles a la vez.

## Cuándo no usarlo
- No lo uses como botón de acción: para eso está `Button`.
- No lo uses para elegir entre 2 a 4 vistas del mismo contenido: usa `SegmentedControl`.

## Cómo elegir
- Con `selected` se comporta como interruptor; sin la propiedad, es una píldora pulsable.
- `tone="tinted"` es una píldora suave, siempre activa, para etiquetas pulsables.
- El área pulsable es de 44 pt aunque el dibujo mida 38 pt.

## Accesibilidad
- Es un `<button>`. Con `selected` expone `aria-pressed`.
- El estado seleccionado se distingue por relleno y por peso del texto, no solo por color.
