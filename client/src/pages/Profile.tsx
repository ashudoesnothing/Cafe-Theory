import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { User, Lock, LogOut, Pencil, Check, X } from 'lucide-react';
import { toast } from 'sonner';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import { profileApi } from '../services/api';
import { formatDateTime, getInitials } from '../utils/format';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';

const profileSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  phone: z.string().trim().max(20).optional(),
});

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z.string().min(6, 'New password must be at least 6 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your new password'),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: 'New passwords do not match',
    path: ['confirmPassword'],
  });

export default function Profile() {
  const navigate = useNavigate();
  const { customer, setCustomer, logout } = useAuthStore();
  const resetLocalCart = useCartStore((s) => s.resetLocalCart);

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(customer?.name || '');
  const [phone, setPhone] = useState(customer?.phone || '');
  const [profileErrors, setProfileErrors] = useState<Record<string, string>>({});
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordErrors, setPasswordErrors] = useState<Record<string, string>>({});
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  if (!customer) return null;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileErrors({});
    const parsed = profileSchema.safeParse({ name, phone });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const k = String(issue.path[0] || 'name');
        if (!errs[k]) errs[k] = issue.message;
      }
      setProfileErrors(errs);
      return;
    }

    setIsSavingProfile(true);
    try {
      const updated = await profileApi.update(parsed.data);
      setCustomer(updated);
      setIsEditing(false);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update profile');
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordErrors({});
    const parsed = passwordSchema.safeParse({
      currentPassword,
      newPassword,
      confirmPassword,
    });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const k = String(issue.path[0] || 'currentPassword');
        if (!errs[k]) errs[k] = issue.message;
      }
      setPasswordErrors(errs);
      return;
    }

    setIsSavingPassword(true);
    try {
      await profileApi.changePassword({
        currentPassword: parsed.data.currentPassword,
        newPassword: parsed.data.newPassword,
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      toast.success('Password changed successfully!');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to change password');
    } finally {
      setIsSavingPassword(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    resetLocalCart();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header Banner */}
      <div className="card-brutal p-6 sm:p-8 bg-soft-lavender/50 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-rich-plum text-white border-3 border-deep-espresso shadow-brutal-sm flex items-center justify-center font-display text-2xl font-extrabold shrink-0">
            {getInitials(customer.name)}
          </div>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-deep-espresso">
              {customer.name}
            </h1>
            <p className="text-sm text-muted-brown font-medium">
              {customer.email}
            </p>
            <p className="text-xs text-muted-brown mt-1">
              Member since {formatDateTime(customer.createdAt)}
            </p>
          </div>
        </div>

        <Button variant="danger" size="md" onClick={handleLogout}>
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Account Details Card */}
        <section className="card-brutal p-6 bg-white space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-rich-plum" />
              <h2 className="font-display text-xl font-bold text-deep-espresso">
                Account Information
              </h2>
            </div>
            {!isEditing && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setName(customer.name);
                  setPhone(customer.phone || '');
                  setProfileErrors({});
                  setIsEditing(true);
                }}
              >
                <Pencil className="w-3.5 h-3.5" />
                Edit
              </Button>
            )}
          </div>

          {isEditing ? (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <Input
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={profileErrors.name}
                required
              />
              <Input
                label="Email Address"
                value={customer.email}
                disabled
                className="bg-warm-ivory/80 text-muted-brown cursor-not-allowed"
              />
              <Input
                label="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                error={profileErrors.phone}
                placeholder="+91 98765 43210"
              />
              <div className="flex items-center gap-3 pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  isLoading={isSavingProfile}
                >
                  <Check className="w-4 h-4" />
                  Save Changes
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsEditing(false)}
                >
                  <X className="w-4 h-4" />
                  Cancel
                </Button>
              </div>
            </form>
          ) : (
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-muted-brown">
                  Full Name
                </dt>
                <dd className="font-semibold text-deep-espresso mt-0.5">
                  {customer.name}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-muted-brown">
                  Email Address
                </dt>
                <dd className="font-semibold text-deep-espresso mt-0.5">
                  {customer.email}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-muted-brown">
                  Phone Number
                </dt>
                <dd className="font-semibold text-deep-espresso mt-0.5">
                  {customer.phone || 'Not added yet'}
                </dd>
              </div>
            </dl>
          )}
        </section>

        {/* Change Password Card */}
        <section className="card-brutal p-6 bg-white space-y-5">
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-rich-plum" />
            <h2 className="font-display text-xl font-bold text-deep-espresso">
              Change Password
            </h2>
          </div>

          <form onSubmit={handleChangePassword} className="space-y-4">
            <Input
              label="Current Password"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              error={passwordErrors.currentPassword}
              required
            />
            <Input
              label="New Password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              error={passwordErrors.newPassword}
              placeholder="At least 6 characters"
              required
            />
            <Input
              label="Confirm New Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              error={passwordErrors.confirmPassword}
              required
            />
            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={isSavingPassword}
              className="w-full"
            >
              Update Password
            </Button>
          </form>
        </section>
      </div>
    </div>
  );
}
