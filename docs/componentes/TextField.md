## Cuándo usarlo
- Para una respuesta corta de una línea, con etiqueta siempre visible.

## Cuándo no usarlo
- No uses solo el `placeholder` como etiqueta.
- No lo uses para textos largos.

## Cómo elegir
- `hint` explica cómo rellenarlo; `error` dice qué pasó y qué hacer. Si hay error, sustituye al hint.
- Acepta los atributos de `<input>` (`type`, `inputMode`, `autoComplete`, `required`…).

## Accesibilidad
- La etiqueta va enlazada al campo (`for` / `id`). El mensaje se enlaza con `aria-describedby`.
- Con `error` se marca `aria-invalid`. El error no depende solo del color: lleva texto.
- El borde mide 3:1 o más sobre el fondo en ambos temas.
