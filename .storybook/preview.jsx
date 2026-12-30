import React from 'react';
// El orden importa: los componentes necesitan window.React antes de cargarse.
import '../stories/ekoa.js';
import '../dist/tokens.css';
import '../components/bundle.css';

export const globalTypes = {
  theme: {
    description: 'Tema',
    toolbar: {
      title: 'Tema',
      icon: 'circlehollow',
      items: [
        { value: 'light', title: 'Claro' },
        { value: 'dark', title: 'Oscuro' },
      ],
      dynamicTitle: true,
    },
  },
};

export const initialGlobals = { theme: 'light' };

export const decorators = [
  (Story, context) => {
    const theme = context.globals.theme || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    return (
      <div
        data-theme={theme}
        style={{
          background: 'var(--color-surface-base)',
          color: 'var(--color-text-primary)',
          font: 'var(--text-body)',
          padding: 24,
          borderRadius: 12,
        }}
      >
        <Story />
      </div>
    );
  },
];

export const parameters = {
  layout: 'centered',
  backgrounds: { disabled: true },
  controls: { expanded: true },
  options: {
    storySort: {
      order: ['Introducción', ['Resumen', 'Guía de uso', 'Accesibilidad'], 'Fundamentos', ['Color', 'Tipografía', 'Espaciado', 'Radios', 'Sombras', 'Layout'], 'Componentes', 'Patrones'],
    },
  },
  a11y: { test: 'todo' },
};

export const tags = ['autodocs'];
