import React,{useState} from 'react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '@radix-ui/react-label';
import { Card, CardContent,CardDescription,CardFooter,CardHeader,CardTitle } from '../../components/ui/card';
import { useAuthStore } from '../../store/auth.store';
import { loginApi } from '../../lib/auth/auth.api';
import { useNavigate } from '@tanstack/react-router';
const LoginForm: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const login = useAuthStore((state)=>state.login)
    const setToken = useAuthStore((state)=>state.setToken)
    const handleLogin = async()=>{

        try {
            setLoading(true);

            const data = await loginApi(email, password)
            login(data.token, data.user)
            setToken(data.token)
            navigate({to:"/"})
        } catch (error:any) {
            alert(error.response?.data?.message || 'Login failed');
        }finally{
            setLoading(false)
        }
    }
  return (
    <Card className='w-full max-w-sm'>
        <CardHeader>
            <CardTitle>Login</CardTitle>
            <CardDescription>
                Enter your email and password to continue
            </CardDescription>
        </CardHeader>

        <CardContent className='space-y-4'>
            <div className='space-y-2'>
                <Label htmlFor='email'>Email</Label>
                <Input id='email' type='email' placeholder='you@example.com' value={email} onChange={(e)=> setEmail(e.target.value)}/>
            </div>
            <div className='space-y-2'>
                <Label htmlFor='password'>Password</Label>
                <Input id='password' type='password' value={password} onChange={(e)=>setPassword(e.target.value)}/>
            </div>
        </CardContent>

        <CardFooter>
            <Button className='w-full' onClick={handleLogin}>{loading ? "Logging in": "Login"}</Button>
        </CardFooter>
    </Card>
  );
};

export default LoginForm;