import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { config } from './config';
import { errorHandler } from './middleware/errorHandler';
import authRoutes from './routes/auth';
import productRoutes from './routes/products';
import categoryRoutes from './routes/categories';
import offerRoutes from './routes/offers';
import cartRoutes from './routes/cart';
import orderRoutes from './routes/orders';
import profileRoutes from './routes/profile';
import adminRoutes from './routes/admin';
import favoritesRoutes from './routes/favorites';

const app = express();

app.use(
  cors({
    origin: config.clientUrl,
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/offers', offerRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/favorites', favoritesRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'cup-theory-api', timestamp: new Date().toISOString() });
});

// Centralized error handler
app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`☕ Cup Theory API running on http://localhost:${config.port}`);
});

export default app;
