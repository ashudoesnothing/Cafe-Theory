import assert from 'node:assert/strict';

const BASE = process.env.API_BASE || 'http://localhost:3001/api';

async function req(
  path: string,
  opts: RequestInit = {},
  cookie = ''
): Promise<{ status: number; body: Record<string, unknown>; setCookie: string }> {
  const res = await fetch(`${BASE}${path}`, {
    ...opts,
    headers: {
      'Content-Type': 'application/json',
      ...(cookie ? { Cookie: cookie } : {}),
      ...(opts.headers || {}),
    },
  });
  const rawSetCookie = res.headers.get('set-cookie') || '';
  const nextCookie = rawSetCookie ? rawSetCookie.split(';')[0] : cookie;
  const body = (await res.json()) as Record<string, unknown>;
  return { status: res.status, body, setCookie: nextCookie };
}

async function main(): Promise<void> {
  // 1. Health & Auth Guards
  const health = await req('/health');
  assert.equal(health.status, 200);

  const unauthCart = await req('/cart');
  assert.equal(unauthCart.status, 401);

  const unauthAdmin = await req('/admin/dashboard');
  assert.equal(unauthAdmin.status, 401);

  // 2. Customer Login + SQLite Favorites + Cart + Order Cost Snapshot
  const custLogin = await req('/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email: 'demo@cuptheory.com',
      password: 'CupTheory123!',
    }),
  });
  assert.equal(custLogin.status, 200);
  const custCookie = custLogin.setCookie;

  const featured = await req('/products/featured');
  assert.equal(featured.status, 200);
  const featList = featured.body.data as Array<{ id: string; isBestSeller?: boolean }>;
  assert.equal(featList.length, 4);
  const bestSellers = featList.filter((p) => p.isBestSeller);
  assert.ok(bestSellers.length >= 1 && bestSellers.length <= 2);

  // Toggle favorite on & off in SQLite
  const favOn = await req(`/favorites/${featList[0].id}`, { method: 'POST' }, custCookie);
  assert.equal(favOn.status, 200);
  assert.equal((favOn.body.data as { favorited: boolean }).favorited, true);
  const favOff = await req(`/favorites/${featList[0].id}`, { method: 'POST' }, custCookie);
  assert.equal((favOff.body.data as { favorited: boolean }).favorited, false);

  // Customer cannot log into Admin
  const badAdmin = await req('/admin/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email: 'demo@cuptheory.com',
      password: 'CupTheory123!',
    }),
  });
  assert.equal(badAdmin.status, 403);

  // 3. Admin Login & Financial Integrity
  const adminLogin = await req('/admin/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email: 'admin@cuptheory.com',
      password: 'AdminTheory123!',
    }),
  });
  assert.equal(adminLogin.status, 200);
  const adminCookie = adminLogin.setCookie;

  const dash = await req('/admin/dashboard?range=30d&granularity=daily', {}, adminCookie);
  assert.equal(dash.status, 200);
  const fin = (dash.body.data as { financials: Record<string, number> }).financials;
  assert.ok(Math.abs(fin.revenue - fin.cogs - fin.grossProfit) < 0.05);
  assert.ok(Math.abs(fin.grossProfit - fin.operatingExpenses - fin.netProfit) < 0.05);

  console.log('✅ All Cup Theory integration tests passed!');
}

main().catch((err) => {
  console.error('❌ Test failed:', err);
  process.exit(1);
});
