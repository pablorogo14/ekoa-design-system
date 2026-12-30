// Carga el bundle del sistema (define window.EKOA) y reexporta los 12 componentes.
import './react-global.js';
import '../components/bundle.js';

export const {
  Icon, Button, Chip, Badge, SegmentedControl, Switch, TextField,
  GroupedList, ListRow, NavigationBar, TabBar, Sheet,
} = window.EKOA;
