"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const strict_1 = __importDefault(require("node:assert/strict"));
const BASE = process.env.API_BASE || 'http://localhost:3001/api';
async function req(path, opts = {}, cookie = '') {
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
    const body = (await res.json());
    return { status: res.status, body, setCookie: nextCookie };
}
async function main() {
    // 1. Health & Auth Guards
    const health = await req('/health');
    strict_1.default.equal(health.status, 200);
    const unauthCart = await req('/cart');
    strict_1.default.equal(unauthCart.status, 401);
    const unauthAdmin = await req('/admin/dashboard');
    strict_1.default.equal(unauthAdmin.status, 401);
    // 2. Customer Login + SQLite Favorites + Cart + Order Cost Snapshot
    const custLogin = await req('/auth/login', {
        method: 'POST',
        body: JSON.stringify({
            email: 'demo@cuptheory.com',
            password: 'CupTheory123!',
        }),
    });
    strict_1.default.equal(custLogin.status, 200);
    const custCookie = custLogin.setCookie;
    const featured = await req('/products/featured');
    strict_1.default.equal(featured.status, 200);
    const featList = featured.body.data;
    strict_1.default.equal(featList.length, 4);
    const bestSellers = featList.filter((p) => p.isBestSeller);
    strict_1.default.ok(bestSellers.length >= 1 && bestSellers.length <= 2);
    // Toggle favorite on & off in SQLite
    const favOn = await req(`/favorites/${featList[0].id}`, { method: 'POST' }, custCookie);
    strict_1.default.equal(favOn.status, 200);
    strict_1.default.equal(favOn.body.data.favorited, true);
    const favOff = await req(`/favorites/${featList[0].id}`, { method: 'POST' }, custCookie);
    strict_1.default.equal(favOff.body.data.favorited, false);
    // Customer cannot log into Admin
    const badAdmin = await req('/admin/auth/login', {
        method: 'POST',
        body: JSON.stringify({
            email: 'demo@cuptheory.com',
            password: 'CupTheory123!',
        }),
    });
    strict_1.default.equal(badAdmin.status, 403);
    // 3. Admin Login & Financial Integrity
    const adminLogin = await req('/admin/auth/login', {
        method: 'POST',
        body: JSON.stringify({
            email: 'admin@cuptheory.com',
            password: 'AdminTheory123!',
        }),
    });
    strict_1.default.equal(adminLogin.status, 200);
    const adminCookie = adminLogin.setCookie;
    const dash = await req('/admin/dashboard?range=30d&granularity=daily', {}, adminCookie);
    strict_1.default.equal(dash.status, 200);
    const fin = dash.body.data.financials;
    strict_1.default.ok(Math.abs(fin.revenue - fin.cogs - fin.grossProfit) < 0.05);
    strict_1.default.ok(Math.abs(fin.grossProfit - fin.operatingExpenses - fin.netProfit) < 0.05);
    console.log('✅ All Cup Theory integration tests passed!');
}
main().catch((err) => {
    console.error('❌ Test failed:', err);
    process.exit(1);
});
//# sourceMappingURL=api.test.js.map