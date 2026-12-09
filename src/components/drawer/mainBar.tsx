import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { Context } from '@/settings/constant';
import { UserType } from '@/settings/type';
import { memo, useContext } from 'react';
import { BiSolidPhotoAlbum } from 'react-icons/bi';
import { IoDocumentTextSharp } from 'react-icons/io5';
import { PiUserListFill } from 'react-icons/pi';
import { RiDatabaseLine } from 'react-icons/ri';
import { Link, useLocation } from 'react-router-dom';
import { SETTING } from '../../../setting';

type TItem = { to: string; label: string; icon: React.ReactNode };

const TOOLS: TItem[] = [
  { to: '/album', label: 'Album', icon: <BiSolidPhotoAlbum /> },
  { to: '/editor', label: 'Editor', icon: <IoDocumentTextSharp /> },
];

// index 0 是使用者資料表，改由「管理」區塊顯示（僅 admin）
const COLLECTIONS: TItem[] = SETTING.mongodb
  .filter((_, index) => index !== 0)
  .map(({ collection }) => ({ to: `/${collection}`, label: collection, icon: <RiDatabaseLine /> }));

const MainBar = memo(() => {
  const [context] = useContext(Context);
  const { pathname } = useLocation();
  const isAdmin = context.user.type === UserType.Admin;

  const renderGroup = (title: string, items: TItem[]) => (
    <SidebarGroup>
      <SidebarGroupLabel>{title}</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu className='gap-0.5'>
          {items.map(({ to, label, icon }) => (
            <SidebarMenuItem key={to}>
              <SidebarMenuButton asChild isActive={pathname === to}>
                <Link to={to}>
                  {icon}
                  <span>{label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );

  return (
    <div className='flex flex-1 flex-col overflow-y-auto select-none'>
      {renderGroup('工具', TOOLS)}
      {COLLECTIONS.length > 0 && renderGroup('資料', COLLECTIONS)}
      {isAdmin &&
        renderGroup('管理', [
          {
            to: `/${SETTING.mongodb[0].collection}`,
            label: '使用者列表',
            icon: <PiUserListFill />,
          },
        ])}
    </div>
  );
});
export default MainBar;
