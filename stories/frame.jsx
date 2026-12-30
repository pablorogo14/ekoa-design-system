import React from 'react';

/** Columna de 358 pt: ancho de un iPhone de 390 pt con márgenes de 16 pt. */
export const Column = (Story) => (
  <div style={{ width: 358 }}>
    <Story />
  </div>
);

/** Contenedor de pantalla (390 pt) para barras y hojas, que necesitan un padre posicionado. */
export const Screen = ({ height = 300, children }) => (
  <div style={{ position: 'relative', width: 390, height, overflow: 'hidden', background: 'var(--color-surface-base)', boxShadow: 'inset 0 0 0 1px var(--color-border-hairline, rgba(128,128,128,.3))', borderRadius: 12 }}>
    {children}
  </div>
);
