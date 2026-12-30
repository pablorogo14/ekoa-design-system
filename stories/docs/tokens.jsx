import React from 'react';
import css from '../../dist/tokens.css?raw';

/* Lee dist/tokens.css (generado desde tokens/*.tokens.json): una sola fuente para Storybook y para el código. */
const DECL = /^\s*(--[\w-]+):\s*(.+?);\s*(?:\/\*\s*(.*?)\s*\*\/)?\s*$/;
const all = [];
const seen = new Set();
css.split('\n').forEach((line) => {
  const m = line.match(DECL);
  if (m && !seen.has(m[1])) {
    seen.add(m[1]);
    all.push({ name: m[1], value: m[2], desc: m[3] || '' });
  }
});
const by = (re) => all.filter((t) => re.test(t.name));

const th = { textAlign: 'left', padding: '8px 12px', font: 'var(--text-footnote-strong)', color: 'var(--color-text-secondary, #666)', borderBottom: '1px solid var(--color-border-default, #ddd)' };
const td = { padding: '10px 12px', verticalAlign: 'top', borderBottom: '1px solid var(--color-border-default, #eee)' };
const mono = { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 12 };

const Table = ({ head, children }) => (
  <table style={{ width: '100%', borderCollapse: 'collapse', margin: '16px 0 32px', font: '14px/20px var(--font-sans)' }}>
    <thead><tr>{head.map((h) => <th key={h} style={th}>{h}</th>)}</tr></thead>
    <tbody>{children}</tbody>
  </table>
);

const Scope = ({ theme, children }) => (
  <div data-theme={theme} style={{ background: 'var(--color-surface-base)', color: 'var(--color-text-primary)', padding: 16, borderRadius: 12, flex: 1, minWidth: 260 }}>
    <div style={{ font: 'var(--text-eyebrow)', textTransform: 'uppercase', marginBottom: 8, opacity: 0.7 }}>{theme === 'dark' ? 'Oscuro' : 'Claro'}</div>
    {children}
  </div>
);

const Swatch = ({ name }) => (
  <span style={{ display: 'inline-block', width: 28, height: 28, borderRadius: 8, background: `var(${name})`, boxShadow: 'inset 0 0 0 1px rgba(128,128,128,.35)', verticalAlign: 'middle' }} />
);

const GROUPS = [
  ['surface', 'Superficies'], ['text', 'Texto'], ['border', 'Líneas'], ['action', 'Acción principal'],
  ['control', 'Controles'], ['status', 'Estado'], ['category', 'Categorías'], ['map', 'Mapas'],
];

export const ColorTokens = () => {
  const colors = by(/^--color-/);
  return (
    <div>
      {GROUPS.map(([key, label]) => {
        const rows = colors.filter((t) => t.name.startsWith(`--color-${key}-`));
        if (!rows.length) return null;
        return (
          <section key={key}>
            <h3>{label}</h3>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              {['light', 'dark'].map((theme) => (
                <Scope key={theme} theme={theme}>
                  {rows.map((t) => (
                    <div key={t.name} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '4px 0' }}>
                      <Swatch name={t.name} />
                      <code style={mono}>{t.name}</code>
                    </div>
                  ))}
                </Scope>
              ))}
            </div>
            <Table head={['Token', 'Uso']}>
              {rows.map((t) => (
                <tr key={t.name}><td style={{ ...td, whiteSpace: 'nowrap' }}><code style={mono}>{t.name}</code></td><td style={td}>{t.desc}</td></tr>
              ))}
            </Table>
          </section>
        );
      })}
    </div>
  );
};

export const PaletteTokens = () => {
  const fams = {};
  by(/^--palette-/).forEach((t) => {
    const fam = t.name.replace('--palette-', '').split('-')[0];
    (fams[fam] = fams[fam] || []).push(t);
  });
  return (
    <div>
      {Object.entries(fams).map(([fam, items]) => (
        <section key={fam}>
          <h4 style={{ textTransform: 'capitalize' }}>{fam}</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {items.map((t) => (
              <div key={t.name} style={{ width: 84, font: '12px/16px var(--font-sans)' }}>
                <div style={{ height: 40, borderRadius: 8, background: t.value, boxShadow: 'inset 0 0 0 1px rgba(128,128,128,.35)' }} />
                <div style={{ marginTop: 4, ...mono, fontSize: 11 }}>{t.name.replace(`--palette-${fam}-`, '') || fam}</div>
                <div style={{ opacity: 0.65 }}>{t.value}</div>
                <div style={{ opacity: 0.65 }}>{/sin uso/.test(t.desc) ? 'sin uso' : 'en uso'}</div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export const TypeTokens = () => (
  <Table head={['Token', 'Vista previa', 'Uso']}>
    {by(/^--text-/).map((t) => (
      <tr key={t.name}>
        <td style={td}><code style={mono}>{t.name}</code><div style={{ ...mono, opacity: 0.6, marginTop: 4 }}>{t.value.replace(/var\(--font-(\w+)\)/, (m, f) => (f === 'display' ? 'Archivo' : 'SF Pro'))}</div></td>
        <td style={{ ...td, font: `var(${t.name})`, textTransform: t.name === '--text-eyebrow' ? 'uppercase' : undefined }}>Viaja con calma</td>
        <td style={td}>{t.desc}</td>
      </tr>
    ))}
  </Table>
);

export const SpaceTokens = () => (
  <Table head={['Token', 'Valor', 'Muestra', 'Uso']}>
    {by(/^--space-/).map((t) => (
      <tr key={t.name}>
        <td style={{ ...td, whiteSpace: 'nowrap' }}><code style={mono}>{t.name}</code></td>
        <td style={{ ...td, ...mono }}>{t.value}</td>
        <td style={td}><span style={{ display: 'inline-block', height: 12, width: t.value, background: 'var(--color-action-primary-bg, currentColor)', borderRadius: 2 }} /></td>
        <td style={td}>{t.desc}</td>
      </tr>
    ))}
  </Table>
);

export const RadiusTokens = () => (
  <Table head={['Token', 'Valor', 'Muestra', 'Uso']}>
    {by(/^--radius-/).map((t) => (
      <tr key={t.name}>
        <td style={{ ...td, whiteSpace: 'nowrap' }}><code style={mono}>{t.name}</code></td>
        <td style={{ ...td, ...mono }}>{t.value}</td>
        <td style={td}><span style={{ display: 'inline-block', width: 56, height: 40, border: '2px solid currentColor', borderRadius: `var(${t.name})` }} /></td>
        <td style={td}>{t.desc}</td>
      </tr>
    ))}
  </Table>
);

export const ShadowTokens = () => (
  <Table head={['Token', 'Valor', 'Muestra', 'Uso']}>
    {by(/^--shadow-/).map((t) => (
      <tr key={t.name}>
        <td style={{ ...td, whiteSpace: 'nowrap' }}><code style={mono}>{t.name}</code></td>
        <td style={{ ...td, ...mono }}>{t.value}</td>
        <td style={{ ...td, padding: 20 }}><span style={{ display: 'block', width: 64, height: 40, borderRadius: 10, background: 'var(--color-surface-raised, #fff)', boxShadow: `var(${t.name})` }} /></td>
        <td style={td}>{t.desc}</td>
      </tr>
    ))}
  </Table>
);

export const LayoutTokens = () => (
  <Table head={['Token', 'Valor', 'Uso']}>
    {all.filter((t) => /^--(screen-|safe-|nav-bar|tab-bar|tap-min|row-min|button-h|layout-)/.test(t.name)).map((t) => (
      <tr key={t.name}>
        <td style={{ ...td, whiteSpace: 'nowrap' }}><code style={mono}>{t.name}</code></td>
        <td style={{ ...td, ...mono }}>{t.value}</td>
        <td style={td}>{t.desc}</td>
      </tr>
    ))}
  </Table>
);
