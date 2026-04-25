import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import GameHeader from '../GameHeader.vue'

describe('GameHeader', () => {
  it('renders the title and button disabled states', async () => {
    const wrapper = mount(GameHeader, {
      props: {
        hasProgram: false,
        status: 'idle',
      },
    })

    const buttons = wrapper.findAll('button')

    expect(wrapper.get('h1').text()).toBe('Horse Racing')
    expect(buttons).toHaveLength(2)
    expect(buttons[0]?.attributes('disabled')).toBeUndefined()
    expect(buttons[1]?.attributes('disabled')).toBeDefined()

    await wrapper.setProps({ hasProgram: true, status: 'running' })
    expect(buttons[0]?.attributes('disabled')).toBeDefined()
    expect(buttons[1]?.attributes('disabled')).toBeUndefined()

    await wrapper.setProps({ status: 'finished' })
    expect(buttons[1]?.attributes('disabled')).toBeDefined()
  })

  it('emits generate and start-pause actions', async () => {
    const wrapper = mount(GameHeader, {
      props: {
        hasProgram: true,
        status: 'idle',
      },
    })

    const [generateButton, startPauseButton] = wrapper.findAll('button')

    await generateButton?.trigger('click')
    await startPauseButton?.trigger('click')

    expect(wrapper.emitted('generate')).toHaveLength(1)
    expect(wrapper.emitted('start-pause')).toHaveLength(1)
  })
})
