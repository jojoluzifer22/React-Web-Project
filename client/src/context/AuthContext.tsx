import { createContext, useContext, useEffect, useState } from 'react';
import api from '../lib/api';
import type { User, AuthContextType } from '../types/auth';

const AuthContext = createContext<AuthContextType>({
  user: null,
  setUser: () => {},
  loading: true,
  setLoading: () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMe = async () => {
      // test loader
      setLoading(true);

      // await new Promise(resolve => setTimeout(resolve,3000));

      try {
        const res = await api.get('/profile/me', { withCredentials: true });
        console.log('✅ Auth check successful:', res.data);
        if (res.data && res.data.user) {
          console.log('✅ Auth check successful, user found:', res.data.user);
          setUser(res.data.user);
        } else {

          console.warn(
            '⚠️ Auth check returned OK, but no user data or an invalid token message detected.'
          );
          console.log('Response data:', res.data); 
          setUser(null);
        }
      } catch (err: any) {
        console.group('❌ Auth Check Failed');
        console.error('Error object:', err);

        if (err.response) {
          console.error('📡 Response status:', err.response.status);
          console.error('📡 Response data:', err.response.data);
          console.error('📡 Response headers:', err.response.headers);
        }

        if (err.request) {
          console.error('📡 No response received:', err.request);
        }

        console.error('📋 Error message:', err.message);
        console.groupEnd();

        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchMe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, loading, setLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
