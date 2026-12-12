import {NextResponse, type NextRequest} from 'next/server';
import {
  clearSessionCookie,
  isAllowedMutationOrigin,
} from '@/lib/authSession';

export async function POST(request: NextRequest) {
  if (!isAllowedMutationOrigin(request)) {
    return NextResponse.json(
      {error: 'Forbidden request origin.'},
      {status: 403},
    );
  }

  const response = NextResponse.json(
    {authenticated: false},
    {
      status: 200,
      headers: {'Cache-Control': 'no-store'},
    },
  );

  clearSessionCookie(response, request);
  return response;
}
