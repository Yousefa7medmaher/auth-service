import 'dotenv/config';
import connectDB from '../config/db.js';
import app from './app.js';
import { seedAdmin } from './seedAdmin.js';
import { setupGracefulShutdown } from './shutdown.js';

const PORT = process.env.PORT || 5000;

await connectDB();
await seedAdmin().catch((err) => {
  // Two replicas starting together can both try the insert; the unique index stops the second
  if (err.code !== 11000) throw err;
});

const server = app.listen(PORT, '0.0.0.0', () => console.log(`Auth Service running on port ${PORT}`));
setupGracefulShutdown(server);
