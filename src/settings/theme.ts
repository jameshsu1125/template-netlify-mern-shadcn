import Storage from 'lesca-local-storage';
import DaisyThemes from './themes.json';

// 主題 = <html data-theme="名稱">；深色主題另外加 class="dark"（讓 dark: 變體、prose-invert 生效）
// 顏色變數：shadcn 預設在 tailwind.config.css，daisyUI 35 套在 themes.css（由 daisyUI 轉換產生）
// 偏好存在 lesca-local-storage 的 `theme` 鍵：{ name: '主題名稱' }

export type TThemeScheme = 'light' | 'dark';
export type TTheme = { name: string; scheme: TThemeScheme };

export const DEFAULT_THEMES: TTheme[] = [
  { name: 'shadcn', scheme: 'light' },
  { name: 'shadcn-dark', scheme: 'dark' },
];

export const DAISY_THEMES = DaisyThemes as TTheme[];

export const THEMES: TTheme[] = [...DEFAULT_THEMES, ...DAISY_THEMES];

const THEME_KEY = 'theme';
const findTheme = (name: string) => THEMES.find((theme) => theme.name === name);

// 預設主題 = VITE_DEFAULT_THEME（與前台 index.html 相同）；沒設或拼錯時用 shadcn-dark
const FALLBACK_THEME = findTheme(import.meta.env.VITE_DEFAULT_THEME ?? '')
  ? import.meta.env.VITE_DEFAULT_THEME
  : 'shadcn-dark';

// 使用者在導覽列選過的主題優先，否則用 VITE_DEFAULT_THEME
// 舊版格式 { checked: boolean } 不再採用，視同沒選過
export const getStoredTheme = (fallback = FALLBACK_THEME): string => {
  const stored = Storage.get(THEME_KEY) as { data?: { name?: string } } | undefined;
  const name = stored?.data?.name;
  if (name && findTheme(name)) return name;
  return fallback;
};

export const applyTheme = (name: string) => {
  const theme = findTheme(name) ?? findTheme(FALLBACK_THEME)!;
  const root = document.documentElement;
  root.dataset.theme = theme.name;
  root.classList.toggle('dark', theme.scheme === 'dark');
  root.classList.toggle('light', theme.scheme === 'light');
};

export const setStoredTheme = (name: string) => {
  Storage.set(THEME_KEY, { name });
  applyTheme(name);
};
