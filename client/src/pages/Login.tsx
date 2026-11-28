import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { useAuthStore } from '../store/authStore';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';

const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email'),
  password: z.string().min(1, 'Password is required'),
});

export default function Login() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || 'Invalid credentials');
      return;
    }

    setIsLoading(true);
    try {
      await login(parsed.data.email, parsed.data.password);
      toast.success('Welcome back to Cup Theory!');
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemo = () => {
    setEmail('demo@cuptheory.com');
    setPassword('CupTheory123!');
    setError('');
    toast.success('Demo credentials filled — click Sign In to continue');
  };

  return (
    <div className="min-h-screen bg-deep-espresso flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-4xl card-brutal-hover bg-white overflow-hidden grid grid-cols-1 md:grid-cols-2 border-3 border-deep-espresso shadow-[8px_8px_0px_#C99561]">
        {/* Brand Panel */}
        <div className="bg-soft-lavender p-8 sm:p-10 flex flex-col justify-between border-b-3 md:border-b-0 md:border-r-3 border-deep-espresso">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-warm-ivory border-2 border-deep-espresso shadow-brutal-sm flex items-center justify-center">
              <img
                src="/logo/cup-theory-icon.svg"
                alt="Cup Theory"
                className="w-8 h-8"
              />
            </div>
            <div>
              <span className="font-display text-2xl font-black text-deep-espresso block leading-none">
                CUP THEORY
              </span>
              <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-rich-plum">
                Specialty Café
              </span>
            </div>
          </div>

          <div className="my-8 space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-deep-espresso leading-tight">
              Good Coffee.
              <span className="block text-rich-plum">Better Mood.</span>
            </h2>
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-muted-brown">
              SIP • RELAX • REPEAT
            </p>
          </div>

          <div className="p-4 bg-warm-ivory border-2 border-deep-espresso rounded-xl shadow-brutal-sm space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-brown">
              Demo Customer Account
            </p>
            <p className="text-xs font-mono text-deep-espresso">
              demo@cuptheory.com / CupTheory123!
            </p>
            <button
              type="button"
              onClick={fillDemo}
              className="text-xs font-bold text-rich-plum hover:underline cursor-pointer"
            >
              Use demo credentials →
            </button>
          </div>
        </div>

        {/* Form Panel */}
        <div className="p-8 sm:p-10 flex flex-col justify-center">
          <div className="mb-6">
            <h1 className="font-display text-3xl font-bold text-deep-espresso">
              Welcome Back
            </h1>
            <p className="text-sm text-muted-brown mt-1">
              Sign in to order your favourite brews.
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border-2 border-red-600 text-xs font-semibold text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-[38px] text-muted-brown hover:text-deep-espresso cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isLoading}
              className="w-full mt-2"
            >
              Sign In
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <p className="text-sm text-center text-muted-brown mt-6">
            New to Cup Theory?{' '}
            <Link
              to="/register"
              className="font-bold text-rich-plum hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
