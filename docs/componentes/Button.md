## Cuándo usarlo
- Para lanzar una acción con un toque. La etiqueta dice qué pasa: «Generar viaje», «Eliminar día».

## Cuándo no usarlo
- No lo uses para navegar entre pantallas si hay un `ListRow` o una `TabBar` que lo resuelva.
- No añadas variantes nuevas sin decidirlo antes.
- No uses «Enviar», «OK» o «Continuar» sueltos.

## Cómo elegir
- **primary:** la acción principal de la pantalla. Una por pantalla.
- **secondary:** alternativa a la principal.
- **destructive:** borra o descarta; nombra la consecuencia («Eliminar viaje»).
- **text:** acción ligera, por ejemplo «Saltar» o «Editar».
- `size="sm"` para barras y hojas; `block` para ocupar todo el ancho.
- `loading` mantiene el verbo: «Generando viaje…».

## Accesibilidad
- Es un `<button type="button">`: Enter y Espacio funcionan de serie.
- Con `loading` queda `disabled` y `aria-busy`.
- Un botón solo con icono necesita `aria-label` (no se pone solo).
- Altura de 50 pt (md) y 44 pt (sm) como mínimo.
