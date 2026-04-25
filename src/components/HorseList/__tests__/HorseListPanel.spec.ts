import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import type { Horse } from '@/types'
import HorseListPanel from '../HorseListPanel.vue'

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

describe('HorseListPanel', () => {
  it('renders the provided horses', () => {
    const wrapper = mount(HorseListPanel, {
      props: { horses },
    })

    const rows = wrapper.findAll('tbody tr')

    expect(rows).toHaveLength(2)
    expect(rows[0]?.text()).toContain('Ada Lovelace')
    expect(rows[0]?.text()).toContain('88')
    expect(rows[0]?.text()).toContain('Red')
    expect(rows[1]?.text()).toContain('Grace Hopper')
  })

  it('renders the empty state when there are no horses', () => {
    const wrapper = mount(HorseListPanel, {
      props: { horses: [] },
    })

    expect(wrapper.get('.empty-cell').text()).toBe('Click Generate Program')
  })
})
