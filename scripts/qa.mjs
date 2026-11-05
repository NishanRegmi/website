import { chromium } from "playwright-core";
import { mkdir } from "node:fs/promises";

const chrome =
  process.env.CHROME_PATH ??
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const base = process.env.BASE_URL ?? "http://localhost:3000";
const out = ".qa";

await mkdir(out, { recursive: true });
const browser = await chromium.launch({ executablePath: chrome, headless: true });
const errors = [];

async function prepare(page) {
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console: ${msg.text()}`);
  });
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  await page.waitForLoadState("networkidle");
  await page.evaluate(async () => {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    for (let y = 0; y < document.body.scrollHeight; y += 650) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 70));
    }
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
  });
  await page.waitForFunction(() => window.scrollY === 0);
  await page.waitForTimeout(1800);
}

const desktop = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await desktop.goto(base, { waitUntil: "networkidle" });
await prepare(desktop);
await desktop.screenshot({ path: `${out}/01-hero-light.png` });
for (const id of ["about", "research", "projects", "education", "skills", "publications", "experience", "certifications", "blog", "gallery", "contact"]) {
  const locator = desktop.locator(`#${id}`);
  if (await locator.count()) {
    await locator.scrollIntoViewIfNeeded();
    await desktop.evaluate(() => {
      const header = document.querySelector("header");
      if (header) header.style.visibility = "hidden";
    });
    await desktop.waitForTimeout(900);
    await locator.screenshot({ path: `${out}/section-${id}.png` });
  }
}
await desktop.evaluate(() => {
  const header = document.querySelector("header");
  if (header) header.style.visibility = "";
});
await desktop.screenshot({ path: `${out}/00-home-full.png`, fullPage: true });
await desktop.evaluate(() => {
  document.documentElement.style.scrollBehavior = "auto";
  window.scrollTo(0, document.body.scrollHeight);
  const header = document.querySelector("header");
  if (header) header.style.visibility = "hidden";
});
await desktop.waitForTimeout(900);
await desktop.locator("footer").screenshot({ path: `${out}/section-footer.png` });
await desktop.evaluate(() => {
  const header = document.querySelector("header");
  if (header) header.style.visibility = "";
  window.scrollTo(0, 0);
});

const darkPage = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await darkPage.addInitScript(() => localStorage.setItem("theme", "dark"));
await darkPage.goto(base, { waitUntil: "networkidle" });
await prepare(darkPage);
await darkPage.screenshot({ path: `${out}/02-hero-dark.png` });
await darkPage.locator("#research").screenshot({ path: `${out}/section-research-dark.png` });
await darkPage.locator("#contact").screenshot({ path: `${out}/section-contact-dark.png` });

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
await mobile.goto(base, { waitUntil: "networkidle" });
await prepare(mobile);
await mobile.screenshot({ path: `${out}/03-mobile-hero.png` });
await mobile.locator("#projects").screenshot({ path: `${out}/04-mobile-projects.png` });
await mobile.locator("#contact").screenshot({ path: `${out}/05-mobile-contact.png` });

const blog = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await blog.goto(`${base}/blog`, { waitUntil: "networkidle" });
await prepare(blog);
await blog.screenshot({ path: `${out}/06-blog-index.png` });

const post = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await post.goto(`${base}/blog/from-orbits-to-embeddings`, { waitUntil: "networkidle" });
await prepare(post);
await post.screenshot({ path: `${out}/07-blog-post.png` });

const research = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await research.goto(`${base}/research/galaxy-classification`, { waitUntil: "networkidle" });
await prepare(research);
await research.screenshot({ path: `${out}/08-research-page.png` });

const project = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await project.goto(`${base}/projects/galaxy-image-classification`, { waitUntil: "networkidle" });
await prepare(project);
await project.screenshot({ path: `${out}/09-project-page.png` });

const compact = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await compact.goto(base, { waitUntil: "networkidle" });
await prepare(compact);
await compact.screenshot({ path: `${out}/10-hero-1280.png` });

const laptop = await browser.newPage({ viewport: { width: 1024, height: 900 } });
await laptop.goto(base, { waitUntil: "networkidle" });
await prepare(laptop);
await laptop.screenshot({ path: `${out}/10b-hero-1024.png` });

const tablet = await browser.newPage({ viewport: { width: 820, height: 1180 } });
await tablet.goto(base, { waitUntil: "networkidle" });
await prepare(tablet);
await tablet.screenshot({ path: `${out}/11-hero-tablet.png` });

console.log(JSON.stringify({ errors }, null, 2));
await browser.close();
