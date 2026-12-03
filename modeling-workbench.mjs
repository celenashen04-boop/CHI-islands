import { randomUUID } from 'node:crypto';

export const workbenchPlayer = 'local-modeling-workbench';
const token = randomUUID();

export function hasWorkbenchSession(req) {
  return req.headers.cookie?.split(';').some(cookie => cookie.trim() === 'chi-workbench=' + token);
}

export function enterWorkbench(res, secure = false) {
  res.setHeader('Set-Cookie', 'chi-workbench=' + token + '; Path=/; HttpOnly; SameSite=Strict' + (secure ? '; Secure' : ''));
}
