import { createClient } from '@supabase/supabase-js';
import toast from 'react-hot-toast';

export const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const WRITE_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);
const ALLOWED_AUTH_PATHS = ['/auth/v1/token', '/auth/v1/logout'];
const DEMO_ERROR_MSG =
  'Demo Mode (Read-Only): Creating, editing, and deleting are disabled.';

function isAdminFromHeaders(headers?: HeadersInit): boolean {
  if (!headers) return false;
  const auth = new Headers(headers).get('authorization');
  const token = auth?.replace(/^Bearer\s+/i, '');
  if (!token) return false;

  try {
    const payload = JSON.parse(
      atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')),
    );
    return payload?.app_metadata?.role === 'admin';
  } catch {
    return false;
  }
}

const demoGuardFetch: typeof fetch = (input, init) => {
  const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
  const method = (init?.method ?? (input instanceof Request ? input.method : 'GET')).toUpperCase();
  const isAllowedAuth = ALLOWED_AUTH_PATHS.some((path) => url.includes(path));

  if (WRITE_METHODS.has(method) && !isAllowedAuth) {
    const headers = init?.headers ?? (input instanceof Request ? input.headers : undefined);
    if (!isAdminFromHeaders(headers)) {
      toast(DEMO_ERROR_MSG, { id: 'demo-readonly', icon: '🔒' });
      return Promise.resolve(
        new Response(
          JSON.stringify({ message: DEMO_ERROR_MSG, msg: DEMO_ERROR_MSG }),
          { status: 403, headers: { 'Content-Type': 'application/json' } },
        ),
      );
    }
  }

  return fetch(input, init);
};

const supabase = createClient(supabaseUrl, supabaseKey, {
  global: { fetch: demoGuardFetch },
});

export default supabase;
