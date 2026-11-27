'use client';
/** Browser never stores or transmits Luth bearer tokens. */
export async function luthFetch(input: RequestInfo | URL, init: RequestInit = {}): Promise<Response> {
  const url = new URL(input instanceof Request ? input.url : String(input), window.location.origin);
  if (url.origin !== window.location.origin || !url.pathname.startsWith('/api/'))
    throw new Error('CROSS_ORIGIN_API_REQUEST_DENIED');
  const headers = new Headers(input instanceof Request ? input.headers : undefined);
  new Headers(init.headers).forEach((value, key) => headers.set(key, value));
  for (const key of ['authorization', 'x-api-key', 'x-user-id', 'x-session-token']) headers.delete(key);
  return fetch(url.pathname + url.search, { ...init, headers, credentials: 'same-origin', cache: 'no-store' });
}
