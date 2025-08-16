import { Outlet, useNavigate } from 'react-router-dom';
import { Button } from './ui/button';

import Header from './layout/Header';
import Sidebar from './layout/Sidebar';
import Footer from './layout/Footer';

const Layout = () => {
  const navigate = useNavigate();

  return (
    <div className='flex h-screen bg-muted/40'>
      <Sidebar />
      <div className='flex flex-col flex-1'>
        <Header />
        <main className='flex-1 p-6 overflow-y-auto'>{<Outlet />}</main>
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
