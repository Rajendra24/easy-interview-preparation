import crypto from 'node:crypto';
import type {NextRequest, NextResponse} from 'next/server';
import type {AppHeaderUser} from '@/types/navigation';

export const AUTH_SESSION_COOKIE = 'eip_auth_session';

const DEFAULT_DEMO_EMAIL = 'raj@yopmail.com';
const DEFAULT_DEMO_SALT = 'f5397527002836404e9c2af483a0a256';
const DEFAULT_DEMO_HASH =
  '9bf326770c590234aae8bd13b3b6f4a64ed30ad7ea68f323eaf7dca5a74bcb13383df8719ec4ec629aae1ede2cc3bc2f6daa6b66a1d461dd51b1e87ea7dbd144';

export interface AuthSessionUser extends AppHeaderUser {
  id: string;
}

interface SessionPayload {
  sub: string;
  email: string;
  name: string;
  initial: string;
  roleLabel: string;
  preferredLanguage: string;
  iat: number;
  exp: number;
}

const SESSION_DURATION_DEFAULT_SECONDS = 60 * 60 * 24; // 1 day
const SESSION_DURATION_REMEMBER_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getSessionSecret(): string {
  const configured = process.env.AUTH_SESSION_SECRET?.trim();
  if (configured) {
    return configured;
  }

  if (!process.env.__EIP_EPHEMERAL_SESSION_SECRET) {
    process.env.__EIP_EPHEMERAL_SESSION_SECRET = crypto
      .randomBytes(32)
      .toString('hex');
  }

  return process.env.__EIP_EPHEMERAL_SESSION_SECRET;
}

function timingSafeStringEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) {
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Verifies login credentials on the server using scrypt + timing-safe comparison.
 * Supports optional AUTH_DEMO_EMAIL / AUTH_DEMO_PASSWORD environment overrides,
 * defaulting to the static demo learner account.
 */
export function verifyStaticCredentials(
  emailInput: string,
  passwordInput: string,
): AuthSessionUser | null {
  const normalizedEmail = emailInput.trim().toLowerCase();
  const envEmail = process.env.AUTH_DEMO_EMAIL?.trim().toLowerCase();
  const envPassword = process.env.AUTH_DEMO_PASSWORD;

  const expectedEmail = envEmail || DEFAULT_DEMO_EMAIL;
  if (!timingSafeStringEqual(normalizedEmail, expectedEmail)) {
    return null;
  }

  let passwordMatches = false;
  if (envEmail && typeof envPassword === 'string' && envPassword.length > 0) {
    passwordMatches = timingSafeStringEqual(passwordInput, envPassword);
  } else {
    const derivedHex = crypto
      .scryptSync(passwordInput, DEFAULT_DEMO_SALT, 64)
      .toString('hex');
    passwordMatches = timingSafeStringEqual(derivedHex, DEFAULT_DEMO_HASH);
  }

  if (!passwordMatches) {
    return null;
  }

  return {
    id: 'user-raj-static',
    name: 'Raj',
    email: expectedEmail,
    initial: 'R',
    roleLabel: 'Frontend Learner',
    preferredLanguage: 'JavaScript',
  };
}

function signPayload(encodedPayload: string): string {
  return crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');
}

export function createSessionToken(
  user: AuthSessionUser,
  rememberMe: boolean,
): {token: string; maxAgeSeconds: number} {
  const maxAgeSeconds = rememberMe
    ? SESSION_DURATION_REMEMBER_SECONDS
    : SESSION_DURATION_DEFAULT_SECONDS;
  const nowSeconds = Math.floor(Date.now() / 1000);

  const payload: SessionPayload = {
    sub: user.id,
    email: user.email,
    name: user.name,
    initial: user.initial,
    roleLabel: user.roleLabel,
    preferredLanguage: user.preferredLanguage ?? 'JavaScript',
    iat: nowSeconds,
    exp: nowSeconds + maxAgeSeconds,
  };

  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString(
    'base64url',
  );
  const signature = signPayload(encodedPayload);

  return {
    token: `${encodedPayload}.${signature}`,
    maxAgeSeconds,
  };
}

export function verifySessionToken(
  token: string | undefined | null,
): AuthSessionUser | null {
  if (!token || typeof token !== 'string') {
    return null;
  }

  const parts = token.split('.');
  if (parts.length !== 2) {
    return null;
  }

  const [encodedPayload, receivedSignature] = parts;
  if (!encodedPayload || !receivedSignature) {
    return null;
  }

  const expectedSignature = signPayload(encodedPayload);
  if (!timingSafeStringEqual(receivedSignature, expectedSignature)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8'),
    ) as Partial<SessionPayload>;

    const nowSeconds = Math.floor(Date.now() / 1000);
    if (
      typeof parsed.exp !== 'number' ||
      parsed.exp <= nowSeconds ||
      typeof parsed.sub !== 'string' ||
      typeof parsed.email !== 'string' ||
      typeof parsed.name !== 'string' ||
      typeof parsed.initial !== 'string' ||
      typeof parsed.roleLabel !== 'string'
    ) {
      return null;
    }

    return {
      id: parsed.sub,
      email: parsed.email,
      name: parsed.name,
      initial: parsed.initial,
      roleLabel: parsed.roleLabel,
      preferredLanguage:
        typeof parsed.preferredLanguage === 'string'
          ? parsed.preferredLanguage
          : 'JavaScript',
    };
  } catch {
    return null;
  }
}

export function getSessionFromRequest(
  request: NextRequest,
): AuthSessionUser | null {
  const token = request.cookies.get(AUTH_SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}

function isSecureRequest(request: NextRequest): boolean {
  const forwardedProto = request.headers
    .get('x-forwarded-proto')
    ?.split(',')[0]
    ?.trim()
    .toLowerCase();
  if (forwardedProto === 'https') {
    return true;
  }
  return request.nextUrl.protocol === 'https:';
}

export function applySessionCookie(
  response: NextResponse,
  request: NextRequest,
  token: string,
  maxAgeSeconds: number,
): void {
  const secure = isSecureRequest(request);
  response.cookies.set(AUTH_SESSION_COOKIE, token, {
    httpOnly: true,
    secure,
    sameSite: secure ? 'none' : 'lax',
    partitioned: secure ? true : undefined,
    path: '/',
    maxAge: maxAgeSeconds,
  });
}

export function clearSessionCookie(
  response: NextResponse,
  request: NextRequest,
): void {
  const secure = isSecureRequest(request);
  response.cookies.set(AUTH_SESSION_COOKIE, '', {
    httpOnly: true,
    secure,
    sameSite: secure ? 'none' : 'lax',
    partitioned: secure ? true : undefined,
    path: '/',
    maxAge: 0,
  });
}

/**
 * Verifies same-origin or explicit X-Requested-With header on cookie-mutating POST routes.
 */
export function isAllowedMutationOrigin(request: NextRequest): boolean {
  if (request.headers.get('x-requested-with') === 'XMLHttpRequest') {
    return true;
  }

  const origin = request.headers.get('origin');
  if (!origin) {
    return true;
  }

  const expectedHost = (
    request.headers.get('x-forwarded-host') ??
    request.headers.get('host') ??
    ''
  )
    .split(',')[0]
    ?.trim()
    .toLowerCase();

  if (!expectedHost) {
    return false;
  }

  try {
    return new URL(origin).host.toLowerCase() === expectedHost;
  } catch {
    return false;
  }
}
