// Centralized frontend API configuration.
//
// The backend location is driven entirely by VITE_API_URL / VITE_SOCKET_URL
// (see frontend/.env). No other module should hardcode a host or port. The
// fallbacks mirror the backend defaults (port 5999, /api/v1 prefix) so that a
// missing .env still points at the correct local server instead of a stale port.
const normalize = (value) => String(value).replace(/\/+$/, '');

const rawApiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5999/api/v1';

// Base URL INCLUDING the /api/v1 prefix. Service modules must only append the
// resource path (e.g. '/auth/login') so the prefix is never duplicated.
export const API_BASE_URL = normalize(rawApiUrl);

// Origin without the /api/v1 suffix, used by Socket.IO.
const rawSocketUrl =
  import.meta.env.VITE_SOCKET_URL || API_BASE_URL.replace(/\/api\/v\d+$/, '');

export const SOCKET_URL = normalize(rawSocketUrl);

export default API_BASE_URL;
