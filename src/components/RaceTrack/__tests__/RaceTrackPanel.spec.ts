import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import type { Horse, RaceRound } from '@/types'
import RaceTrackPanel from '../RaceTrackPanel.vue'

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

const currentRound: RaceRound = {
  roundNumber: 1,
  distance: 1200,
  horses,
  results: [],
}

describe('RaceTrackPanel', () => {
  it('renders empty lanes before a round starts', () => {
    const wrapper = mount(RaceTrackPanel, {
      props: {
        currentRound: null,
        finishPositions: {},
        hasProgram: false,
        roundDurationMs: 3000,
        status: 'idle',
      },
    })

    expect(wrapper.findAll('.empty-lane')).toHaveLength(10)
    expect(wrapper.get('.lap-label').text()).toBe('—')
  })

  it('renders horse lanes and current lap information for an active round', () => {
    const wrapper = mount(RaceTrackPanel, {
      props: {
        currentRound,
        finishPositions: { 1: 2, 2: 1 },
        hasProgram: true,
        roundDurationMs: 3000,
        status: 'running',
      },
      global: {
        stubs: {
          HorseLane: {
            name: 'HorseLane',
            props: ['horse', 'laneNumber', 'finishPosition', 'duration', 'running'],
            template: '<div class="horse-lane-stub">{{ laneNumber }}-{{ finishPosition }}-{{ duration }}-{{ running }}</div>',
          },
        },
      },
    })

    const stubs = wrapper.findAll('.horse-lane-stub')

    expect(stubs).toHaveLength(2)
    expect(stubs[0]?.text()).toContain('1-2-3000-true')
    expect(stubs[1]?.text()).toContain('2-1-3000-true')
    expect(wrapper.get('.lap-label').text()).toBe('1st Lap 1200m')
  })

  it('shows a finished message after the program completes', () => {
    const wrapper = mount(RaceTrackPanel, {
      props: {
        currentRound: null,
        finishPositions: {},
        hasProgram: true,
        roundDurationMs: 3000,
        status: 'finished',
      },
    })

    expect(wrapper.get('.lap-label').text()).toBe('Race Finished')
  })
})
