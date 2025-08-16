import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';

const Dashboard = () => {
  const { user, loading, setLoading } = useAuth();
  const navigate = useNavigate();
 
  useEffect(() => {
    if (!user) navigate('/');

  }, [user, navigate]);

  return (
    <div className='p-6'>
      <div className='flex justify-between'>
        <h2 className='text-2xl font-bold mb-4'>📊Dasboard</h2>

      </div>

      <p>Hello {user?.name} 👋 welcome to Backoffice pages.</p>
    </div>
  );
};

export default Dashboard;
