## Cuándo usarlo
- Para cambiar entre 2 a 4 vistas del mismo contenido («Mapa» / «Lista»).

## Cuándo no usarlo
- No lo uses con más de 4 opciones ni con etiquetas largas.
- No lo uses para navegar entre secciones de la app: eso es la `TabBar`.

## Cómo elegir
- Controlado con `value` + `onChange`, o libre con `defaultValue`.

## Accesibilidad
- Grupo de botones con `aria-pressed`. Pasa un `aria-label` al grupo que diga qué se está eligiendo.
- Alto de 32 pt con el área pulsable ampliada hasta 44 pt.
