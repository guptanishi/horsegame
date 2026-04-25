import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useHorseStore } from '../horseStore'

describe('horseStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('generates the full horse roster with colors and conditions', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0)

    const store = useHorseStore()
    store.generateHorses()

    expect(store.horses).toHaveLength(20)
    expect(store.horses[0]).toMatchObject({
      id: 1,
      name: 'Ada Lovelace',
      colorName: 'Red',
      condition: 1,
    })
    expect(store.horses[19]).toMatchObject({
      id: 20,
      name: 'Megan Gaiser',
      colorName: 'Lavender',
      condition: 1,
    })
  })

  it('selects the requested number of horses from the current roster', () => {
    const store = useHorseStore()
    store.generateHorses()

    const selected = store.selectRandomHorses(5)

    expect(selected).toHaveLength(5)
    expect(selected.every((horse) => store.horses.some((candidate) => candidate.id === horse.id))).toBe(
      true,
    )
  })
})
