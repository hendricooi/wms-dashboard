import { chromium } from 'playwright'

const URL = 'http://localhost:5173' // change if Vite uses another port
const viewports = [
  { width: 1920, height: 1080 },
  { width: 1920, height: 950 },
  { width: 1366, height: 768 },
]

const browser = await chromium.launch()
for (const vp of viewports) {
  const page = await browser.newPage({ viewport: vp })
  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)

  const report = await page.evaluate(() => {
    const footer = document.querySelector('.dashboard-footer')
    const footerVisible = footer
      ? footer.getBoundingClientRect().bottom <= window.innerHeight
      : null

    const nameOf = (el) => {
      const cls = typeof el.className === 'object' ? el.className.baseVal : el.className
      return cls || el.tagName
    }

    const clipped = []
    document.querySelectorAll('.inventory-accuracy-card, .transaction-card, .pallet-card')
      .forEach((card) => {
        const cr = card.getBoundingClientRect()
        card.querySelectorAll('*').forEach((el) => {
          if (el.closest('.bin-items') && !el.matches('.bin-items')) return
          const er = el.getBoundingClientRect()
          if (er.width === 0 || er.height === 0) return
          const over = Math.max(er.bottom - cr.bottom, er.right - cr.right)
          if (over > 1) {
            clipped.push({
              card: nameOf(card),
              element: nameOf(el),
              overflowPx: Math.round(over),
            })
          }
        })
      })

    return { footerVisible, clippedCount: clipped.length, clipped: clipped.slice(0, 15) }
  })

  console.log(`\n${vp.width}x${vp.height}`, JSON.stringify(report, null, 2))
  await page.screenshot({ path: `layout-${vp.width}x${vp.height}.png` })
  await page.close()
}
await browser.close()
