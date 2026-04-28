/**
 * Scrapes publicly visible past events from:
 * https://luma.com/Team1Philippines?period=past
 *
 * Output: events.json (repo root)
 *
 * Usage:
 *   node scripts/scrape-luma-past-events.js
 */

const fs = require("fs/promises");
const path = require("path");
const puppeteer = require("puppeteer");

const TARGET_URL = "https://luma.com/Team1Philippines?period=past";
const OUTPUT_FILE = path.resolve(process.cwd(), "events.json");

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function resolveBrowserExecutable() {
  const candidates = [
    process.env.PUPPETEER_EXECUTABLE_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ].filter(Boolean);

  for (const candidate of candidates) {
    try {
      // eslint-disable-next-line no-sync
      require("fs").accessSync(candidate);
      return candidate;
    } catch {
      // continue to next candidate
    }
  }

  return null;
}

async function autoScroll(page, options = {}) {
  const {
    step = 950,
    minDelay = 700,
    maxDelay = 1400,
    stableRoundsTarget = 4,
    maxRounds = 70,
  } = options;

  let prevHeight = 0;
  let stableRounds = 0;

  for (let i = 0; i < maxRounds; i++) {
    const currentHeight = await page.evaluate(() => document.body.scrollHeight);

    await page.evaluate((scrollStep) => window.scrollBy(0, scrollStep), step);
    const jitter = Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;
    await sleep(jitter);

    const nextHeight = await page.evaluate(() => document.body.scrollHeight);
    if (nextHeight === currentHeight && currentHeight === prevHeight) {
      stableRounds += 1;
    } else {
      stableRounds = 0;
    }
    prevHeight = nextHeight;

    if (stableRounds >= stableRoundsTarget) break;
  }
}

async function clickLoadMoreIfPresent(page, maxClicks = 10) {
  for (let i = 0; i < maxClicks; i++) {
    const clicked = await page.evaluate(() => {
      const candidates = Array.from(document.querySelectorAll("button, a[role='button'], a"));
      const target = candidates.find((el) => {
        const text = (el.textContent || "").trim().toLowerCase();
        return (
          text.includes("load more") ||
          text.includes("show more") ||
          text.includes("see more") ||
          text.includes("more events")
        );
      });

      if (!target) return false;
      target.click();
      return true;
    });

    if (!clicked) break;
    await sleep(1200);
  }
}

async function extractEvents(page) {
  return page.evaluate(() => {
    const cardAnchors = Array.from(document.querySelectorAll("a[href]")).filter((a) => {
      const href = a.getAttribute("href") || "";
      return href.includes("luma.com") || href.startsWith("/");
    });

    function cleanText(text) {
      return (text || "").replace(/\s+/g, " ").trim();
    }

    function toAbsoluteUrl(href) {
      try {
        return new URL(href, location.origin).toString();
      } catch {
        return null;
      }
    }

    function likelyEventUrl(url) {
      return /^https?:\/\/luma\.com\/(?!Team1Philippines(?:\?|$))[^/?#]+/i.test(url || "");
    }

    function parseDateFromText(text) {
      const datePatterns = [
        /\b(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun),?\s+[A-Za-z]{3,9}\s+\d{1,2}(?:,\s*\d{4})?/i,
        /\b[A-Za-z]{3,9}\s+\d{1,2}(?:,\s*\d{4})?/i,
        /\b\d{1,2}\/\d{1,2}(?:\/\d{2,4})?\b/,
        /\b\d{1,2}\s+[A-Za-z]{3,9}\s+\d{4}\b/i,
      ];
      for (const rx of datePatterns) {
        const m = text.match(rx);
        if (m) return m[0].trim();
      }
      return null;
    }

    function parseLocationFromText(text) {
      const candidatePatterns = [
        /\b(?:at|in)\s+([A-Z][^|•\n]{2,80})/i,
        /\b(online|virtual|zoom|google meet|manila|philippines)\b/i,
      ];
      for (const rx of candidatePatterns) {
        const m = text.match(rx);
        if (m) return cleanText(m[1] || m[0]);
      }
      return null;
    }

    const seen = new Set();
    const events = [];

    for (const anchor of cardAnchors) {
      const href = anchor.getAttribute("href");
      const url = toAbsoluteUrl(href);
      if (!url || !likelyEventUrl(url) || seen.has(url)) continue;

      const card = anchor.closest("article, li, [class*='event'], [data-testid*='event'], div") || anchor;
      const text = cleanText([anchor.textContent, card?.textContent].filter(Boolean).join(" "));

      const heading = card.querySelector("h1, h2, h3, h4, [class*='title'], strong");
      const title = cleanText(heading?.textContent || anchor.textContent || "");
      if (!title) continue;

      const date = parseDateFromText(text);
      const location = parseLocationFromText(text);

      events.push({
        title,
        date: date || null,
        location: location || null,
        link: url,
      });
      seen.add(url);
    }

    return events;
  });
}

async function run() {
  let browser;
  const apiCandidates = new Set();
  const apiEventMap = new Map();

  try {
    const executablePath = resolveBrowserExecutable();
    browser = await puppeteer.launch({
      headless: true,
      defaultViewport: { width: 1440, height: 2200 },
      executablePath: executablePath || undefined,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage();

    // Bonus: capture likely API endpoints for a more efficient non-browser approach.
    page.on("response", async (response) => {
      try {
        const url = response.url();
        const contentType = (response.headers()["content-type"] || "").toLowerCase();
        if (contentType.includes("application/json") && /api|graphql|event|calendar|luma/i.test(url)) {
          apiCandidates.add(url);
        }

        // Prefer extracting from public get-items API responses for accuracy.
        if (url.includes("api2.luma.com/calendar/get-items") && url.includes("period=past")) {
          const payload = await response.json();
          const entries = Array.isArray(payload?.entries) ? payload.entries : [];

          for (const entry of entries) {
            const event = entry?.event;
            if (!event) continue;

            const link = event.url ? `https://luma.com/${event.url}` : null;
            if (!link) continue;

            const startAt = event.start_at ? new Date(event.start_at) : null;
            const date = startAt && !Number.isNaN(startAt.getTime())
              ? startAt.toISOString()
              : null;

            const addressInfo = event.geo_address_info || {};
            let location = null;
            if (event.location_type === "online") {
              location = "Online";
            } else if (addressInfo.address || addressInfo.city_state || addressInfo.city) {
              location = [addressInfo.address, addressInfo.city_state || addressInfo.city]
                .filter(Boolean)
                .join(", ");
            }

            apiEventMap.set(link, {
              title: event.name || null,
              date,
              location: location || null,
              image: event.cover_url || null,
              link,
            });
          }
        }
      } catch {
        // ignore non-fatal parsing errors
      }
    });

    await page.goto(TARGET_URL, { waitUntil: "networkidle2", timeout: 60000 });
    await page.waitForFunction(() => document.readyState === "complete", { timeout: 20000 });
    await sleep(1200);

    await clickLoadMoreIfPresent(page, 10);
    await autoScroll(page);
    await clickLoadMoreIfPresent(page, 10);
    await autoScroll(page, { maxRounds: 40, stableRoundsTarget: 3 });

    const events = apiEventMap.size > 0
      ? Array.from(apiEventMap.values())
      : await extractEvents(page);
    const normalized = events.map((event) => ({
      title: event.title ?? null,
      date: event.date ?? null,
      location: event.location ?? null,
      image: event.image ?? null,
      link: event.link,
    }));

    await fs.writeFile(OUTPUT_FILE, JSON.stringify(normalized, null, 2), "utf8");

    console.log(`Saved ${normalized.length} events to ${OUTPUT_FILE}`);

    if (apiCandidates.size > 0) {
      console.log("\nPotential API endpoints detected (can be faster than Puppeteer):");
      for (const endpoint of Array.from(apiCandidates).slice(0, 12)) {
        console.log(`- ${endpoint}`);
      }
    }
  } catch (error) {
    console.error("Scrape failed:", error);
    process.exitCode = 1;
  } finally {
    if (browser) await browser.close();
  }
}

run();
