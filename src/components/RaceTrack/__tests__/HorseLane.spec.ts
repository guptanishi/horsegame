import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import type { Horse } from '@/types'
import HorseLane from '../HorseLane.vue'

const horse: Horse = {
  id: 1,
  name: 'Ada Lovelace',
  color: '#e63946',
  colorName: 'Red',
  condition: 88,
}

describe('HorseLane', () => {
  it('renders the lane number and initial horse styling', () => {
    const wrapper = mount(HorseLane, {
      props: {
        horse,
        laneNumber: 3,
        finishPosition: null,
        duration: 3000,
        running: false,
      },
    })

    const horseElement = wrapper.get('.horse-icon').element as HTMLElement

    expect(wrapper.get('.lane-num').text()).toBe('3')
    expect(horseElement.style.left).toBe('1px')
    expect(horseElement.getAttribute('style')).toContain('horse.svg')
  })

  it('animates a winning horse furthest toward the finish line', async () => {
    const wrapper = mount(HorseLane, {
      props: {
        horse,
        laneNumber: 1,
        finishPosition: 1,
        duration: 3000,
        running: false,
      },
    })

    await wrapper.setProps({ running: true })
    await nextTick()

    const horseElement = wrapper.get('.horse-icon').element as HTMLElement

    expect(horseElement.style.transition).toBe('left 3000ms linear')
    expect(horseElement.style.left).toBe('calc(96% - 40px)')
  })

  it('positions lower-ranked horses further back', async () => {
    const wrapper = mount(HorseLane, {
      props: {
        horse,
        laneNumber: 7,
        finishPosition: 10,
        duration: 3000,
        running: false,
      },
    })

    await wrapper.setProps({ running: true })
    await nextTick()

    const horseElement = wrapper.get('.horse-icon').element as HTMLElement

    expect(horseElement.style.left).toBe('calc(64% - 40px)')
  })

  it('resets to the starting position when the round is cleared', async () => {
    const wrapper = mount(HorseLane, {
      props: {
        horse,
        laneNumber: 2,
        finishPosition: 4,
        duration: 3000,
        running: true,
      },
    })

    await wrapper.setProps({
      running: false,
      finishPosition: null,
    })

    const horseElement = wrapper.get('.horse-icon').element as HTMLElement

    expect(horseElement.style.transition).toBe('none')
    expect(horseElement.style.left).toBe('1px')
  })
})
