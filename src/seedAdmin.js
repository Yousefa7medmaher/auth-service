import bcrypt from 'bcryptjs';
import User from '../models/User.js';

// Nobody can register as admin, so the first admin comes from the environment.
// An existing account is left alone: restarting never resets a password.
export async function seedAdmin() {
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) return;
  const password = await bcrypt.hash(ADMIN_PASSWORD, 10);
  const result = await User.updateOne(
    { email: ADMIN_EMAIL.toLowerCase().trim() },
    { $setOnInsert: { name: 'Admin', password, role: 'admin', createdAt: new Date() } },
    { upsert: true }
  );
  if (result.upsertedCount) console.log('Admin account created');
}
