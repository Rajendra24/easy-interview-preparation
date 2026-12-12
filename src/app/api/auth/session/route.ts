import {NextResponse, type NextRequest} from 'next/server';
import {getSessionFromRequest} from '@/lib/authSession';

export async function GET(request: NextRequest) {
  const user = getSessionFromRequest(request);

  if (!user) {
    return NextResponse.json(
      {authenticated: false, user: null},
      {
        status: 200,
        headers: {'Cache-Control': 'no-store'},
      },
    );
  }

  return NextResponse.json(
    {authenticated: true, user},
    {
      status: 200,
      headers: {'Cache-Control': 'no-store'},
    },
  );
}
