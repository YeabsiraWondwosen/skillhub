import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);

import mongoose from 'mongoose';
import app from '../src/app.js';
import { connectDB } from '../src/config/database.js';
import { loadCommissionRate } from '../src/services/settings.service.js';
import { initializeProviders } from '../src/services/support/providers/index.js';

let initPromise = null;

const ensureInitialized = async () => {
  if (mongoose.connection.readyState === 1) return;
  if (!initPromise) {
    initPromise = (async () => {
      await connectDB();
      await loadCommissionRate();
      initializeProviders();
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  await initPromise;
};

export default async function handler(req, res) {
  await ensureInitialized();
  return app(req, res);
}
