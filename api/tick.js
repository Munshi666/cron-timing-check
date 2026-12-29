// Called by Vercel's scheduler at 2, 17, 32 and 47 minutes past every hour (UTC).
// Each call leaves one small record: the time it arrived and who called.
import { put } from '@vercel/blob';

export async function GET(request) {
  const now = new Date().toISOString();
  const record = { time: now, agent: request.headers.get('user-agent') || '' };
  await put('ticks/' + now.replace(/[:.]/g, '-') + '.json', JSON.stringify(record), {
    access: 'private',
    addRandomSuffix: false,
    contentType: 'application/json',
  });
  return new Response('tick ' + now + '\n');
}
