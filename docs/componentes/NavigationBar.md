## Cuándo usarlo
- Arriba de cada pantalla. Con `large`, en las pantallas raíz (título grande debajo de la barra).

## Cuándo no usarlo
- No pongas más de una o dos acciones en `trailing`.
- No uses `large` en pantallas de detalle.

## Cómo elegir
- `back` muestra el botón de volver; pásale un texto para que tenga nombre visible.

## Accesibilidad
- Es un `<header>`; con `large` el título es un `<h1>`.
- Con `back={true}` el botón se llama «Volver» (cámbialo con `backLabel`); con texto, el nombre es ese texto.
