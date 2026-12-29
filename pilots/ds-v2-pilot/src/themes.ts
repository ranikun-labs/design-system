export type ThemeOption = {
  id: string;
  label: string;
  product: 'finance' | 'carelog' | 'devai';
  mode: 'light' | 'dark';
  candidate?: boolean;
};

export const THEMES: readonly ThemeOption[] = [
  { id: 'finance-light', label: 'Finance Light', product: 'finance', mode: 'light' },
  { id: 'finance-dark', label: 'Finance Dark', product: 'finance', mode: 'dark' },
  { id: 'carelog-light', label: 'Carelog Light', product: 'carelog', mode: 'light' },
  { id: 'carelog-dark', label: 'Carelog Dark', product: 'carelog', mode: 'dark' },
  { id: 'devai-light', label: 'Dev AI Light (미출시 예시)', product: 'devai', mode: 'light', candidate: true },
];

export function findTheme(id: string | null): ThemeOption {
  return THEMES.find((t) => t.id === id) ?? THEMES[0]!;
}

export function applyTheme(theme: ThemeOption) {
  document.documentElement.dataset.product = theme.product;
  document.documentElement.dataset.mode = theme.mode;
}
