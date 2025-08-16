import { Search } from 'lucide-react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '../ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Button } from '../ui/button';

import { useAuth } from '../../context/AuthContext';

const Header = () => {

  const {user} = useAuth();
  const navigate = useNavigate();

  useEffect(()=>{

    if(!user) navigate("/");

  }, [user]);

  return (
    <header className="flex justify-between h-16 items-center border-b bg-background px-6">
      <div className="relative flex-1 md:grow-0">
        <Search className="absolute h-4 w-4 text-muted-foreground left-2.5 top-2.5" />
        <Input type="search" className="w-full  rounded-lg bg-muted pl-8  md:w-[200px] lg:w-[320px]" />
      </div>
      {/** User Menu  */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant='ghost' className="relative h-8 w-8 rounded-full">
            <Avatar className="h-9 w-9">
              <AvatarImage src="/images/avatars/house.png" alt="@admin" />
              <AvatarFallback>GH</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56 " align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">{user?.role}</p>
              <p className="text-xs leading-none text-muted-foreground">{user?.email}</p>

            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator/>
           <DropdownMenuItem>Profile</DropdownMenuItem>
           <DropdownMenuItem>Settings</DropdownMenuItem>
           <DropdownMenuSeparator />
           <DropdownMenuItem>Sign out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
};

export default Header;
