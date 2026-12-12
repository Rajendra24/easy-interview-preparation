import type {NextConfig} from 'next';

const envAllowedHosts = (process.env.NG_ALLOWED_HOSTS ?? '')
  .split(',')
  .map((host) => host.trim())
  .filter(Boolean);

let appUrlHost: string | null = null;
if (process.env.APP_URL) {
  try {
    appUrlHost = new URL(process.env.APP_URL).hostname;
  } catch {
    appUrlHost = null;
  }
}

const allowedDevOrigins = Array.from(
  new Set([
    ...envAllowedHosts,
    ...(appUrlHost ? [appUrlHost] : []),
    '*.asia-southeast1.run.app',
    '*.us-central1.run.app',
    '*.europe-west1.run.app',
    '*.run.app',
    '**.run.app',
    'localhost',
    '127.0.0.1',
  ]),
);

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins,
};

export default nextConfig;
