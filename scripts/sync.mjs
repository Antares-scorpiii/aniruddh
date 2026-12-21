// Writes data/now.json from Hardcover and Lichess.
// Run weekly by sync.yml.
import { writeFileSync } from "node:fs";

const { HARDCOVER_TOKEN } = process.env;
const LICHESS_USER = "JarJarAmidala";

async function hardcover() {
  // status_id: 1 want, 2 reading, 3 read, 5 DNF. Query depth is capped at 3.
  const query = `{
    me {
      user_books(
        where: { status_id: { _in: [2, 3] } }
        order_by: { updated_at: desc }
        limit: 100
      ) {
        status_id
        last_read_date
        book { title slug cached_image cached_contributors }
      }
    }
  }`;

  const res = await fetch("https://api.hardcover.app/v1/graphql", {
    method: "POST",
    headers: {
      authorization: `Bearer ${HARDCOVER_TOKEN}`,
      "content-type": "application/json"
    },
    body: JSON.stringify({ query })
  });
  if (!res.ok) throw new Error(`Hardcover HTTP ${res.status}: ${await res.text()}`);

  const json = await res.json();
  if (json.errors) throw new Error(`Hardcover: ${JSON.stringify(json.errors)}`);

  const rows = json.data?.me?.[0]?.user_books;
  if (!rows) throw new Error(`Hardcover: unexpected shape ${JSON.stringify(json.data)}`);

  const books = rows.map((r) => ({
    title: r.book.title,
    author: author(r.book.cached_contributors),
    url: `https://hardcover.app/books/${r.book.slug}`,
    cover: r.book.cached_image?.url ?? "",
    state: r.status_id === 2 ? "reading" : "finished",
    finished: r.status_id === 3 ? r.last_read_date ?? "" : ""
  }));

  // Finished means finished this year, newest first. No finish date, not shown.
  const year = String(new Date().getFullYear());
  return [
    ...books.filter((b) => b.state === "reading"),
    ...books.filter((b) => b.finished.startsWith(year))
      .sort((a, b) => b.finished.localeCompare(a.finished))
  ];
}

// A book can have no contributors; everything else in here is always present.
function author(c) {
  return c?.[0]?.author?.name ?? "";
}

async function lichess() {
  const profile = await fetch(`https://lichess.org/api/user/${LICHESS_USER}`);
  if (!profile.ok) throw new Error(`Lichess HTTP ${profile.status}`);
  const p = await profile.json();

  // Daily sessions, newest first. Empty for long stretches — that's the point.
  const feed = await fetch(`https://lichess.org/api/user/${LICHESS_USER}/activity`);
  if (!feed.ok) throw new Error(`Lichess activity HTTP ${feed.status}`);
  const days = await feed.json();

  let played = 0;
  let lastPlayed = "";
  for (const day of days) {
    const games = Object.values(day.games ?? {});
    if (!games.length) continue;
    const n = games.reduce((s, g) => s + g.win + g.loss + g.draw, 0);
    const date = new Date(day.interval.end).toISOString().slice(0, 10);
    if (!lastPlayed) lastPlayed = date;
    if (date.slice(0, 7) === new Date().toISOString().slice(0, 7)) played += n;
  }

  return {
    url: p.url,
    blitz: p.perfs.blitz.rating,
    rapid: p.perfs.rapid.rating,
    games: p.count.all,
    wins: p.count.win,
    hours: Math.round(p.playTime.total / 3600),
    playedThisMonth: played,
    lastPlayed
  };
}

// Both resolve before anything is written, so a failure leaves the last good file.
const [reading, chess] = await Promise.all([hardcover(), lichess()]);

writeFileSync("data/now.json", JSON.stringify({
  updated: new Date().toISOString().slice(0, 10),
  reading,
  chess
}, null, 2) + "\n");

console.log(`${reading.length} books, ${chess.playedThisMonth} games this month`);
