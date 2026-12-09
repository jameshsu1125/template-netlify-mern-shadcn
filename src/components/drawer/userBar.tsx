import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Context } from '@/settings/constant';
import { UserType } from '@/settings/type';
import { useAuth0 } from '@auth0/auth0-react';
import { memo, useContext } from 'react';
import { FaPowerOff } from 'react-icons/fa';

const UserTypeName = {
  [UserType.Admin]: '管理員',
  [UserType.InHouse]: '內部人員',
  [UserType.User]: '使用者',
  [UserType.Guest]: '訪客',
};

const UserBar = memo(() => {
  const [context] = useContext(Context);
  const { user } = context;
  const { logout } = useAuth0();

  return (
    <div className='flex w-full items-center gap-3 border-t p-3 select-none'>
      <Avatar className='ring-primary ring-offset-sidebar size-10 ring-2 ring-offset-2'>
        <AvatarImage src={user.picture} alt={user.name} />
        <AvatarFallback>{user.name?.slice(0, 1)}</AvatarFallback>
      </Avatar>
      <div className='flex min-w-0 flex-1 flex-col items-start gap-1'>
        <div className='w-full truncate text-sm font-bold'>{user.name}</div>
        <Badge variant={user.type === UserType.Admin ? 'default' : 'secondary'}>
          {UserTypeName[user.type]}
        </Badge>
      </div>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant='ghost' size='icon-sm' aria-label='登出' onClick={() => logout()}>
            <FaPowerOff />
          </Button>
        </TooltipTrigger>
        <TooltipContent side='left'>登出</TooltipContent>
      </Tooltip>
    </div>
  );
});
export default UserBar;
