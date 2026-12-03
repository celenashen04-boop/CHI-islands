import { createHash, randomUUID, timingSafeEqual } from 'node:crypto';

export const workbenchPlayer = 'local-modeling-workbench';
const token = randomUUID();

export function hasWorkbenchSession(req) {
  return req.headers.cookie?.split(';').some(cookie => cookie.trim() === 'chi-workbench=' + token);
}

export function enterWorkbench(res, secure = false) {
  res.setHeader('Set-Cookie', 'chi-workbench=' + token + '; Path=/; HttpOnly; SameSite=Strict' + (secure ? '; Secure' : ''));
}

export function hostedWorkbenchAccess(password) {
  if (!password || password.length < 32) throw new Error('Set a random TED_WORKBENCH_PASSWORD of at least 32 characters.');
  const digest = value => createHash('sha256').update(value).digest();
  const expected = digest('workbench:' + password);
  return req => {
    const match = /^Basic ([A-Za-z0-9+/]+=*)$/i.exec(req.headers.authorization ?? '');
    return Boolean(match && timingSafeEqual(expected, digest(Buffer.from(match[1], 'base64'))));
  };
}
