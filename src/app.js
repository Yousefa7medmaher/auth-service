import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import apiRoutes from './routes/route.js';
import verifyTokenRoute from './routes/verifyTokenRoute.js';
import { metricsHandler, metricsMiddleware } from './metrics.js';

const app = express();
app.disable('x-powered-by');

app.use(metricsMiddleware);
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(','),
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));
app.use(express.json({ limit: '100kb' }));

app.get('/', (_req, res) => res.send('Auth Service is running'));

// Liveness: is the process alive? Never check the database here,
// or a database outage would make Kubernetes restart every pod.
app.get('/health', (_req, res) => res.json({ status: 'UP' }));

// Readiness: can this pod take traffic right now?
app.get('/ready', (_req, res) => {
  const ready = mongoose.connection.readyState === 1;
  res.status(ready ? 200 : 503).json({ status: ready ? 'READY' : 'NOT_READY' });
});

app.get('/metrics', metricsHandler);

app.use('/api', apiRoutes);
app.use('/', verifyTokenRoute);

app.use((_req, res) => res.status(404).json({ message: 'Route not found' }));

// Express recognises an error handler by its four arguments
app.use((err, _req, res, _next) => {
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ message: status >= 500 ? 'Server error' : err.message });
});

export default app;
