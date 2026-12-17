import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useSidebar } from '@/components/ui/sidebar';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import {
  TTheme,
  applyTheme,
  getStoredTheme,
  isBuiltinTheme,
  setStoredTheme,
  useThemeList,
} from '@/settings/theme';
import { PaletteIcon } from 'lucide-react';
import { memo, useEffect, useState } from 'react';
import { BsLayoutSidebarInset } from 'react-icons/bs';
import { Link } from 'react-router-dom';

// 色票：在元素上套 data-theme，就會讀到該主題自己的變數
const Swatch = ({ name }: { name: string }) => (
  <span
    data-theme={name}
    className='bg-background flex shrink-0 items-center gap-0.5 rounded-sm border p-1'
  >
    <span className='bg-primary size-2 rounded-full' />
    <span className='bg-secondary size-2 rounded-full' />
    <span className='bg-foreground size-2 rounded-full' />
  </span>
);

const ThemeItems = ({ themes }: { themes: TTheme[] }) =>
  themes.map(({ name }) => (
    <DropdownMenuRadioItem key={name} value={name}>
      <Swatch name={name} />
      {name}
    </DropdownMenuRadioItem>
  ));

const SHADCN_NAMES = ['shadcn', 'shadcn-dark'];

const NavBar = memo(() => {
  const [theme, setTheme] = useState(() => getStoredTheme());
  const themes = useThemeList();
  const custom = themes.filter((t) => !isBuiltinTheme(t.name));
  const daisy = themes.filter((t) => isBuiltinTheme(t.name) && !SHADCN_NAMES.includes(t.name));

  useEffect(() => {
    applyTheme(theme);
  }, []);

  const onChange = (name: string) => {
    setTheme(name);
    setStoredTheme(name);
  };

  return (
    <div className='bg-sidebar-accent z-10 flex min-h-16 items-center gap-2 px-2 shadow-sm'>
      <div className='min-w-0 flex-1'>
        <Button asChild variant='ghost' className='h-auto px-3 py-2 text-xl'>
          <Link to='/'>{import.meta.env.VITE_TITLE}</Link>
        </Button>
      </div>
      <DropdownMenu>
        <Tooltip>
          <TooltipTrigger asChild>
            <DropdownMenuTrigger asChild>
              <Button variant='ghost' size='icon' aria-label='切換主題'>
                <PaletteIcon />
              </Button>
            </DropdownMenuTrigger>
          </TooltipTrigger>
          <TooltipContent>主題：{theme}</TooltipContent>
        </Tooltip>
        <DropdownMenuContent align='end' className='w-56'>
          <DropdownMenuRadioGroup value={theme} onValueChange={onChange}>
            <DropdownMenuLabel>shadcn</DropdownMenuLabel>
            <ThemeItems themes={themes.filter((t) => SHADCN_NAMES.includes(t.name))} />
            {custom.length > 0 && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>自訂</DropdownMenuLabel>
                <ThemeItems themes={custom} />
              </>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuLabel>daisyUI 淺色</DropdownMenuLabel>
            <ThemeItems themes={daisy.filter((t) => t.scheme === 'light')} />
            <DropdownMenuSeparator />
            <DropdownMenuLabel>daisyUI 深色</DropdownMenuLabel>
            <ThemeItems themes={daisy.filter((t) => t.scheme === 'dark')} />
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
});

export default NavBar;

export const NavBarMobile = memo(() => {
  const { toggleSidebar } = useSidebar();
  return (
    <div className='bg-muted flex min-h-16 items-center gap-2 px-2 shadow-sm'>
      <Button
        variant='ghost'
        size='icon-lg'
        className='text-xl'
        aria-label='開啟側邊欄'
        onClick={toggleSidebar}
      >
        <BsLayoutSidebarInset />
      </Button>
      {import.meta.env.VITE_TITLE}
    </div>
  );
});
