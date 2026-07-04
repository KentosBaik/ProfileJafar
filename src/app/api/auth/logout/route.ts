import { NextResponse } from 'next/server';

export async function POST() {
  const response = NextResponse.json({ message: 'Logged out successfully' });

  // Clear cookie
  response.headers.set(
    'Set-Cookie',
    `auth_token=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0; ${
      process.env.NODE_ENV === 'production' ? 'Secure;' : ''
    }`
  );

  return response;
}
