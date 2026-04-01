import { chromium } from "playwright";

const baseUrl = "http://127.0.0.1:8001/goit_hw_03";
const outputDir = "screenshots";

const queries = [
  {
    file: "p1_1.png",
    sql: "SELECT * FROM products;"
  },
  {
    file: "p1_2.png",
    sql: "SELECT name, phone FROM shippers;"
  },
  {
    file: "p2.png",
    sql: `SELECT
    AVG(price) AS average_price,
    MAX(price) AS max_price,
    MIN(price) AS min_price
FROM products;`
  },
  {
    file: "p3.png",
    sql: `SELECT DISTINCT category_id, price
FROM products
ORDER BY price DESC
LIMIT 10;`
  },
  {
    file: "p4.png",
    sql: `SELECT COUNT(*) AS products_count
FROM products
WHERE price BETWEEN 20 AND 100;`
  },
  {
    file: "p5.png",
    sql: `SELECT
    supplier_id,
    COUNT(*) AS products_count,
    AVG(price) AS average_price
FROM products
GROUP BY supplier_id
ORDER BY supplier_id;`
  }
];

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1600, height: 1400 },
  deviceScaleFactor: 1.5
});

for (const query of queries) {
  const page = await context.newPage();
  const url = `${baseUrl}?sql=${encodeURIComponent(query.sql)}`;

  await page.goto(url, { waitUntil: "networkidle" });
  await page.locator("section.content").waitFor();
  await page.addStyleTag({
    content: `
      body { font-size: 16px; }
      section.content { padding: 24px; }
      .CodeMirror { border: 1px solid #bbb; }
      table.rows-and-columns { font-size: 15px; }
    `
  });

  const content = page.locator("section.content");
  await content.screenshot({ path: `${outputDir}/${query.file}` });
  await page.close();
}

await browser.close();
