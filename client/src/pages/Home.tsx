import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useAuth } from '../context/AuthContext';
import { useEffect, useState } from 'react';
import { Label } from '../components/ui/label';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
  CardHeader,
} from '../components/ui/card';

import { login, logout } from '../services/auth';

const Home = () => {
  const { user, setUser, loading, setLoading } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = async () => {
    if (isLoggingIn) return;

    setIsLoggingIn(true);

    try {
      const res = await login(username, password);
      // console.log("Login Success : " ,res.data);
      setUser(res.data.user);
      navigate("/dashboard");
    } catch (err) {
      console.log('Login failed', err);
      
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      setUser(null);

      window.location.href = '/';
    }
  };



  return (
    <div className='relatvie flex flex-col lg:flex-row items-center justify-center min-h-screen bg-background text-foreground'>
      

      {/* <div className='absolute top-0 left-0 -translate-x-1/4 -translate-y-1/4 w-[150vw] h-[150vh] bg-gradient-to-br from-primary/5 via-background to-background -z-10' />
      <div className='absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[100vw] h-[100vh] bg-radial-gradient from-primary/5 to-transparent -z-10' /> */}

      {/** Left side */}
      <div className='w-full lg:w-1/2 p-8 lg:p-16 flex flex-col justify-center items-center lg:items-start text-center lg:text-left'>
        <div className="space-y-4 max-w-lg">
          <h1 className="text-4xl md:text-6xl  font-extrabold tracking-tight bg-gradient-to-r from-primay via-primary/80  to-foreground bg-clip-text ">Kitsada's Portfolio Website</h1>
          <p className="text-lg md:text-xl text-muted-foreground">
            Welcome to my project! This example demonstrates my skills in modern
            web application development.
          </p>
          <div className="flex items-center justify-center lg:justify-start space-x-4 pt-4"> 
            <span className="text-sm font-mono text-muted-foreground">React | Node.js | Express | Tailwind CSS</span>
          </div>
        </div>
      </div>

      {/** Right side */}
      <div className='w-full lg:w-1/2 p-8 flex items-center justify-center'>
        <Card className="w-full max-w-sm shadow-2xl shadow-primary/10">
          <CardHeader>
            <CardTitle className="text-2xl">Sign in</CardTitle>
            <CardDescription>
              Please enter your information to access the back-office management
              page.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="username">Username</Label>
              <Input type="text" onChange={(e) => setUsername(e.target.value.trim())} placeholder="ex. house" name="username" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input type="password" onChange={(e) => setPassword(e.target.value.trim())} placeholder="ex. 1234" name="pasword" />
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleLogin}  disabled={isLoggingIn} >{ isLoggingIn ? "Logging in..." : "Login"}</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default Home;
