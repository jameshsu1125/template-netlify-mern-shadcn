import Storage from 'lesca-local-storage';

// 只有淺色 / 深色兩種主題：深色 = <html class="dark">
// 偏好存在 lesca-local-storage 的 `theme` 鍵（{ checked: true } 代表深色），沿用舊版 navBar 的格式
const THEME_KEY = 'theme';

export const getStoredDark = (fallback = true): boolean => {
  const stored = Storage.get(THEME_KEY) as { data?: { checked?: boolean } } | undefined;
  return stored?.data?.checked ?? fallback;
};

export const applyTheme = (dark: boolean) => {
  const root = document.documentElement;
  root.classList.toggle('dark', dark);
  root.classList.toggle('light', !dark);
};

export const setStoredDark = (dark: boolean) => {
  Storage.set(THEME_KEY, { checked: dark });
  applyTheme(dark);
};
