import { test, expect, type Page } from '@playwright/test'

const deterministicRandomValues = [
  0.02, 0.18, 0.31, 0.44, 0.57, 0.63, 0.71, 0.86, 0.93, 0.11,
]
const acceleratedRoundDurationMs = 500

test.beforeEach(async ({ page }) => {
  await page.addInitScript(
    ({ values, roundDurationMs }) => {
      let index = 0

      Math.random = () => {
        const value = values[index % values.length]
        index += 1
        return value
      }

      const originalSetTimeout = window.setTimeout.bind(window)
      window.setTimeout = ((handler, timeout, ...args) => {
        const adjustedTimeout = timeout === 3000 ? roundDurationMs : timeout
        return originalSetTimeout(handler, adjustedTimeout, ...args)
      }) as typeof window.setTimeout
    },
    { values: deterministicRandomValues, roundDurationMs: acceleratedRoundDurationMs },
  )
})

function programColumn(page: Page) {
  return page.getByTestId('program-column')
}

function resultRound(page: Page, roundIndex: number) {
  return page.getByTestId('results-round').nth(roundIndex)
}

async function generateProgram(page: Page) {
  await page.goto('/')
  await page.getByTestId('generate-program-button').click()
}

async function completeRound(page: Page, roundIndex: number) {
  await page.getByTestId('start-pause-button').click()
  await expect(resultRound(page, roundIndex).getByTestId('result-pending-cell')).toHaveCount(0)
}

async function waitForElapsedTime(page: Page, milliseconds: number) {
  const startTime = await page.evaluate(() => performance.now())
  await page.waitForFunction(
    ([start, waitMs]) => performance.now() - start >= waitMs,
    [startTime, milliseconds],
  )
}

test.describe('gameplay flow', () => {
  test('generates a schedule and enables race controls', async ({ page }) => {
    await page.goto('/')

    const startPauseButton = page.getByTestId('start-pause-button')

    await expect(page.getByTestId('game-title')).toHaveText('Horse Racing')
    await expect(page.getByTestId('horse-list-row')).toHaveCount(20)
    await expect(page.getByTestId('program-empty-state')).toHaveText(
      'Generate program to see schedule.',
    )
    await expect(page.getByTestId('results-empty-state')).toHaveText('No results yet.')
    await expect(startPauseButton).toBeDisabled()

    await page.getByTestId('generate-program-button').click()

    await expect(page.getByTestId('program-round')).toHaveCount(6)
    await expect(programColumn(page)).toContainText('1ST Lap')
    await expect(programColumn(page)).toContainText('6TH Lap')
    await expect(startPauseButton).toBeEnabled()
  })

  test('pauses and resumes a round without recording early results', async ({ page }) => {
    await generateProgram(page)

    const generateButton = page.getByTestId('generate-program-button')
    const startPauseButton = page.getByTestId('start-pause-button')
    const firstRoundResults = resultRound(page, 0)

    await startPauseButton.click()
    await waitForElapsedTime(page, 50)
    await startPauseButton.click()

    await expect(generateButton).toBeEnabled()
    await expect(page.getByTestId('race-lap-label')).toHaveText('1st Lap 1200m')
    await waitForElapsedTime(page, acceleratedRoundDurationMs + 150)
    await expect(firstRoundResults.getByTestId('result-pending-cell')).toHaveCount(10)

    await startPauseButton.click()
    await expect(firstRoundResults.getByTestId('result-pending-cell')).toHaveCount(0)
    await expect(page.getByTestId('race-lap-label')).toHaveText('2nd Lap 1400m')
  })

  test('records results for all rounds and finishes the race', async ({ page }) => {
    await generateProgram(page)

    const expectedLapLabels = [
      '1st Lap 1200m',
      '2nd Lap 1400m',
      '3rd Lap 1600m',
      '4th Lap 1800m',
      '5th Lap 2000m',
      '6th Lap 2200m',
    ]

    for (const [index, expectedLapLabel] of expectedLapLabels.entries()) {
      await expect(page.getByTestId('race-lap-label')).toHaveText(expectedLapLabel)
      await completeRound(page, index)
    }

    await expect(page.getByTestId('result-pending-cell')).toHaveCount(0)
    await expect(page.getByTestId('race-lap-label')).toHaveText('Race Finished')
    await expect(page.getByTestId('start-pause-button')).toBeDisabled()
  })
})
