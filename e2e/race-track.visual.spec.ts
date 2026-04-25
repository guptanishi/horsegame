import { test, expect } from '@playwright/test'

const deterministicRandomValues = [
  0.02, 0.18, 0.31, 0.44, 0.57, 0.63, 0.71, 0.86, 0.93, 0.11,
]

test.beforeEach(async ({ page }) => {
  await page.addInitScript((values: number[]) => {
    let index = 0

    Math.random = () => {
      const value = values[index % values.length]
      index += 1
      return value
    }
  }, deterministicRandomValues)
})

test('matches the running race track snapshot', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'GENERATE PROGRAM' }).click()
  await page.getByRole('button', { name: 'START / PAUSE' }).click()

  const raceTrack = page.locator('.race-area')

  await expect(raceTrack).toContainText('1st Lap 1200m')
  await expect(raceTrack).toHaveScreenshot('race-track-running.png', {
    animations: 'disabled',
    scale: 'css',
  })
})
