// Smoke test: every screen, module tab and game mounts without errors.
import { describe, it, expect, beforeAll, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import App from '../src/App.vue'
import router from '../src/router'
import { modules } from '../src/data/curriculum'
import { createProfile, recordAnswer, dueCards, state } from '../src/store/progress'

beforeAll(() => {
  globalThis.ResizeObserver = class { observe() {} disconnect() {} }
  HTMLCanvasElement.prototype.getContext = () => null // no WebGL in jsdom → fallback path
})

describe('app', () => {
  it('walks through every screen and game', async () => {
    const errors = []
    const wrapper = mount(App, { global: { plugins: [router], config: { errorHandler: (e) => errors.push(e) } } })
    await router.push('/'); await flushPromises()
    expect(wrapper.text()).toContain('Wonderfully Made')
    createProfile('Tester', '🌱')
    for (const path of ['/journey', '/review', '/me', '/about']) {
      await router.push(path); await flushPromises()
    }
    for (const m of modules) {
      await router.push('/m/' + m.id); await flushPromises()
      expect(wrapper.text()).toContain(m.title)
      for (const label of ['Learn', m.gameTitle, 'Quiz', 'Live it']) {
        const btn = wrapper.findAll('.tabs button').find((b) => b.text().includes(label))
        await btn.trigger('click'); await flushPromises(); await new Promise((r) => setTimeout(r, 20)); await flushPromises()
      }
    }
    expect(errors).toEqual([])
  })

  it('schedules a missed card for today and a correct one for later', () => {
    recordAnswer('heart-q1', false)
    recordAnswer('heart-q2', true)
    const due = dueCards()
    expect(due).toContain('heart-q1')
    expect(due).not.toContain('heart-q2')
    expect(state.profiles[state.current].cards['heart-q2'].box).toBe(1)
  })
})
