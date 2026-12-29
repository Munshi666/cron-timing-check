// Lists the records left by /api/tick: when each call arrived and who made it.
import { list } from '@vercel/blob';

export async function GET() {
  const ticks = [];
  let cursor;
  do {
    const page = await list({ prefix: 'ticks/', limit: 1000, cursor });
    for (const b of page.blobs) ticks.push({ name: b.pathname, stored: b.uploadedAt });
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  ticks.sort((a, b) => (a.name < b.name ? -1 : 1));
  return Response.json({ count: ticks.length, first: ticks[0] || null, last: ticks[ticks.length - 1] || null, ticks });
}
