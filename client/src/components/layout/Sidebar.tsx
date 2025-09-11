import {
  Home,
  Users,
  Package,
  Settings,
  BarChart3,
  Building2,
  LogOut,
  CircleDollarSign
} from 'lucide-react';
import { Button } from '../ui/button';
import { useNavigate } from 'react-router-dom';

import { logout } from '../../services/auth';
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
  
  const {user,setUser} = useAuth();
  const navigate = useNavigate();

  const handleLogOut = async() =>{
    try{
        await logout();

    }finally{
        setUser(null);
        navigate("/");
    }
  }

  return (
    <aside className='hidden w-64 items-center border-r flex-col bg-background sm:flex'>
      <div className='flex h-16 items-center border-b px-6'>
        <Building2 className='h-6 w-6' />
        <span className='ml-2 font-semibold'>Admin Panel</span>
      </div>

      <nav className='flex-1 space-y-2 p-4'>
        <Button variant='secondary' className='w-full justify-start ' onClick={() => navigate("/dashboard")}>
          <Home className='mr-2 h-4 w-4'  />
          Dashboard
        </Button>
        <Button variant='ghost' className='w-full justify-start' onClick={() => navigate("/credit") } >
          <CircleDollarSign className='mr-2 h-4 w-4' />
          Credit Top Up
        </Button>
        <Button variant="ghost" className="w-full justify-start" onClick={() => navigate("/users")}>
            <Users className="mr-2 h-4 w-4" />
            Users
        </Button>
               <Button variant='ghost' className='w-full justify-start' onClick={()=> navigate("/profile/edit")}>
          <Settings className='mr-2 h-4 w-4' />
          Profile Edit
        </Button>
        <Button variant="destructive" className="w-full justify-start" onClick={handleLogOut}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
        </Button>
      </nav>
    </aside>
  );
};

export default Sidebar;
