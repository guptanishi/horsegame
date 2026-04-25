import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import type { Horse, RaceRound } from '@/types'
import ProgramResultsPanel from '../ProgramResultsPanel.vue'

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

const scheduledRound: RaceRound = {
  roundNumber: 1,
  distance: 1200,
  horses,
  results: [],
}

const schedule: RaceRound[] = [scheduledRound]

const results: RaceRound[] = [
  {
    ...scheduledRound,
    results: [horses[1]!, horses[0]!],
  },
]

describe('ProgramResultsPanel', () => {
  it('renders empty states before a program exists', () => {
    const wrapper = mount(ProgramResultsPanel, {
      props: {
        hasProgram: false,
        results: [],
        schedule: [],
      },
    })

    expect(wrapper.text()).toContain('Generate program to see schedule.')
    expect(wrapper.text()).toContain('No results yet.')
  })

  it('renders scheduled horses and pending result placeholders', () => {
    const wrapper = mount(ProgramResultsPanel, {
      props: {
        hasProgram: true,
        results: [],
        schedule,
      },
    })

    const infoColumns = wrapper.findAll('.info-col')
    const programRows = infoColumns[0]?.findAll('tbody tr') ?? []
    const pendingCells = infoColumns[1]?.findAll('.pending-cell') ?? []

    expect(wrapper.text()).toContain('1ST Lap')
    expect(wrapper.text()).toContain('1200m')
    expect(programRows).toHaveLength(2)
    expect(programRows[0]?.text()).toContain('Ada Lovelace')
    expect(pendingCells).toHaveLength(2)
    expect(pendingCells[0]?.text()).toBe('—')
  })

  it('renders actual results when they are available', () => {
    const wrapper = mount(ProgramResultsPanel, {
      props: {
        hasProgram: true,
        results,
        schedule,
      },
    })

    const resultsRows = wrapper.findAll('.info-col')[1]?.findAll('tbody tr') ?? []

    expect(resultsRows).toHaveLength(2)
    expect(resultsRows[0]?.text()).toContain('Grace Hopper')
    expect(resultsRows[1]?.text()).toContain('Ada Lovelace')
  })
})
