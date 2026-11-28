import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { useAuthStore } from './store/authStore';
import { useAdminAuthStore } from './store/adminAuthStore';
import { AppLayout } from './components/layout/AppLayout';
import { AdminLayout } from './components/admin/AdminLayout';
import { LoadingSpinner } from './components/common/LoadingSpinner';

const Home = lazy(() => import('./pages/Home'));
const ExploreMenu = lazy(() => import('./pages/ExploreMenu'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Orders = lazy(() => import('./pages/Orders'));
const OrderDetails = lazy(() => import('./pages/OrderDetails'));
const Profile = lazy(() => import('./pages/Profile'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));

const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminOrdersList = lazy(() =>
  import('./pages/admin/AdminOrders').then((m) => ({ default: m.AdminOrdersList }))
);
const AdminOrderDetail = lazy(() =>
  import('./pages/admin/AdminOrders').then((m) => ({ default: m.AdminOrderDetail }))
);
const AdminMenu = lazy(() => import('./pages/admin/AdminMenu'));
const AdminAnalytics = lazy(() => import('./pages/admin/AdminAnalytics'));
const AdminInventory = lazy(() => import('./pages/admin/AdminInventory'));
const AdminInsightsPage = lazy(() =>
  import('./pages/admin/AdminModules').then((m) => ({ default: m.AdminInsightsPage }))
);
const AdminForecastingPage = lazy(() =>
  import('./pages/admin/AdminModules').then((m) => ({ default: m.AdminForecastingPage }))
);
const AdminFinancialsPage = lazy(() =>
  import('./pages/admin/AdminModules').then((m) => ({ default: m.AdminFinancialsPage }))
);
const AdminReportsPage = lazy(() =>
  import('./pages/admin/AdminModules').then((m) => ({ default: m.AdminReportsPage }))
);
const AdminSettingsPage = lazy(() =>
  import('./pages/admin/AdminModules').then((m) => ({ default: m.AdminSettingsPage }))
);

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuthStore();
  if (isLoading) {
    return (
      <div className="min-h-screen bg-warm-ivory flex items-center justify-center">
        <LoadingSpinner label="Preparing your table..." />
      </div>
    );
  }
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function AuthRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuthStore();
  if (isLoading) {
    return (
      <div className="min-h-screen bg-warm-ivory flex items-center justify-center">
        <LoadingSpinner label="Loading Cup Theory..." />
      </div>
    );
  }
  if (isAuthenticated) return <Navigate to="/" replace />;
  return <>{children}</>;
}

function AdminProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading, checkAuth } = useAdminAuthStore();
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-warm-cream flex items-center justify-center">
        <LoadingSpinner label="Verifying Admin Session..." />
      </div>
    );
  }
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}

function AdminAuthRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading, checkAuth } = useAdminAuthStore();
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-warm-cream flex items-center justify-center">
        <LoadingSpinner label="Loading Admin Portal..." />
      </div>
    );
  }
  if (isAuthenticated) return <Navigate to="/admin" replace />;
  return <>{children}</>;
}

export default function App() {
  const checkAuth = useAuthStore((s) => s.checkAuth);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            border: '2px solid #392536',
            boxShadow: '4px 4px 0px #392536',
            background: '#FFF9F1',
            color: '#392536',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
          },
        }}
      />
      <Suspense
        fallback={
          <div className="min-h-screen bg-warm-ivory flex items-center justify-center">
            <LoadingSpinner label="Loading..." />
          </div>
        }
      >
        <Routes>
          <Route
            path="/login"
            element={
              <AuthRoute>
                <Login />
              </AuthRoute>
            }
          />
          <Route
            path="/register"
            element={
              <AuthRoute>
                <Register />
              </AuthRoute>
            }
          />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Home />} />
            <Route path="menu" element={<ExploreMenu />} />
            <Route path="cart" element={<Cart />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="orders" element={<Orders />} />
            <Route path="orders/:id" element={<OrderDetails />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          {/* Admin Portal */}
          <Route
            path="/admin/login"
            element={
              <AdminAuthRoute>
                <AdminLogin />
              </AdminAuthRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <AdminProtectedRoute>
                <AdminLayout />
              </AdminProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="orders" element={<AdminOrdersList />} />
            <Route path="orders/:id" element={<AdminOrderDetail />} />
            <Route path="menu" element={<AdminMenu />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="insights" element={<AdminInsightsPage />} />
            <Route path="forecasting" element={<AdminForecastingPage />} />
            <Route path="inventory" element={<AdminInventory />} />
            <Route path="financials" element={<AdminFinancialsPage />} />
            <Route path="reports" element={<AdminReportsPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
