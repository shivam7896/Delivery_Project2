import express from 'express';
import http from 'http';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import { env } from './config/env';
import { connectToDatabase } from './config/db';
import healthRouter from './routes/health';
import authRouter from './routes/auth';
import restaurantsRouter from './routes/restaurants';
import menuItemsRouter from './routes/menuItems';
import ordersRouter from './routes/orders';
import offersRouter from './routes/offers';
import paymentsRouter from './routes/payments';
import paymentsWebhookRouter from './routes/paymentsWebhook';
import { initSocket } from './socket';

async function startServer() {
  await connectToDatabase(env.MONGODB_URI);

  const app = express();

  app.use(helmet());
  app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
  // Stripe webhook must be mounted BEFORE express.json
  app.use('/api/payments', paymentsWebhookRouter);
  app.use(express.json());
  app.use(cookieParser());
  app.use(morgan('dev'));

  app.use('/api', healthRouter);
  app.use('/api/auth', authRouter);
  app.use('/api/restaurants', restaurantsRouter);
  app.use('/api/menu-items', menuItemsRouter);
  app.use('/api/orders', ordersRouter);
  app.use('/api/offers', offersRouter);
  app.use('/api/payments', paymentsRouter);

  const server = http.createServer(app);
  initSocket(server, env.CLIENT_URL);

  server.listen(env.PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Server listening on http://localhost:${env.PORT}`);
  });
}

startServer().catch((error) => {
  // eslint-disable-next-line no-console
  console.error('Failed to start server', error);
  process.exit(1);
});
