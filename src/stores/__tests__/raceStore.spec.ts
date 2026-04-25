import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Horse, RaceRound } from '@/types'
import { useHorseStore } from '../horseStore'
import { useRaceStore } from '../raceStore'

const roundHorses: Horse[] = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  name: `Horse ${index + 1}`,
  color: '#e63946',
  colorName: 'Red',
  condition: 80 - index,
}))

const sampleRound: RaceRound = {
  roundNumber: 1,
  distance: 1200,
  horses: roundHorses,
  results: [],
}

describe('raceStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('generates the full schedule and resets progress state', () => {
    const horseStore = useHorseStore()
    horseStore.horses = roundHorses
    vi.spyOn(horseStore, 'selectRandomHorses').mockReturnValue(roundHorses)

    const store = useRaceStore()
    store.currentRoundIndex = 4
    store.status = 'running'
    store.results = [sampleRound]

    store.generateSchedule()

    expect(store.schedule).toHaveLength(6)
    expect(store.schedule.map((round) => round.distance)).toEqual([1200, 1400, 1600, 1800, 2000, 2200])
    expect(store.results).toEqual([])
    expect(store.currentRoundIndex).toBe(0)
    expect(store.status).toBe('idle')
    expect(store.currentRound?.roundNumber).toBe(1)
  })

  it('records ordered results and marks the race finished at the end', () => {
    const store = useRaceStore()
    store.schedule = [sampleRound]
    store.currentRoundIndex = 0

    store.recordResult(sampleRound, [2, 1, 3, 4, 5, 6, 7, 8, 9, 10])

    expect(store.results).toHaveLength(1)
    expect(store.results[0]?.results.map((horse) => horse.id)).toEqual([2, 1, 3, 4, 5, 6, 7, 8, 9, 10])

    store.advanceRound()

    expect(store.status).toBe('finished')
    expect(store.isFinished).toBe(true)
  })

  it('updates the explicit race status', () => {
    const store = useRaceStore()

    store.setStatus('paused')

    expect(store.status).toBe('paused')
  })
})
