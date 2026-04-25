import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Horse } from '@/types'
import { useRaceEngine } from '../useRaceEngine'

const horses: Horse[] = [
  {
    id: 1,
    name: 'Ada Lovelace',
    color: '#e63946',
    colorName: 'Red',
    condition: 100,
  },
  {
    id: 2,
    name: 'Grace Hopper',
    color: '#457b9d',
    colorName: 'Blue',
    condition: 50,
  },
  {
    id: 3,
    name: 'Joan Clarke',
    color: '#f4d03f',
    colorName: 'Yellow',
    condition: 1,
  },
]

describe('useRaceEngine', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('orders horses by finish time when randomness is fixed', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0)

    const { getFinishOrder } = useRaceEngine()

    expect(getFinishOrder(horses, 1200)).toEqual([1, 2, 3])
  })
})
