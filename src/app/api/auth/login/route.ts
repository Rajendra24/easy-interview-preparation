import {NextResponse, type NextRequest} from 'next/server';
import {
  applySessionCookie,
  createSessionToken,
  isAllowedMutationOrigin,
  verifyStaticCredentials,
} from '@/lib/authSession';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  if (!isAllowedMutationOrigin(request)) {
    return NextResponse.json(
      {error: 'Forbidden request origin.'},
      {status: 403},
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {error: 'Invalid request body.'},
      {status: 400},
    );
  }

  if (!body || typeof body !== 'object') {
    return NextResponse.json(
      {error: 'Invalid credentials payload.'},
      {status: 400},
    );
  }

  const record = body as Record<string, unknown>;
  const email = typeof record.email === 'string' ? record.email.trim() : '';
  const password = typeof record.password === 'string' ? record.password : '';
  const rememberMe =
    typeof record.rememberMe === 'boolean' ? record.rememberMe : true;

  if (!email || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      {error: 'Please enter a valid email address.'},
      {status: 400},
    );
  }

  if (!password || password.length < 6) {
    return NextResponse.json(
      {error: 'Password must be at least 6 characters.'},
      {status: 400},
    );
  }

  const user = verifyStaticCredentials(email, password);
  if (!user) {
    return NextResponse.json(
      {error: 'Invalid email or password. Please check your credentials and try again.'},
      {status: 401},
    );
  }

  const {token, maxAgeSeconds} = createSessionToken(user, rememberMe);
  const response = NextResponse.json(
    {authenticated: true, user},
    {
      status: 200,
      headers: {'Cache-Control': 'no-store'},
    },
  );

  applySessionCookie(response, request, token, maxAgeSeconds);
  return response;
}
