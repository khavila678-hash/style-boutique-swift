import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole } from '@/types';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('user');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(email, password, role);
    if (success) {
      navigate(role === 'owner' ? '/owner' : '/');
    }
  };

  return (
    <div className="container-page flex items-center justify-center py-20">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-display font-light">Sign In</h1>
          <p className="mt-2 text-sm text-muted-foreground">Welcome back to MAISON</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="your@email.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••" />
          </div>
          <div className="space-y-2">
            <Label>Role</Label>
            <div className="flex gap-2">
              {(['user', 'owner'] as UserRole[]).map(r => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`flex-1 rounded border px-4 py-2 text-sm font-medium capitalize transition-colors ${
                    role === r ? 'border-foreground bg-foreground text-background' : 'border-border hover:border-foreground'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
          <Button type="submit" className="w-full" size="lg">Sign In</Button>
        </form>

        <div className="rounded-lg bg-secondary p-4 text-xs text-muted-foreground space-y-1">
          <p className="font-medium text-foreground">Demo Credentials</p>
          <p>Owner: owner@store.com / owner123</p>
          <p>User: user@store.com / user123</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
