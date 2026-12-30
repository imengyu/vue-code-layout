import { describe, it, expect } from 'vitest'
import { CodeLayoutRootGrid } from './CodeLayoutRootGrid'
import { CodeLayoutSplitNRootGrid } from './SplitLayout/SplitN'

describe('saveLayout keeps panel data (#41)', () => {
  it('CodeLayout serializes and restores title, tooltip and data', () => {
    const root = new CodeLayoutRootGrid()
    root.primarySideBar.addPanel({
      title: 'Panel 5',
      tooltip: 'tip 5',
      name: 'panel5',
      data: { path: '/a.ts', n: 1 },
    })
    const saved = JSON.parse(JSON.stringify(root.saveLayout()))
    const p = saved.primary.children[0]
    expect(p.name).toBe('panel5')
    expect(p.data).toEqual({ path: '/a.ts', n: 1 })
    expect(p.title).toBe('Panel 5')
    expect(p.tooltip).toBe('tip 5')

    const root2 = new CodeLayoutRootGrid()
    root2.loadLayout(saved, (panel) => panel)
    const restored = root2.primarySideBar.children[0]
    expect(restored.data).toEqual({ path: '/a.ts', n: 1 })
    expect(restored.title).toBe('Panel 5')
    expect(restored.tooltip).toBe('tip 5')
  })

  it('SplitLayout serializes and restores title, tooltip and data', () => {
    const root = new CodeLayoutSplitNRootGrid()
    root.addPanel({
      title: 'File',
      tooltip: 'file tip',
      name: 'file1',
      data: { id: 7 },
    })
    const saved = JSON.parse(JSON.stringify(root.saveLayout()))
    const root2 = new CodeLayoutSplitNRootGrid()
    root2.loadLayout(saved, (panel: any) => ({ ...panel }))
    const restored: any = root2.children[0]
    expect(restored.data).toEqual({ id: 7 })
    expect(restored.title).toBe('File')
    expect(restored.tooltip).toBe('file tip')
  })
})
