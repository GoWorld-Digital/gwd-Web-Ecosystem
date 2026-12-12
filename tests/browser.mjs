import assert from 'node:assert/strict'
import { chromium } from '@playwright/test'
import chrome from '@sparticuz/chromium'

const baseURL=process.env.BASE_URL || 'http://127.0.0.1:3000'
const browser=await chromium.launch(process.platform==='linux'
  ? {args:chrome.args, executablePath:await chrome.executablePath()} : {})
try {
 const page=await browser.newPage({baseURL})
 page.setDefaultTimeout(6000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,200))})
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 for(const width of [1440,390,360,768,1024]){
  await page.setViewportSize({width,height:900})
  await page.emulateMedia({reducedMotion:width===1440?'no-preference':'reduce'})
  await page.goto('/')
  await page.waitForFunction(()=>document.querySelectorAll('.tile img').length===6 &&
   [...document.querySelectorAll('.tile img')].every(i=>i.naturalWidth>0))
  await page.waitForFunction(()=>document.querySelector('#sample').children.length)
  await page.locator('.stage').scrollIntoViewIfNeeded()
  assert(await page.locator('.tile').evaluateAll(items=>items.every(item=>getComputedStyle(item).opacity==='1')))
  if(process.env.CAPTURE)await page.screenshot({path:'/tmp/site'+width+'.png',fullPage:true})
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),String(width))
  await page.locator('#next').click()
  assert.match(await page.innerText('#name'),/02/)
  await page.keyboard.press('ArrowLeft')
  assert.match(await page.innerText('#name'),/01/)
  await page.click('#more')
  await page.keyboard.press('Escape')
  assert.equal(await page.locator('dialog').isVisible(),false)
  await page.click('#reel')
  await page.click('#advance')
  await page.keyboard.press('Escape')
  for(const b of await page.locator('.tabs button').all())await b.click()
  await page.waitForTimeout(100)
  console.log(width,await page.innerText('#description'))
  await page.goto('/market')
  await page.locator('article a').first().click()
  await page.waitForURL('**/area?produto=identidade')
  assert.match(await page.innerText('main'),/Kit de identidade/)
  await page.goto('/consultoria')
  await page.locator('.topic').last().click()
  await page.waitForFunction(()=>document.querySelector('#agent')?.selectedIndex===2)
  await page.click('#brief button')
  assert.match(await page.innerText('#plan'),/Simula uma compra/)
  const save=page.waitForEvent('download')
  await page.click('#plan button')
  assert.equal((await save).suggestedFilename(),'Plano-GWD.txt')
 }
 await page.goto('/en.html')
 assert.equal(await page.locator('article').count(),6)
 const catalog=await (await page.request.get('/api/v1/catalog')).json()
 assert.equal(catalog.items.length,3)
 assert(catalog.items.every(i=>i.status==='coming_soon'))
 assert.equal((await page.request.post('/api/v1/catalog')).status(),405)
 assert.equal((await (await page.request.get('/api/v1/health')).json()).status,'ok')
 assert.deepEqual(errors,[])
 console.log('PASS')
} finally {await browser.close()}
