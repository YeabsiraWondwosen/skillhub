import dns from 'node:dns';
import mongoose from 'mongoose';
import { config } from './env.js';
import { logger } from '../utils/logger.js';

const RECONNECT_INTERVAL = 5000;
const MAX_RECONNECT_ATTEMPTS = 10;

let reconnectAttempts = 0;
let reconnectTimer = null;
let listenersAttached = false;

// Callbacks that must run once the database becomes available (used by
// server.js for deferred post-database initialization when the initial
// connect attempt fails and the connection is recovered later).
const connectedCallbacks = [];

const connectionOptions = {
  maxPoolSize: 10,
  // This machine's network to Atlas is flaky (slow DNS/TLS); the previous 5s
  // budget was causing "Server selection timed out" on perfectly recoverable
  // connections.
  serverSelectionTimeoutMS: 15000,
  socketTimeoutMS: 45000,
  family: 4,
};

const fireConnectedCallbacks = () => {
  for (const cb of connectedCallbacks) cb();
};

export const connectDB = async () => {
  // The OS resolver on this machine (127.0.0.1) refuses c-ares queries, which
  // breaks the SRV lookup MongoDB performs. Public resolvers are reachable.
  dns.setServers(['8.8.8.8', '1.1.1.1']);
  try {
    attachConnectionListeners();
    const conn = await mongoose.connect(config.db.uri, connectionOptions);
    logger.info(`MongoDB connected: ${conn.connection.host}`);
    reconnectAttempts = 0;
    clearReconnectTimer();
    fireConnectedCallbacks();
    return conn;
  } catch (error) {
    // Do NOT schedule a background reconnect here. The caller (server.js)
    // decides whether to fail fast (production) or keep retrying while serving
    // /health as degraded (development).
    logger.error('MongoDB connection failed:', error && error.stack ? error.stack : error);
    throw error;
  }
};

// Register work that needs the database (seeding, background jobs, caches).
// Runs immediately if the DB is already connected, otherwise once — on the
// next successful connection. Never runs twice.
export const onDbConnected = (callback) => {
  if (typeof callback !== 'function') return;
  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    callback();
  };
  connectedCallbacks.push(run);
  if (mongoose.connection.readyState === 1) run();
};

// Retry the connection after a failure. In development this retries
// indefinitely (the API keeps serving /health as degraded until the database
// comes back); in production it gives up after MAX_RECONNECT_ATTEMPTS and exits
// so the orchestrator can restart/alert.
export const scheduleReconnect = ({ infinite = !config.isProd } = {}) => {
  if (reconnectTimer) return;

  if (!infinite && reconnectAttempts >= MAX_RECONNECT_ATTEMPTS) {
    logger.error('Max MongoDB reconnection attempts reached. Exiting...');
    process.exit(1);
  }

  reconnectAttempts++;
  const label = infinite
    ? `attempt ${reconnectAttempts}`
    : `attempt ${reconnectAttempts}/${MAX_RECONNECT_ATTEMPTS}`;

  logger.info(`Retrying MongoDB connection in ${RECONNECT_INTERVAL / 1000}s (${label})...`);

  reconnectTimer = setTimeout(async () => {
    reconnectTimer = null;
    try {
      await connectDB();
    } catch {
      scheduleReconnect({ infinite });
    }
  }, RECONNECT_INTERVAL);
};

const clearReconnectTimer = () => {
  if (reconnectTimer) {
    clearTimeout(reconnectTimer);
    reconnectTimer = null;
  }
};

// Attached exactly once: mongoose.connection is a stable object, and
// re-registering these on every successful connect would pile up duplicate
// listeners (and duplicate reconnect loops) over time.
const attachConnectionListeners = () => {
  if (listenersAttached) return;
  listenersAttached = true;

  mongoose.connection.on('connected', () => {
    logger.info('MongoDB connection established.');
  });

  mongoose.connection.on('disconnected', () => {
    logger.warn('MongoDB disconnected. A reconnect will be attempted...');
    scheduleReconnect();
  });

  mongoose.connection.on('error', (err) => {
    logger.error('MongoDB connection error:', err && err.stack ? err.stack : err);
  });
};

export const disconnectDB = async () => {
  clearReconnectTimer();
  await mongoose.connection.close();
  logger.info('MongoDB connection closed.');
};
