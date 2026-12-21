// Mock both APIs, run sync.mjs, assert the output shape.
import { readFileSync } from "node:fs";
import assert from "node:assert";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { mkdirSync } from "node:fs";

const SELF = import.meta.url; // resolve sync.mjs before chdir moves cwd

// sync.mjs writes to data/now.json relative to cwd — run in a temp dir
// so this never touches the real committed file.
const tmp = mkdtempSync(tmpdir() + "/sync-test-");
mkdirSync(tmp + "/data");
process.chdir(tmp);

process.env.HARDCOVER_TOKEN = "t";

const YEAR = new Date().getFullYear();

// Shape copied from a real /v1/graphql response, trimmed.
const hc = {
  data: { me: [{ user_books: [
    { status_id: 2, book: { title: "Harry Potter and the Philosopher's Stone",
        slug: "harry-potter-and-the-philosophers-stone",
        cached_image: { url: "https://assets.hardcover.app/book/1/hp.jpg", color: "#eed8ce" },
        cached_contributors: [{ author: { id: 80626, slug: "jk-rowling", name: "J.K. Rowling" },
          contribution: "Author", primary: true }] } },
    { status_id: 3, last_read_date: `${YEAR}-01-03`, book: { title: "The Hunger Games", slug: "the-hunger-games",
        cached_contributors: [{ author: { id: 155743, slug: "suzanne-collins",
          name: "Suzanne Collins" }, contribution: null }] } },
    { status_id: 3, last_read_date: `${YEAR}-01-01`, book: { title: "B3", slug: "b3", cached_contributors: [] } },
    { status_id: 3, last_read_date: `${YEAR}-01-02`, book: { title: "B2", slug: "b2", cached_image: null, cached_contributors: [] } },
    { status_id: 3, last_read_date: `${YEAR - 1}-12-31`, book: { title: "B4-should-be-cut", slug: "b4", cached_contributors: [] } },
    { status_id: 3, last_read_date: null, book: { title: "B5-undated-cut", slug: "b5", cached_contributors: [] } }
  ] }] }
};

const lichessProfile = {
  url: "https://lichess.org/@/JarJarAmidala",
  perfs: { blitz: { rating: 1183 }, rapid: { rating: 1462 } },
  count: { all: 3937, win: 1822 },
  playTime: { total: 1419033 }
};
// Two sessions last month, none this month -> exercises the quiet-month path.
const lichessActivity = [
  { interval: { start: Date.parse("2026-05-12"), end: Date.parse("2026-05-13") },
    games: { blitz: { win: 2, loss: 0, draw: 0 } } },
  { interval: { start: Date.parse("2026-05-09"), end: Date.parse("2026-05-10") },
    games: { blitz: { win: 4, loss: 6, draw: 0 } } }
];

globalThis.fetch = async (url, opts) => {
  if (String(url).includes("lichess.org/api/user") && String(url).endsWith("/activity")) {
    return { ok: true, status: 200, json: async () => lichessActivity };
  }
  if (String(url).includes("lichess.org")) {
    return { ok: true, status: 200, json: async () => lichessProfile };
  }
  if (String(url).includes("hardcover")) {
    assert.ok(opts.headers.authorization === "Bearer t", "hardcover auth header");
    return { ok: true, status: 200, json: async () => hc };
  }
  throw new Error(`unexpected request: ${url}`);
};

await import(new URL("./sync.mjs", SELF).href);

const out = JSON.parse(readFileSync("data/now.json", "utf8"));
assert.match(out.updated, /^\d{4}-\d{2}-\d{2}$/, "updated is a date");
assert.equal(out.reading.length, 4, "1 reading + 3 finished this year");
assert.equal(out.reading[0].title, "Harry Potter and the Philosopher's Stone");
assert.equal(out.reading[0].state, "reading");
assert.equal(out.reading[0].author, "J.K. Rowling", "real contributor shape");
assert.equal(out.reading[0].url, "https://hardcover.app/books/harry-potter-and-the-philosophers-stone");
assert.equal(out.reading[1].author, "Suzanne Collins", "finished book author");
assert.equal(out.reading[1].state, "finished");
assert.equal(out.reading[0].cover, "https://assets.hardcover.app/book/1/hp.jpg", "cover url");
assert.deepEqual(out.reading.slice(1).map(b => b.title), ["The Hunger Games", "B2", "B3"], "newest finish first");
assert.equal(out.reading[2].cover, "", "missing cover degrades to empty string");
assert.equal(out.reading[2].author, "", "empty contributors degrade to empty string");
assert.ok(!out.reading.some(b => b.title.includes("cut")), "last year's and undated books dropped");
assert.equal(out.chess.blitz, 1183, "blitz rating");
assert.equal(out.chess.games, 3937, "lifetime games");
assert.equal(out.chess.hours, 394, "play time in hours");
assert.equal(out.chess.playedThisMonth, 0, "no games this month");
assert.equal(out.chess.lastPlayed, "2026-05-13", "falls back to last played date");
console.log("PASS — all assertions");
