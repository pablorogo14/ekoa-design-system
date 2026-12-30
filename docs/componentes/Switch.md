## Cuándo usarlo
- Para activar o desactivar un ajuste que se aplica al momento.

## Cuándo no usarlo
- No lo uses si hace falta confirmar con un botón: usa un `Button`.
- No lo uses para elegir entre varias opciones.

## Cómo elegir
- Colócalo como `trailing` de una `ListRow`, con el nombre del ajuste en la fila.

## Accesibilidad
- `role="switch"` con `aria-checked`. Enter y Espacio lo activan.
- Pasa siempre `aria-label` (o ponlo en una `ListRow` con título).
- 51 × 31 pt con el área pulsable ampliada hasta 44 pt.
