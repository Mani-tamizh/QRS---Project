import React,{useState} from 'react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '@radix-ui/react-label';
import { Card, CardContent,CardDescription,CardFooter,CardHeader,CardTitle } from '../../components/ui/card';
import { registerApi } from '../../lib/auth/auth.api';
import { useNavigate } from '@tanstack/react-router';
import { useAuthStore } from '../../store/auth.store';
const RegisterForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const login = useAuthStore((s)=> s.login)
  const register = async()=>{
    try {
      const res = await registerApi(name, email, password);
      login(res.token, res.user);
      navigate({to:"/"})
    } catch (error:any) {
      alert(error.response?.data?.message || 'Login failed');
    }
  }
  return (
    <Card className='w-full max-w-sm'>
        <CardHeader>
            <CardTitle>Create account</CardTitle>
            <CardDescription>Enter your details to create a new account</CardDescription>
        </CardHeader>
        <CardContent className='space-y-4'>
            <div className='space-y-2'>
                <Label htmlFor='name'>Name</Label>
                <Input id='name' placeholder='Mani L' value={name} onChange={(e)=> setName(e.target.value)}/>
            </div><div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e)=> setEmail(e.target.value)}/>
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" value={password} onChange={(e)=> setPassword(e.target.value)}/>
        </div>
      </CardContent>

      <CardFooter>
        <Button className="w-full" onClick={register}>Create account</Button>
      </CardFooter>
    </Card>
  );
};

export default RegisterForm;