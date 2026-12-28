// Keeps Lamplight working offline. The newest version is used whenever there is a connection.
// Other apps on the same github.io address share this storage, so only touch caches named lamplight-.
const CACHE = 'lamplight-v1', BIBLE = 'lamplight-bible-v1';
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
const BOOKS = '1chronicles 1corinthians 1john 1kings 1peter 1samuel 1thessalonians 1timothy 2chronicles 2corinthians 2john 2kings 2peter 2samuel 2thessalonians 2timothy 3john acts amos colossians daniel deuteronomy ecclesiastes ephesians esther exodus ezekiel ezra galatians genesis habakkuk haggai hebrews hosea isaiah james jeremiah job joel john jonah joshua jude judges lamentations leviticus luke malachi mark matthew micah nahum nehemiah numbers obadiah philemon philippians proverbs psalms revelation romans ruth songofsolomon titus zechariah zephaniah'.split(' ').map(b => `bible/${b}.json`);
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('lamplight-') && k !== CACHE && k !== BIBLE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// The page asks for this shortly after it opens: save any books that aren't saved yet (about 4 MB in all).
self.addEventListener('message', e => {
  if (e.data === 'bible') e.waitUntil(caches.open(BIBLE).then(async c => {
    for (const b of BOOKS) if (!await c.match(b)) await c.add(b);
  }).catch(() => {}));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith((async () => {
    // The Bible text never changes, so a saved book is used straight away.
    const isBook = e.request.url.startsWith(self.registration.scope + 'bible/');
    const cache = await caches.open(isBook ? BIBLE : CACHE);
    if (isBook) { const hit = await cache.match(e.request); if (hit) return hit; }
    try {
      const res = await fetch(e.request);
      if (res.ok || res.type === 'opaque') e.waitUntil(cache.put(e.request, res.clone()).catch(() => {}));
      return res;
    } catch (err) {
      const hit = await cache.match(e.request) || (e.request.mode === 'navigate' && await cache.match('./'));
      if (hit) return hit;
      throw err;
    }
  })());
});
