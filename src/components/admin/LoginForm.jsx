import { useState } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { Card, Button, PrimaryButton, Input } from '../ui/index.js';

export function LoginForm({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await onLogin({ username: username.trim(), password });
    } catch (err) {
      setError(err.message || 'Invalid credentials');
    }
  };

  return (
    <section className="min-h-[calc(100vh-280px)] bg-slate-50 px-4 py-16 sm:px-6 lg:px-8 flex items-center justify-center">
      <Card className="w-full max-w-md">
        <div className="grid size-12 place-items-center rounded-full bg-[#2a170f] text-white mx-auto mb-5">
          <Lock size={22} />
        </div>
        <h1 className="text-center text-2xl font-black text-[#2a170f]">Admin Control Center</h1>
        <p className="mt-2 text-center text-sm leading-6 text-slate-600">Sign in to manage inquiries, products, and Cloudinary media.</p>
        
        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <Input
            label="Username"
            value={username}
            onChange={setUsername}
            autoComplete="username"
            required
            placeholder="Enter username"
          />
          
          <label className="text-sm font-bold text-slate-700 relative">
            Password
            <div className="mt-2 relative">
              <input
                type={showPassword ? 'text' : 'password'}
                className="w-full rounded-none border border-[#ead2b5] px-4 py-3 text-sm outline-none focus:border-[#8b4f24] pr-12"
                value={password}
                onChange={setPassword}
                autoComplete="current-password"
                required
                placeholder="Enter password"
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </label>
          
          {error && <p className="rounded-none bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
          
          <PrimaryButton type="submit" className="w-full">
            Sign In
          </PrimaryButton>
        </form>
      </Card>
    </section>
  );
}