import { chromium } from "playwright-core";
import { mkdir } from "node:fs/promises";

const chrome =
  process.env.CHROME_PATH ??
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const base = process.env.BASE_URL ?? "http://localhost:3000";
const out = ".qa";

await mkdir(out, { recursive: true });
const browser = await chromium.launch({ executablePath: chrome, headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
const checks = [];

page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(`console: ${msg.text()}`);
});
page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));

function check(name, condition, detail = "") {
  checks.push({ name, pass: Boolean(condition), detail });
  if (!condition) console.log(`FAIL: ${name} ${detail}`);
}

await page.goto(base, { waitUntil: "networkidle" });
await page.waitForTimeout(1800);

const a11y = await page.evaluate(() => {
  const images = [...document.querySelectorAll("img")].filter(
    (image) => !image.hasAttribute("alt")
  ).length;
  const buttons = [...document.querySelectorAll("button")].filter(
    (button) =>
      !button.textContent?.trim() &&
      !button.getAttribute("aria-label") &&
      !button.getAttribute("title")
  ).length;
  const links = [...document.querySelectorAll("a")].filter(
    (link) =>
      !link.textContent?.trim() && !link.getAttribute("aria-label")
  ).length;
  const ids = [...document.querySelectorAll("[id]")].map((element) => element.id);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
  return {
    images,
    buttons,
    links,
    duplicateIds: [...new Set(duplicateIds)],
    h1: document.querySelectorAll("h1").length,
    lang: document.documentElement.lang,
  };
});
check("all images have alt text", a11y.images === 0, String(a11y.images));
check("all buttons have accessible names", a11y.buttons === 0, String(a11y.buttons));
check("all links have accessible names", a11y.links === 0, String(a11y.links));
check("no duplicate ids", a11y.duplicateIds.length === 0, a11y.duplicateIds.join(", "));
check("exactly one h1 on home", a11y.h1 === 1, String(a11y.h1));
check("document language is set", a11y.lang === "en", a11y.lang);

// Theme toggle
await page.getByRole("button", { name: "Switch to dark mode" }).click();
await page.waitForTimeout(500);
check(
  "theme toggle adds .dark",
  await page.evaluate(() => document.documentElement.classList.contains("dark"))
);
check(
  "theme toggle persists",
  (await page.evaluate(() => localStorage.getItem("theme"))) === "dark"
);
await page.screenshot({ path: `${out}/f-theme-dark.png` });
await page.getByRole("button", { name: "Switch to light mode" }).click();
await page.waitForTimeout(300);
check(
  "theme toggle returns to light",
  !(await page.evaluate(() => document.documentElement.classList.contains("dark")))
);

// Project filter
const projectGroup = page.getByRole("group", { name: "Filter projects by category" });
await projectGroup.getByRole("button", { name: /AI Agents/ }).click();
await page.waitForTimeout(700);
check(
  "project filter shows one AI Agents project",
  (await page.getByText("Showing 01 of 04 projects").count()) === 1
);
check(
  "project filter leaves one case-study link",
  (await page.locator('a[aria-label^="View case study:"]').count()) === 1
);
await projectGroup.getByRole("button", { name: /^All/ }).click();
await page.waitForTimeout(700);
check(
  "project filter reset shows four projects",
  (await page.locator('a[aria-label^="View case study:"]').count()) === 4
);

// Gallery filter + lightbox
const galleryGroup = page.getByRole("group", { name: "Filter gallery by category" });
await galleryGroup.getByRole("button", { name: "Workshops" }).click();
await page.waitForTimeout(700);
const workshopFrames = await page.getByText(/frames$/).textContent();
check("gallery Workshops filter updates count", workshopFrames?.trim().startsWith("0"), workshopFrames ?? "");
const visibleFrames = await page.locator('button[aria-label^="Open image:"]').count();
check("gallery Workshops filter shows frames", visibleFrames > 0, String(visibleFrames));
await page.locator('button[aria-label^="Open image:"]').first().click();
await page.waitForTimeout(500);
check("lightbox opens", (await page.getByRole("dialog").count()) === 1);
await page.screenshot({ path: `${out}/f-lightbox.png` });
await page.keyboard.press("Escape");
await page.waitForTimeout(500);
check("lightbox closes on Escape", (await page.getByRole("dialog").count()) === 0);
await galleryGroup.getByRole("button", { name: "All" }).click();
await page.waitForTimeout(700);

// Contact validation
await page.locator("#contact").scrollIntoViewIfNeeded();
await page.waitForTimeout(800);
await page.getByRole("button", { name: "Send message" }).click();
await page.waitForTimeout(400);
check(
  "contact validation shows name error",
  (await page.getByText("Please share your name.").count()) === 1
);
check(
  "contact validation shows email error",
  (await page.getByText("Please add an email address.").count()) === 1
);
check(
  "contact validation shows message length error",
  (await page.getByText(/at least 20 characters/).count()) === 1
);
const nameInvalid = await page.locator("#name").getAttribute("aria-invalid");
check("contact name marked aria-invalid", nameInvalid === "true", String(nameInvalid));
await page.screenshot({ path: `${out}/f-form-errors.png` });
await page.fill("#name", "Ada Lovelace");
await page.fill("#email", "not-an-email");
await page.fill("#subject", "Research conversation");
await page.fill("#message", "Short note");
await page.getByRole("button", { name: "Send message" }).click();
await page.waitForTimeout(400);
check(
  "contact validates email format",
  (await page.getByText(/doesn't look quite right/).count()) === 1
);
check(
  "contact validates message length after typing",
  (await page.getByText(/at least 20 characters/).count()) === 1
);

// Nav anchor
await page.evaluate(() => {
  document.documentElement.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
});
await page.waitForFunction(() => window.scrollY === 0);
await page.waitForTimeout(400);
await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "About" }).click();
await page.waitForTimeout(1200);
const aboutPosition = await page.evaluate(() => {
  const about = document.getElementById("about");
  return about ? Math.round(about.getBoundingClientRect().top) : null;
});
check("About anchor scrolls into view", aboutPosition !== null && aboutPosition < 120, String(aboutPosition));

// Blog search + category
await page.goto(`${base}/blog`, { waitUntil: "networkidle" });
await page.waitForTimeout(1400);
await page.getByRole("searchbox", { name: "Search blog posts" }).fill("transformer");
await page.waitForTimeout(700);
const searchCount = await page.getByText(/of 0?5 essays$/).textContent();
check("blog search returns a subset", searchCount?.trim().startsWith("01") || searchCount?.trim().startsWith("02"), searchCount ?? "");
await page.getByRole("button", { name: "Clear search" }).click();
await page.waitForTimeout(400);
check("blog search clears", (await page.getByRole("searchbox", { name: "Search blog posts" }).inputValue()) === "");
await page.getByRole("group", { name: "Filter posts by category" }).getByRole("button", { name: "Computer Vision" }).click();
await page.waitForTimeout(700);
const categoryCount = await page.getByText(/of 0?5 essays$/).textContent();
check("blog category filter updates results", categoryCount?.trim().startsWith("01"), categoryCount ?? "");

// No-results state
await page.getByRole("searchbox", { name: "Search blog posts" }).fill("zzzz-no-match");
await page.waitForTimeout(500);
check("blog empty state appears", (await page.getByText("No notes found.").count()) === 1);
await page.getByRole("button", { name: "Reset filters" }).click();
await page.waitForTimeout(500);
check("blog reset restores all essays", (await page.getByText("05 of 05 essays").count()) === 1);

// CV + 404 + favicon
const cv = await page.request.get(`${base}/nishan-regmi-cv.pdf`);
check("CV PDF responds 200", cv.status() === 200, String(cv.status()));
check(
  "CV PDF content type",
  (cv.headers()["content-type"] ?? "").includes("pdf"),
  cv.headers()["content-type"] ?? ""
);
const notFound = await page.request.get(`${base}/this-page-does-not-exist`);
check("unknown route returns 404", notFound.status() === 404, String(notFound.status()));

// Mobile menu
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mobile.goto(base, { waitUntil: "networkidle" });
await mobile.waitForTimeout(1500);
await mobile.getByRole("button", { name: "Open menu" }).click();
await mobile.waitForTimeout(600);
check("mobile menu opens", (await mobile.locator("#mobile-navigation").count()) === 1);
check(
  "mobile menu locks body scroll",
  (await mobile.evaluate(() => document.body.style.overflow)) === "hidden"
);
await mobile.screenshot({ path: `${out}/f-mobile-menu.png` });
await mobile.keyboard.press("Escape");
await mobile.waitForTimeout(500);
check("mobile menu closes on Escape", (await mobile.locator("#mobile-navigation").count()) === 0);
check(
  "mobile menu restores body scroll",
  (await mobile.evaluate(() => document.body.style.overflow)) === ""
);

// 320px narrow sanity
const narrow = await browser.newPage({ viewport: { width: 320, height: 700 } });
await narrow.goto(base, { waitUntil: "networkidle" });
await narrow.waitForTimeout(1500);
const overflow = await narrow.evaluate(
  () => document.documentElement.scrollWidth - document.documentElement.clientWidth
);
check("no horizontal overflow at 320px", overflow <= 1, String(overflow));
await narrow.screenshot({ path: `${out}/f-narrow.png` });

const failed = checks.filter((item) => !item.pass);
console.log(
  JSON.stringify(
    {
      total: checks.length,
      passed: checks.length - failed.length,
      failed,
      errors,
    },
    null,
    2
  )
);

await browser.close();
