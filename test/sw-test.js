const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  const p = await b.newPage(); const U = process.env.BASE || 'http://127.0.0.1:8091/';
  const fs = require('fs');
  const FULL = (fs.readFileSync(process.env.CODES || '/workspace/private/maths-studio-unlock-codes.txt', 'utf8').match(/^F\d\d\. (\S+)/m) || [])[1];
  await p.goto(U); await p.waitForSelector('#access-code'); await p.type('#access-code', FULL); await p.click('#access-gate button[type=submit]');
  await p.waitForFunction('window.__ready');
  await p.evaluate(`navigator.serviceWorker.ready`); await new Promise(r => setTimeout(r, 5000));
  await p.reload(); await p.waitForFunction('window.__ready'); // SW now controls the page
  await p.setOfflineMode(true);
  await p.reload(); await p.waitForFunction('window.__ready', { timeout: 20000 });
  console.log('OFFLINE still unlocked:', await p.evaluate(`Access.level + ' | gate: ' + !!document.querySelector('#access-gate')`));
  console.log('OFFLINE reload OK:', await p.evaluate(`closeModal(); go('calc'); document.querySelector('.calc input').value='2^10'; document.querySelector('.calc input').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'})); document.querySelector('.calc .res').textContent + ' | questions ' + S.allQuestions.length`));
  await b.close();
})().catch(e => { console.log('SW test fail', e.message); process.exit(1); });
