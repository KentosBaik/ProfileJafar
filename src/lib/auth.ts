import bcrypt from 'bcryptjs';
import * as jose from 'jose';

const SECRET_KEY_STRING = process.env.JWT_SECRET || 'a-very-long-and-secure-fallback-jwt-secret-key-32-chars';
const JWT_SECRET = new TextEncoder().encode(SECRET_KEY_STRING);

/**
 * Hash plain password for database storage.
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

/**
 * Compare plain password against stored hash.
 */
export async function comparePassword(password: string, hashed: string): Promise<boolean> {
  try {
    return await bcrypt.compare(password, hashed);
  } catch (error) {
    return false;
  }
}

/**
 * Sign user payload into a JWT.
 */
export async function signToken(payload: { id: string; email: string; role: string }): Promise<string> {
  return new jose.SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('24h') // 24-hour expiration
    .sign(JWT_SECRET);
}

/**
 * Verify JWT token and return decoded payload.
 */
export async function verifyToken(token: string): Promise<{ id: string; email: string; role: string } | null> {
  try {
    const { payload } = await jose.jwtVerify(token, JWT_SECRET);
    return payload as { id: string; email: string; role: string };
  } catch (error) {
    return null;
  }
}

/**
 * Get current user from cookies or Authorization header.
 */
export async function getUserFromRequest(req: Request): Promise<{ id: string; email: string; role: string } | null> {
  try {
    // 1. Check Authorization Header
    const authHeader = req.headers.get('authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const decoded = await verifyToken(token);
      if (decoded) return decoded;
    }

    // 2. Check cookies
    const cookieHeader = req.headers.get('cookie') || '';
    const cookies = Object.fromEntries(
      cookieHeader.split(';').map(c => {
        const [k, ...v] = c.trim().split('=');
        return [k, v.join('=')];
      })
    );

    const token = cookies['auth_token'];
    if (token) {
      return await verifyToken(token);
    }

    return null;
  } catch (error) {
    return null;
  }
}
