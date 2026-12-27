import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  // The runtime is local. Block optional CDN styling and diagrams in this test.
  await page.route(/^https?:/, route => route.abort())
  await page.goto(new URL('../../index.html', import.meta.url).href)
  const goal = page.locator('#goalInput')
  await goal.fill('Test a manual handoff')
  await page.locator('#decomposeBtn').evaluate(el => el.click())
  const fixture = JSON.parse(readFileSync(new URL('../../examples/run-record.json', import.meta.url)))
  fixture.tasks[0].title = '<em>Review</em>'
  await page.evaluate(record => {
    if (!window.AgentFlowRuntime.importRunRecord(record)) throw Error('fixture rejected')
  }, fixture)
  assert.equal(await page.locator('#flowView em').count(), 0)
  const snapshot = () => page.evaluate(() => window.AgentFlowRuntime.createRunRecord())
  const before = await snapshot()
  assert.equal(before.outputs[0].executionMode, 'demo')
  page.on('dialog', d => d.accept())
  await page.locator('#importJsonInput').setInputFiles({
    name: 'unknown.json', mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({ ...fixture, schemaVersion: 'unsupported', goal: 'discard' }))
  })
  await page.waitForFunction(() => window.AgentFlowState.logs.some(x => x.action === 'run.import_failed'))
  await page.reload()
  const after = await snapshot()
  for (const key of ['runId', 'goal', 'tasks', 'outputs']) assert.deepEqual(after[key], before[key])
  assert.deepEqual(errors, [])
  console.log('PASS Chromium import rejection and persistence across reload')
} finally {
  await browser.close()
}
