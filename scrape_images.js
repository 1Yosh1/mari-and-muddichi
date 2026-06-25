/* eslint-disable */
const puppeteer = require('puppeteer-core');
const chromium = require('@sparticuz/chromium');

async function scrape() {
  let executablePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  
  const browser = await puppeteer.launch({
    executablePath,
    headless: 'new',
  });
  
  const page = await browser.newPage();
  await page.goto('https://maps.app.goo.gl/Tvxd8ZctsN5naR2d6?g_st=ic', { waitUntil: 'networkidle2' });
  
  const images = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('button[aria-label*="Photo"] img, img'))
      .map(img => img.src)
      .filter(src => src.includes('googleusercontent.com') && src.includes('p/AF1Qip'));
  });
  
  console.log(JSON.stringify(images, null, 2));
  await browser.close();
}

scrape().catch(console.error);
