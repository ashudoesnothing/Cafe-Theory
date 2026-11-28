import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { useAuthStore } from '../store/authStore';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';

const registerSchema = z
  .object({
    name: z.string().trim().min(2, 'Name must be at least 2 characters'),
    email: z.string().trim().email('Please enter a valid email'),
    phone: z.string().trim().max(20).optional(),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export default function Register() {
  const navigate = useNavigate();
  const register = useAuthStore((s) => s.register);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setGeneralError('');

    const parsed = registerSchema.safeParse({
      name,
      email,
      phone,
      password,
      confirmPassword,
    });

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setIsLoading(true);
    try {
      await register({
        name: parsed.data.name,
        email: parsed.data.email,
        password: parsed.data.password,
        phone: parsed.data.phone || undefined,
      });
      toast.success('Welcome to Cup Theory!');
      navigate('/');
    } catch (err) {
      setGeneralError(
        err instanceof Error ? err.message : 'Registration failed'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-deep-espresso flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-4xl card-brutal bg-white overflow-hidden grid grid-cols-1 md:grid-cols-2 border-3 border-deep-espresso shadow-[8px_8px_0px_#C99561]">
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
              Join the
              <span className="block text-rich-plum">Coffee Club.</span>
            </h2>
            <p className="text-sm text-deep-espresso/80 leading-relaxed">
              Create your account to save your cart, track live orders, and
              reorder your go-to brews in one tap.
            </p>
          </div>

          <p className="text-xs font-bold tracking-[0.25em] uppercase text-muted-brown">
            SIP • RELAX • REPEAT
          </p>
        </div>

        {/* Form Panel */}
        <div className="p-8 sm:p-10">
          <div className="mb-5">
            <h1 className="font-display text-3xl font-bold text-deep-espresso">
              Create Account
            </h1>
            <p className="text-sm text-muted-brown mt-1">
              It takes less than a minute.
            </p>
          </div>

          {generalError && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border-2 border-red-600 text-xs font-semibold text-red-700">
              {generalError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <Input
              label="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={errors.name}
              placeholder="Aarav Sharma"
              required
            />
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              placeholder="you@example.com"
              required
            />
            <Input
              label="Phone Number (Optional)"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              error={errors.phone}
              placeholder="+91 98765 43210"
            />
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              placeholder="At least 6 characters"
              required
            />
            <Input
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              error={errors.confirmPassword}
              placeholder="Re-enter password"
              required
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isLoading}
              className="w-full mt-2"
            >
              Create Account
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <p className="text-sm text-center text-muted-brown mt-5">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-bold text-rich-plum hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
