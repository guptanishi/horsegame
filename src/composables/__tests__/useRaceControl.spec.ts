import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { Horse, RaceRound } from '@/types'
import { useHorseStore } from '@/stores/horseStore'
import { useRaceStore } from '@/stores/raceStore'

const { getFinishOrderMock } = vi.hoisted(() => ({
  getFinishOrderMock: vi.fn<(horses: Horse[], distance: number) => number[]>(),
}))

vi.mock('../useRaceEngine', () => ({
  useRaceEngine: () => ({
    getFinishOrder: getFinishOrderMock,
  }),
}))

import { ROUND_DURATION_MS, useRaceControl } from '../useRaceControl'

const horses: Horse[] = [
  {
    id: 1,
    name: 'Ada Lovelace',
    color: '#e63946',
    colorName: 'Red',
    condition: 88,
  },
  {
    id: 2,
    name: 'Grace Hopper',
    color: '#457b9d',
    colorName: 'Blue',
    condition: 92,
  },
]

const round: RaceRound = {
  roundNumber: 1,
  distance: 1200,
  horses,
  results: [],
}

describe('useRaceControl', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.useFakeTimers()
    getFinishOrderMock.mockReset()
    getFinishOrderMock.mockReturnValue([2, 1])
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('delegates program generation to the horse and race stores', () => {
    const horseStore = useHorseStore()
    const raceStore = useRaceStore()
    const generateHorsesSpy = vi.spyOn(horseStore, 'generateHorses')
    const generateScheduleSpy = vi.spyOn(raceStore, 'generateSchedule')
    const { finishPositions, handleGenerate } = useRaceControl()

    handleGenerate()

    expect(generateHorsesSpy).toHaveBeenCalledTimes(1)
    expect(generateScheduleSpy).toHaveBeenCalledTimes(1)
    expect(finishPositions.value).toEqual({})
  })

  it('starts a round, exposes finish positions, and finalizes results after the timer', () => {
    const raceStore = useRaceStore()
    raceStore.schedule = [round]
    raceStore.status = 'idle'

    const { finishPositions, handleStartPause } = useRaceControl()

    handleStartPause()

    expect(getFinishOrderMock).toHaveBeenCalledWith(horses, 1200)
    expect(raceStore.status).toBe('running')
    expect(finishPositions.value).toEqual({ 1: 2, 2: 1 })

    vi.advanceTimersByTime(ROUND_DURATION_MS)

    expect(raceStore.results).toHaveLength(1)
    expect(raceStore.results[0]?.results.map((horse) => horse.id)).toEqual([2, 1])
    expect(raceStore.status).toBe('finished')
    expect(finishPositions.value).toEqual({})
  })

  it('pauses a running round and clears the pending timer', () => {
    const raceStore = useRaceStore()
    raceStore.schedule = [round]

    const { handleStartPause } = useRaceControl()

    handleStartPause()
    handleStartPause()
    vi.advanceTimersByTime(ROUND_DURATION_MS)

    expect(raceStore.status).toBe('paused')
    expect(raceStore.results).toHaveLength(0)
  })

  it('does nothing when there is no schedule to run', () => {
    const raceStore = useRaceStore()
    const { handleStartPause } = useRaceControl()

    handleStartPause()

    expect(raceStore.status).toBe('idle')
    expect(getFinishOrderMock).not.toHaveBeenCalled()
  })
})
