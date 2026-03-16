const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  const logStream = fs.createWriteStream('app_errors.txt', { flags: 'a' });

  page.on('console', msg => logStream.write(`[CONSOLE] ${msg.type()}: ${msg.text()}\n`));
  page.on('pageerror', error => logStream.write(`[ERROR] ${error.message}\n`));

  try {
    await page.goto('http://localhost:5173/virtual-home', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000); // wait for dynamic rendering
  } catch (err) {
    logStream.write(`[FATAL] Failed to load page: ${err}\n`);
  } finally {
    logStream.end();
    await browser.close();
  }
})();
