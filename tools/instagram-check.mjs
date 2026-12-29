// SEVEN — quick check (runs inside GitHub Actions every 5 minutes): is there anything new on Instagram?
// Compares the latest Instagram posts with the posts already on the live website and
// tells the workflow whether to publish. Nothing new = nothing is published.
import { appendFileSync, readFileSync } from 'node:fs';

const say = (go, why) => {
  console.log(`${go ? 'Publishing' : 'Nothing to do'}: ${why}`);
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `go=${go}\n`);
  process.exit(0);
};
const token = process.env.INSTAGRAM_ACCESS_TOKEN;
if (process.env.QUICK_CHECK !== '1') say(true, 'normal publish.');
if (!token) say(false, 'Instagram is not connected yet (no INSTAGRAM_ACCESS_TOKEN secret).');

const settings = JSON.parse(readFileSync('content/settings.json', 'utf8'));
const max = Math.min(30, Math.max(1, Number(settings.instagramFeed?.maxPosts) || 12));
const site = process.env.SITE_URL || 'https://sevenonly.com';
const api = process.env.IG_API || 'https://graph.instagram.com';
try {
  const r = await fetch(`${api}/me/media?fields=id,media_type,media_url,thumbnail_url,permalink&limit=${max}&access_token=${encodeURIComponent(token)}`);
  const body = await r.json();
  if (!r.ok) throw new Error(body.error?.message || `HTTP ${r.status}`);
  const now = (body.data || []).filter((m) => m.permalink && (m.media_type === 'VIDEO' ? m.thumbnail_url : m.media_url)).map((m) => m.id);
  const live = await fetch(`${site}/content/instagram-feed.json?t=${Date.now()}`, { cache: 'no-store' }).then((x) => (x.ok ? x.json() : { posts: [] }));
  const old = (live.posts || []).map((p) => p.id);
  if (!now.length || now.join() === old.join()) say(false, 'no new Instagram post.');
  say(true, 'Instagram changed.');
} catch (err) {
  console.log(`::warning::Instagram check failed: ${err.message}`);
  say(false, 'could not read Instagram this time; trying again at the next check.');
}
