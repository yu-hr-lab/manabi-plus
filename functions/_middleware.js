// Cloudflare Pages の入口で合言葉（Basic 認証）を確認する。
// 合言葉は Cloudflare の環境変数 SITE_PASSWORD に設定する（コードには書かない）。
// 未設定のときは誰にも表示しない（安全側に倒す）。
export async function onRequest(context) {
  const { request, env, next } = context;
  const password = env.SITE_PASSWORD;

  if (!password) {
    return text('このサイトは準備中です。', 503);
  }

  const auth = request.headers.get('Authorization') || '';
  if (auth.startsWith('Basic ')) {
    try {
      const bytes = Uint8Array.from(atob(auth.slice(6)), (c) => c.charCodeAt(0));
      const decoded = new TextDecoder().decode(bytes);
      const given = decoded.slice(decoded.indexOf(':') + 1);
      if (await sameText(given, password)) {
        const res = await next();
        const out = new Response(res.body, res);
        out.headers.set('Cache-Control', 'private, no-store');
        out.headers.set('X-Robots-Tag', 'noindex, nofollow');
        return out;
      }
    } catch (e) {
      // 不正な形式は合言葉違いとして扱う
    }
  }

  const res = text('合言葉が必要です。', 401);
  res.headers.set('WWW-Authenticate', 'Basic realm="manabi-demo", charset="UTF-8"');
  return res;
}

function text(body, status) {
  return new Response(body, {
    status,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}

// 長さや一致位置で差が出ないよう、ハッシュ同士を比べる
async function sameText(a, b) {
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(a)),
    crypto.subtle.digest('SHA-256', enc.encode(b)),
  ]);
  const x = new Uint8Array(ha);
  const y = new Uint8Array(hb);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}
