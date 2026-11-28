import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { useAuthStore } from './store/authStore';
import { AppLayout } from './components/layout/AppLayout';
import { LoadingSpinner } from './components/common/LoadingSpinner';
import Home from './pages/Home';
import ExploreMenu from './pages/ExploreMenu';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import OrderDetails from './pages/OrderDetails';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import { AdminLayout } from './components/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import { AdminOrdersList, AdminOrderDetail } from './pages/admin/AdminOrders';
import { AdminSectionPlaceholder } from './pages/admin/AdminSectionPlaceholder';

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
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="orders" element={<AdminOrdersList />} />
          <Route path="orders/:id" element={<AdminOrderDetail />} />
          <Route
            path="menu"
            element={
              <AdminSectionPlaceholder
                title="Menu & Products"
                description="Full menu item management, pricing, and availability controls will be built in the Menu & Products module."
              />
            }
          />
          <Route
            path="analytics"
            element={
              <AdminSectionPlaceholder
                title="Analytics"
                description="Deep-dive cohort, category, and customer retention analytics will be expanded here."
              />
            }
          />
          <Route
            path="insights"
            element={
              <AdminSectionPlaceholder
                title="Smart Insights"
                description="Automated anomaly detection and trend explanations powered by your Cup Theory order history."
              />
            }
          />
          <Route
            path="forecasting"
            element={
              <AdminSectionPlaceholder
                title="Sales Forecasting"
                description="Demand projection models for peak hours and seasonal menu planning."
              />
            }
          />
          <Route
            path="inventory"
            element={
              <AdminSectionPlaceholder
                title="Inventory"
                description="Ingredient stock levels, supplier tracking, and low-stock reorder thresholds will be configured here."
              />
            }
          />
          <Route
            path="financials"
            element={
              <AdminSectionPlaceholder
                title="Financials"
                description="COGS, operating expenses, and gross/net profit ledgers will be managed here."
              />
            }
          />
          <Route
            path="reports"
            element={
              <AdminSectionPlaceholder
                title="One-Click Reports"
                description="Exportable daily, weekly, and monthly CSV/PDF café summaries."
              />
            }
          />
          <Route
            path="settings"
            element={
              <AdminSectionPlaceholder
                title="Settings"
                description="Store hours, tax rates, and Admin Portal configuration."
              />
            }
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
