import { Hono, Next } from "hono";
import type { Context } from 'hono';
import type { Env } from './core-utils';
import { UserEntity, ChallengeEntity } from "./entities";
import { ok, bad, notFound } from './core-utils';
import type { User, LeaderboardData, Challenge } from '@shared/types';
// Super simple pseudo-auth for demo purposes. DO NOT USE IN PRODUCTION.
const FAKE_JWT_SECRET = "a-very-secret-key-for-nexus-ctf";
// In a real app, this would be a securely stored secret.
const ADMIN_PASSWORD = "nexus-admin-password";
async function verifyPassword(storedHash: string, provided: string) {
  const encoder = new TextEncoder();
  const data = encoder.encode(provided);
  const hash = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hash));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex === storedHash;
}
async function hashPassword(password: string) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hash = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hash));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}
type HonoContext = Context<{ Bindings: Env; Variables: { user: { id: string; name: string } } }>;
// Middleware to get user from a fake token
const getUser = async (c: HonoContext, next: Next) => {
  const authHeader = c.req.header('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return c.json({ success: false, error: 'Unauthorized' }, 401);
  }
  const token = authHeader.split(' ')[1];
  try {
    const [payload] = token.split('.');
    const { sub, name } = JSON.parse(atob(payload));
    if (!sub || !name) throw new Error('Invalid token payload');
    c.set('user', { id: sub, name });
    await next();
  } catch (e) {
    return c.json({ success: false, error: 'Invalid token' }, 401);
  }
};
// Middleware to verify admin role
const getAdmin = async (c: HonoContext, next: Next) => {
  const userFromToken = c.get('user');
  if (!userFromToken) return c.json({ success: false, error: 'Unauthorized' }, 401);
  const userEntity = new UserEntity(c.env, userFromToken.name.toLowerCase());
  if (!await userEntity.exists()) {
    return c.json({ success: false, error: 'User not found' }, 404);
  }
  const user = await userEntity.getState();
  if (user.role !== 'admin') {
    return c.json({ success: false, error: 'Forbidden: requires admin privileges' }, 403);
  }
  await next();
};
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // --- AUTH ROUTES ---
  app.post('/api/auth/register', async (c) => {
    const { username, pin } = await c.req.json<{ username?: string; pin?: string }>();
    if (!username || !pin) return bad(c, 'Username and PIN are required.');
    if (username.length < 3) return bad(c, 'Username must be at least 3 characters.');
    if (!/^\d{4,6}$/.test(pin)) return bad(c, 'PIN must be 4-6 digits.');
    const userKey = username.toLowerCase();
    const userEntity = new UserEntity(c.env, userKey);
    if (await userEntity.exists()) {
      return bad(c, 'Username already taken.');
    }
    // Check if this is the first user to register
    const { items: allUsers } = await UserEntity.list(c.env);
    const role = allUsers.length === 0 ? 'admin' : 'user';
    const hashedPin = await hashPassword(pin);
    const newUser: User = {
      id: crypto.randomUUID(),
      name: username,
      pin: hashedPin,
      points: 0,
      scoreHistory: [{ ts: Date.now(), points: 0 }],
      solvedChallenges: [],
      role: role,
    };
    await UserEntity.create(c.env, newUser);
    const token = `${btoa(JSON.stringify({ sub: newUser.id, name: newUser.name }))}.${FAKE_JWT_SECRET}`;
    const userForClient = { ...newUser };
    // @ts-expect-error - We are intentionally deleting the pin before sending to client
    delete userForClient.pin;
    return ok(c, { user: userForClient, token });
  });
  app.post('/api/auth/login', async (c) => {
    const { username, pin } = await c.req.json<{ username?: string; pin?: string }>();
    if (!username || !pin) return bad(c, 'Username and PIN are required.');
    const userKey = username.toLowerCase();
    const userEntity = new UserEntity(c.env, userKey);
    if (!await userEntity.exists()) {
      return notFound(c, 'Invalid username or PIN.');
    }
    const user = await userEntity.getState();
    const isPinValid = await verifyPassword(user.pin, pin);
    if (!isPinValid) {
      return bad(c, 'Invalid username or PIN.');
    }
    const token = `${btoa(JSON.stringify({ sub: user.id, name: user.name }))}.${FAKE_JWT_SECRET}`;
    const userForClient = { ...user };
    // @ts-expect-error - We are intentionally deleting the pin before sending to client
    delete userForClient.pin;
    return ok(c, { user: userForClient, token });
  });
  // --- LEADERBOARD ROUTE ---
  app.get('/api/leaderboard', async (c) => {
    const { items: users } = await UserEntity.list(c.env);
    const leaderboardData: LeaderboardData = {};
    for (const user of users) {
      const history = user.scoreHistory && user.scoreHistory.length > 0
        ? user.scoreHistory
        : [{ ts: Date.now(), points: user.points }];
      leaderboardData[user.name] = history;
    }
    return ok(c, leaderboardData);
  });
  // --- CHALLENGE ROUTES ---
  app.post('/api/challenges', getUser, getAdmin, async (c: HonoContext) => {
    const body = await c.req.json();
    if (body.adminPassword !== ADMIN_PASSWORD) {
      return c.json({ success: false, error: 'Unauthorized: Invalid admin password.' }, 401);
    }
    const newChallenge: Challenge = {
      id: crypto.randomUUID(),
      title: body.title,
      description: body.description,
      category: body.category,
      points: body.points,
      flag: body.flag,
    };
    await ChallengeEntity.create(c.env, newChallenge);
    return ok(c, newChallenge);
  });
  app.get('/api/challenges', async (c) => {
    await ChallengeEntity.ensureSeed(c.env);
    const { items } = await ChallengeEntity.list(c.env);
    // Never send the flag to the client
    const challengesForClient = items.map(challenge => {
      const { flag, ...rest } = challenge;
      return rest;
    });
    return ok(c, { items: challengesForClient });
  });
  app.post('/api/challenges/:id/submit', getUser, async (c: HonoContext) => {
    const challengeId = c.req.param('id');
    const { flag } = await c.req.json<{ flag: string }>();
    const userFromToken = c.get('user');
    const challengeEntity = new ChallengeEntity(c.env, challengeId);
    if (!await challengeEntity.exists()) {
      return notFound(c, 'Challenge not found.');
    }
    const challenge = await challengeEntity.getState();
    if (challenge.flag !== flag) {
      return bad(c, 'Access Denied. Flag incorrect.');
    }
    const userEntity = new UserEntity(c.env, userFromToken.name.toLowerCase());
    const user = await userEntity.getState();
    if (user.solvedChallenges?.includes(challengeId)) {
      return ok(c, { message: 'Challenge already solved.' });
    }
    const updatedUser = await userEntity.solveChallenge(challengeId, challenge.points);
    const userForClient = { ...updatedUser };
    // @ts-expect-error - We are intentionally deleting the pin before sending to client
    delete userForClient.pin;
    return ok(c, { message: 'Access Granted. Correct flag!', user: userForClient });
  });
  // --- ADMIN ROUTES ---
  app.get('/api/admin/users', getUser, getAdmin, async (c: HonoContext) => {
    const { items } = await UserEntity.list(c.env);
    const usersForClient = items.map(user => {
      const { pin, ...rest } = user;
      return rest;
    });
    return ok(c, { items: usersForClient });
  });
  app.delete('/api/admin/users/:userKey', getUser, getAdmin, async (c: HonoContext) => {
    const userKey = c.req.param('userKey');
    const userFromToken = c.get('user');
    if (userKey.toLowerCase() === userFromToken.name.toLowerCase()) {
      return bad(c, 'Admins cannot delete their own account.');
    }
    const deleted = await UserEntity.delete(c.env, userKey);
    if (!deleted) {
      return notFound(c, 'User not found.');
    }
    return ok(c, { message: 'User deleted successfully.' });
  });
}