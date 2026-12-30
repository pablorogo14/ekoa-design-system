// Textos de uso de cada componente: viven en docs/componentes/<Nombre>.md.
const files = import.meta.glob('../../docs/componentes/*.md', { query: '?raw', import: 'default', eager: true });
export const uso = (name) => files[`../../docs/componentes/${name}.md`];
