#!/usr/bin/env node
// Push site URLs to IndexNow (Bing, Yandex, Seznam, Naver, Yep). Bing's index also feeds
// ChatGPT search, Copilot, DuckDuckGo and Yahoo. Google does not use IndexNow: for Google,
// submit the sitemap in Search Console.
//
// Run AFTER a deploy (the key file must be live first):
//   node scripts/indexnow.mjs                 # every URL in the live sitemap
//   node scripts/indexnow.mjs /vltd /tools    # only these paths
//
// The key is public by design: it is served at /<key>.txt to prove site ownership.

const HOST = "www.naviqbharat.com";
const KEY = "e1cb97a582fd60a8fb93163f059fb26b";
const ORIGIN = `https://${HOST}`;
const BATCH = 10000; // IndexNow limit per request

async function sitemapUrls() {
  const res = await fetch(`${ORIGIN}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

async function main() {
  const keyRes = await fetch(`${ORIGIN}/${KEY}.txt`);
  const keyBody = keyRes.ok ? (await keyRes.text()).trim() : "";
  if (keyBody !== KEY) {
    console.error(`Key file ${ORIGIN}/${KEY}.txt is not live yet (status ${keyRes.status}). Deploy first.`);
    process.exit(1);
  }

  const args = process.argv.slice(2);
  const urls = args.length ? args.map((p) => (p.startsWith("http") ? p : `${ORIGIN}${p}`)) : await sitemapUrls();
  console.log(`Submitting ${urls.length} URLs to IndexNow…`);

  for (let i = 0; i < urls.length; i += BATCH) {
    const urlList = urls.slice(i, i + BATCH);
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList }),
    });
    // 200 = accepted, 202 = accepted (key validation pending)
    console.log(`Batch ${i / BATCH + 1}: ${urlList.length} URLs → HTTP ${res.status} ${await res.text()}`);
    if (res.status >= 400) process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
