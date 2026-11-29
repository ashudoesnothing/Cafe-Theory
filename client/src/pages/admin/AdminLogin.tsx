import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { useAdminAuthStore } from '../../store/adminAuthStore';

export default function AdminLogin() {
  const navigate = useNavigate();
  const login = useAdminAuthStore((s) => s.login);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await login(email.trim(), password);
      toast.success('Signed in to Cup Theory Admin');
      navigate('/admin');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Admin sign in failed');
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemoAdmin = () => {
    setEmail('admin@cuptheory.com');
    setPassword('AdminTheory123!');
    setError('');
    toast.success('Demo admin credentials filled — click Sign In to continue');
  };

  return (
    <div className="min-h-screen bg-espresso-brown flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-4xl bg-white border-3 border-espresso-brown rounded-2xl shadow-[8px_8px_0px_#B9855B] overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Brand Panel */}
        <div className="bg-warm-cream p-8 sm:p-10 flex flex-col justify-between border-b-3 md:border-b-0 md:border-r-3 border-espresso-brown">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white border-2 border-espresso-brown shadow-admin-sm flex items-center justify-center">
              <img
                src="/logo/cup-theory-icon.svg"
                alt="Cup Theory"
                className="w-8 h-8"
              />
            </div>
            <div>
              <span className="font-display text-2xl font-black text-espresso-brown block leading-none">
                CUP THEORY
              </span>
              <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-admin-caramel">
                Admin Command Centre
              </span>
            </div>
          </div>

          <div className="my-8 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-espresso-brown text-warm-cream text-[11px] font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-admin-caramel" />
              Role-Protected BI
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-espresso-brown leading-tight">
              Café Analytics &amp; Operations.
            </h2>
            <p className="text-xs text-espresso-brown/75 leading-relaxed">
              Manage live orders, menu availability, ingredient stock, and
              profitability metrics backed by PostgreSQL.
            </p>
          </div>

          <div className="p-4 bg-white border-2 border-espresso-brown rounded-xl shadow-admin-sm space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-espresso-brown/70">
              Demo Admin Credentials
            </p>
            <p className="text-xs font-mono text-espresso-brown">
              admin@cuptheory.com / AdminTheory123!
            </p>
            <button
              type="button"
              onClick={fillDemoAdmin}
              className="text-xs font-extrabold text-admin-caramel hover:underline cursor-pointer"
            >
              Use demo admin credentials →
            </button>
          </div>
        </div>

        {/* Form Panel */}
        <div className="p-8 sm:p-10 flex flex-col justify-center">
          <div className="mb-6">
            <h1 className="font-display text-3xl font-bold text-espresso-brown">
              Admin Sign In
            </h1>
            <p className="text-sm text-espresso-brown/70 mt-1">
              Sign in with an administrator account to access the dashboard.
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border-2 border-red-600 text-xs font-semibold text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-espresso-brown">
                Admin Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@cuptheory.com"
                className="w-full px-4 py-3 bg-white border-2 border-espresso-brown rounded-lg text-sm text-espresso-brown focus:outline-none focus:ring-2 focus:ring-admin-caramel/40"
              />
            </div>

            <div className="space-y-1.5 relative">
              <label className="block text-sm font-bold text-espresso-brown">
                Password
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter admin password"
                className="w-full px-4 py-3 bg-white border-2 border-espresso-brown rounded-lg text-sm text-espresso-brown focus:outline-none focus:ring-2 focus:ring-admin-caramel/40"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-[38px] text-espresso-brown/60 hover:text-espresso-brown cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-espresso-brown text-warm-cream border-2 border-espresso-brown rounded-lg shadow-admin font-bold text-sm flex items-center justify-center gap-2 hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all cursor-pointer disabled:opacity-60"
            >
              {isLoading ? 'Signing in...' : 'Sign In to Admin'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-xs text-center text-espresso-brown/70 mt-6">
            Looking to order coffee?{' '}
            <Link to="/" className="font-bold text-espresso-brown underline">
              Go to Customer Portal
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
