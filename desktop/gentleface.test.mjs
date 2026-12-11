import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'

const pluginPath = new URL('./plugin.js', import.meta.url)
const motionsPath = new URL('./gentleface/motions.json', import.meta.url)
const src = fs.readFileSync(pluginPath, 'utf8')
const vendorMotions = JSON.parse(fs.readFileSync(motionsPath, 'utf8'))

// 1. Static checks: no relative imports, no runtime fetch for Gentleface assets.
const imports = [...src.matchAll(/^\s*import\s+.+?from\s+['"]([^'"]+)['"]/gm)].map(m => m[1])
assert.deepEqual(imports, ['@hermes/plugin-sdk'], `unexpected imports: ${imports.join(', ')}`)
assert.ok(!/fetch\s*\(/.test(src), 'plugin.js must not call fetch()')

// 2. Verify inlined catalog matches desktop/gentleface/motions.json verbatim.
const startMarker = '/* gentleface:start */'
const endMarker = '/* gentleface:end */'
const sIdx = src.indexOf(startMarker)
const eIdx = src.indexOf(endMarker)
assert.ok(sIdx > 0 && eIdx > sIdx, 'gentleface markers must exist')
const inlinedMotions = JSON.parse(src.slice(sIdx + startMarker.length, eIdx).trim())
assert.equal(Object.keys(inlinedMotions).length, 106, 'expected 106 inlined motions')
assert.deepEqual(Object.keys(inlinedMotions).sort(), Object.keys(vendorMotions).sort())

// 3. Minimal DOM/SVG/DOMParser/MutationObserver harness to run plugin.js directly.
const SVG_NS = 'http://www.w3.org/2000/svg'

class FakeClassList {
  constructor(el) {
    this.el = el
  }
  _list() {
    const raw = this.el.getAttribute('class') || ''
    return raw.trim() ? raw.trim().split(/\s+/) : []
  }
  _write(arr) {
    this.el.setAttribute('class', arr.join(' '))
  }
  contains(cls) {
    return this._list().includes(cls)
  }
  add(...names) {
    const set = new Set(this._list())
    for (const n of names) set.add(n)
    this._write([...set])
  }
  remove(...names) {
    const set = new Set(this._list())
    for (const n of names) set.delete(n)
    this._write([...set])
  }
  [Symbol.iterator]() {
    return this._list()[Symbol.iterator]()
  }
}

class FakeNode {
  constructor() {
    this.parentNode = null
    this.childNodes = []
  }
  get isConnected() {
    let cur = this
    while (cur) {
      if (cur === doc.documentElement) return true
      cur = cur.parentNode
    }
    return false
  }
  contains(node) {
    let cur = node
    while (cur) {
      if (cur === this) return true
      cur = cur.parentNode
    }
    return false
  }
  get previousElementSibling() {
    if (!this.parentNode) return null
    const siblings = this.parentNode.childNodes
    const idx = siblings.indexOf(this)
    for (let i = idx - 1; i >= 0; i--) {
      if (siblings[i] instanceof FakeElement) return siblings[i]
    }
    return null
  }
  append(...nodes) {
    for (const n of nodes) {
      if (n.parentNode) n.remove()
      n.parentNode = this
      this.childNodes.push(n)
      notifyMutation({ type: 'childList', target: this, addedNodes: [n], removedNodes: [] })
    }
  }
  after(...nodes) {
    if (!this.parentNode) return
    const parent = this.parentNode
    let idx = parent.childNodes.indexOf(this) + 1
    for (const n of nodes) {
      if (n.parentNode) n.remove()
      n.parentNode = parent
      parent.childNodes.splice(idx++, 0, n)
      notifyMutation({ type: 'childList', target: parent, addedNodes: [n], removedNodes: [] })
    }
  }
  before(...nodes) {
    if (!this.parentNode) return
    const parent = this.parentNode
    let idx = parent.childNodes.indexOf(this)
    for (const n of nodes) {
      if (n.parentNode) n.remove()
      n.parentNode = parent
      parent.childNodes.splice(idx++, 0, n)
      notifyMutation({ type: 'childList', target: parent, addedNodes: [n], removedNodes: [] })
    }
  }
  get children() {
    return this.childNodes.filter(n => n instanceof FakeElement)
  }
  remove() {
    if (!this.parentNode) return
    const parent = this.parentNode
    const idx = parent.childNodes.indexOf(this)
    if (idx >= 0) parent.childNodes.splice(idx, 1)
    this.parentNode = null
    notifyMutation({ type: 'childList', target: parent, addedNodes: [], removedNodes: [this] })
  }
}

class FakeElement extends FakeNode {
  constructor(tag, ns = null) {
    super()
    this.localName = tag
    this.tagName = ns ? tag : tag.toUpperCase()
    this.namespaceURI = ns
    this._attrs = new Map()
    this.classList = new FakeClassList(this)
    const styleMap = new Map()
    this.style = {
      _map: styleMap,
      setProperty(k, v) { styleMap.set(k, v) },
      getPropertyValue(k) { return styleMap.get(k) || '' },
      removeProperty(k) { styleMap.delete(k) },
      get fontSize() { return styleMap.get('font-size') || '' },
      set fontSize(v) { if (v) styleMap.set('font-size', v); else styleMap.delete('font-size') },
      get color() { return styleMap.get('color') || '' },
      set color(v) { if (v) styleMap.set('color', v); else styleMap.delete('color') },
      cssText: ''
    }
    this.dataset = new Proxy({}, {
      get: (_, prop) => {
        const attr = 'data-' + String(prop).replace(/[A-Z]/g, m => '-' + m.toLowerCase())
        return this._attrs.get(attr)
      },
      set: (_, prop, val) => {
        const attr = 'data-' + String(prop).replace(/[A-Z]/g, m => '-' + m.toLowerCase())
        this.setAttribute(attr, String(val))
        return true
      }
    })
    this._paused = false
    this._time = 0
    this._playCalls = 0
    this._pauseCalls = 0
    this._timeCalls = []
  }
  get attributes() {
    return [...this._attrs.entries()].map(([name, value]) => ({ name, value }))
  }
  setAttribute(name, value) {
    this._attrs.set(name, String(value))
    notifyMutation({ type: 'attributes', target: this, attributeName: name, addedNodes: [], removedNodes: [] })
  }
  getAttribute(name) {
    return this._attrs.has(name) ? this._attrs.get(name) : null
  }
  hasAttribute(name) {
    return this._attrs.has(name)
  }
  removeAttribute(name) {
    if (!this._attrs.has(name)) return
    this._attrs.delete(name)
    notifyMutation({ type: 'attributes', target: this, attributeName: name, addedNodes: [], removedNodes: [] })
  }
  cloneNode(deep = false) {
    const copy = new FakeElement(this.localName, this.namespaceURI)
    for (const [k, v] of this._attrs) copy._attrs.set(k, v)
    if (deep) {
      for (const child of this.childNodes) {
        const c = child.cloneNode(true)
        c.parentNode = copy
        copy.childNodes.push(c)
      }
    }
    return copy
  }
  matches(selector) {
    return selector.split(',').map(s => s.trim()).some(part => matchSimple(this, part))
  }
  closest(selector) {
    let cur = this
    while (cur instanceof FakeElement) {
      if (cur.matches(selector)) return cur
      cur = cur.parentNode
    }
    return null
  }
  querySelectorAll(selector) {
    const out = []
    const walk = node => {
      for (const child of node.childNodes) {
        if (child instanceof FakeElement) {
          if (selector === '*' || child.matches(selector)) out.push(child)
          walk(child)
        }
      }
    }
    walk(this)
    return out
  }
  querySelector(selector) {
    return this.querySelectorAll(selector)[0] || null
  }
  addEventListener() {}
  removeEventListener() {}
  getBoundingClientRect() { return { left: 0, top: 0, width: 0, height: 0 } }
  pauseAnimations() { this._paused = true; this._pauseCalls++ }
  unpauseAnimations() { this._paused = false; this._playCalls++ }
  setCurrentTime(t) { this._time = t; this._timeCalls.push(t) }
}

function matchSimple(el, sel) {
  if (sel === '*') return true
  if (sel === ':disabled') return el.hasAttribute('disabled')
  let rest = sel
  const tagMatch = rest.match(/^[a-zA-Z0-9-]+/)
  if (tagMatch) {
    if (el.localName.toLowerCase() !== tagMatch[0].toLowerCase()) return false
    rest = rest.slice(tagMatch[0].length)
  }
  for (const m of rest.matchAll(/\.([a-zA-Z0-9_-]+)/g)) {
    if (!el.classList.contains(m[1])) return false
  }
  for (const m of rest.matchAll(/\[([^=\]]+)(?:=["']?([^"'\]]*)["']?)?\]/g)) {
    const attr = m[1]
    const expected = m[2]
    if (expected === undefined) {
      if (!el.hasAttribute(attr)) return false
    } else if (el.getAttribute(attr) !== expected) {
      return false
    }
  }
  return true
}

function parseXmlSvg(xml) {
  const stack = []
  let root = null
  const tokenRe = /<(\/?)([a-zA-Z0-9:_-]+)([^>]*?)(\/?)>/g
  let m
  while ((m = tokenRe.exec(xml))) {
    const [, isClose, tag, attrStr, selfClose] = m
    if (isClose) {
      stack.pop()
      continue
    }
    const el = new FakeElement(tag, SVG_NS)
    for (const am of attrStr.matchAll(/([a-zA-Z0-9:_-]+)=["']([^"']*)["']/g)) {
      el._attrs.set(am[1], am[2])
    }
    if (!root) root = el
    else if (stack.length) {
      const parent = stack[stack.length - 1]
      el.parentNode = parent
      parent.childNodes.push(el)
    }
    if (!selfClose) stack.push(el)
  }
  return {
    documentElement: root,
    querySelector: sel => (root && root.querySelector(sel)) || null
  }
}

const observers = new Set()
function notifyMutation(record) {
  for (const obs of observers) obs._push(record)
}

class FakeMutationObserver {
  constructor(cb) {
    this.cb = cb
    this.targets = []
  }
  observe(target, opts) {
    this.targets.push({ target, opts })
    observers.add(this)
  }
  disconnect() {
    this.targets = []
    observers.delete(this)
  }
  _push(record) {
    for (const { target, opts } of this.targets) {
      if (record.type === 'attributes' && !opts.attributes) continue
      if (record.type === 'attributes' && opts.attributeFilter && !opts.attributeFilter.includes(record.attributeName)) continue
      if (record.type === 'childList' && !opts.childList) continue
      const hit = record.target === target || (opts.subtree && target.contains(record.target))
      if (hit) {
        this.cb([record])
        return
      }
    }
  }
}

const listeners = new Map()
function addDocListener(target, type, fn) {
  if (!listeners.has(target)) listeners.set(target, new Map())
  const byType = listeners.get(target)
  if (!byType.has(type)) byType.set(type, new Set())
  byType.get(type).add(fn)
  return () => byType.get(type).delete(fn)
}
function dispatch(target, type, event) {
  const byType = listeners.get(target)
  if (!byType || !byType.has(type)) return
  for (const fn of byType.get(type)) fn(event)
}

const doc = {
  documentElement: new FakeElement('html'),
  head: new FakeElement('head'),
  body: new FakeElement('body'),
  hidden: false,
  styleSheets: [],
  createElement(tag) {
    const el = new FakeElement(tag)
    if (tag === 'canvas') {
      el.getContext = type =>
        type === '2d'
          ? {
              createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
              putImageData() {}
            }
          : null
      el.toDataURL = () => 'data:image/png;base64,'
    }
    return el
  },
  importNode(node, deep) {
    return node.cloneNode(deep)
  },
  querySelector(sel) { return this.body.querySelector(sel) },
  querySelectorAll(sel) { return this.body.querySelectorAll(sel) },
  addEventListener(type, fn) { addDocListener(this, type, fn) },
  removeEventListener(type, fn) { listeners.get(this)?.get(type)?.delete(fn) }
}
doc.documentElement.append(doc.head, doc.body)

const rafQueue = []
function flushRaf() {
  const batch = rafQueue.splice(0)
  for (const fn of batch) fn(0)
}

const reducedMotion = {
  matches: false,
  addEventListener(type, fn) { addDocListener(this, type, fn) },
  removeEventListener(type, fn) { listeners.get(this)?.get(type)?.delete(fn) }
}

const sandbox = {
  console,
  document: doc,
  window: {
    matchMedia: () => reducedMotion,
    devicePixelRatio: 1,
    addEventListener(type, fn) { addDocListener(sandbox.window, type, fn) },
    removeEventListener(type, fn) { listeners.get(sandbox.window)?.get(type)?.delete(fn) }
  },
  Element: FakeElement,
  Node: FakeNode,
  MutationObserver: FakeMutationObserver,
  DOMParser: class { parseFromString(s) { return parseXmlSvg(s) } },
  requestAnimationFrame: fn => { rafQueue.push(fn); return rafQueue.length },
  cancelAnimationFrame: () => {},
  getComputedStyle: () => ({ getPropertyValue: () => '' }),
  performance: { now: () => 0 }
}

const runnable =
  src
    .replace(/import\s+\{\s*THEMES_AREA\s*\}\s+from\s+['"]@hermes\/plugin-sdk['"]/, "const THEMES_AREA = 'themes'")
    .replace(/export\s+default\s+\{/, 'globalThis.__PLUGIN__ = {') +
  '\nglobalThis.__TEST__ = { GENTLEFACE_MOTIONS, GENTLEFACE_EXACT, GENTLEFACE_ALIASES, GENTLEFACE_PIXEL_ALIASES, GENTLEFACE_SETTINGS_PIXEL_ALIASES, parseValidatedGentlefaceSvg };'

vm.runInNewContext(runnable, sandbox)
const plugin = sandbox.__PLUGIN__
assert.ok(plugin && typeof plugin.register === 'function')

const registered = []
const disposers = []
const ctx = {
  register: item => registered.push(item),
  onDispose: fn => disposers.push(fn),
  addEventListener: (target, type, fn) => addDocListener(target, type, fn),
  setInterval: () => () => {},
  storage: { get: (_, d) => d, set() {}, remove() {} }
}

// Build representative Hermes Desktop markup covering all requested surfaces.
const wc = doc.createElement('div')
wc.setAttribute('data-window-controls', '')

const btnMin = doc.createElement('button')
const iconMin = doc.createElement('svg')
iconMin.setAttribute('class', 'codicon codicon-chrome-minimize')
iconMin.setAttribute('data-pixel-icon', 'minus')
btnMin.append(iconMin)

const btnMax = doc.createElement('button')
const iconMax = doc.createElement('svg')
iconMax.setAttribute('class', 'codicon codicon-chrome-maximize')
iconMax.setAttribute('data-pixel-icon', 'square')
btnMax.append(iconMax)

const btnRestore = doc.createElement('button')
const iconRestore = doc.createElement('svg')
iconRestore.setAttribute('class', 'codicon codicon-chrome-restore')
iconRestore.setAttribute('data-pixel-icon', 'copy')
btnRestore.append(iconRestore)

const btnClose = doc.createElement('button')
const iconClose = doc.createElement('svg')
iconClose.setAttribute('class', 'codicon codicon-chrome-close')
iconClose.setAttribute('data-pixel-icon', 'close')
btnClose.append(iconClose)
wc.append(btnMin, btnMax, btnRestore, btnClose)

// Sidebar: Agents, Connections, Hermes Market, New chat, Project folder
const btnAgents = doc.createElement('button')
btnAgents.setAttribute('class', 'portal-nav-row')
const iconAgents = doc.createElement('span')
iconAgents.setAttribute('class', 'portal-rail-robot bg-current')
btnAgents.append(iconAgents)

const btnConnections = doc.createElement('button')
btnConnections.setAttribute('class', 'portal-nav-row')
const iconConnections = doc.createElement('svg')
iconConnections.setAttribute('class', 'codicon codicon-symbol-misc')
iconConnections.setAttribute('data-pixel-icon', 'circle-square')
btnConnections.append(iconConnections)

const btnMarket = doc.createElement('button')
btnMarket.setAttribute('class', 'portal-nav-row')
const iconMarket = doc.createElement('svg')
iconMarket.setAttribute('class', 'codicon codicon-plug')
iconMarket.setAttribute('data-pixel-icon', 'plug')
btnMarket.append(iconMarket)

const btnNewChat = doc.createElement('button')
btnNewChat.setAttribute('class', 'portal-new-session-main')
const iconNewChat = doc.createElement('svg')
iconNewChat.setAttribute('class', 'portal-new-session-icon')
iconNewChat.setAttribute('data-pixel-icon', 'message')
btnNewChat.append(iconNewChat)

const btnProject = doc.createElement('button')
btnProject.setAttribute('class', 'portal-project-row')
const iconProject = doc.createElement('svg')
iconProject.setAttribute('class', 'codicon codicon-folder portal-project-icon')
iconProject.setAttribute('data-pixel-icon', 'folder')
iconProject.style.color = '#3366ff'
iconProject.style.fontSize = '0.875rem'
btnProject.append(iconProject)

// Composer: Send & Dictate
const btnSend = doc.createElement('button')
btnSend.setAttribute('class', 'portal-composer-send')
const iconSend = doc.createElement('svg')
iconSend.setAttribute('class', 'codicon codicon-arrow-up')
iconSend.setAttribute('data-pixel-icon', 'arrow-up')
iconSend.style.fontSize = '1rem'
btnSend.append(iconSend)

const btnMic = doc.createElement('button')
btnMic.setAttribute('class', 'portal-composer-mic')
const iconMic = doc.createElement('svg')
iconMic.setAttribute('data-pixel-icon', 'mic')
btnMic.append(iconMic)

// Settings Home rows (ShellIcons with data-pixel-icon, no codicon class)
const makeSettingsRow = pixelName => {
  const b = doc.createElement('button')
  b.setAttribute('class', 'global-settings-link-row settings-home-row')
  const s = doc.createElement('svg')
  s.setAttribute('class', 'settings-home-row-icon')
  s.setAttribute('data-pixel-icon', pixelName)
  b.append(s)
  return { b, s }
}
const rowBilling = makeSettingsRow('users')
const rowProviders = makeSettingsRow('zap')
const rowAppearance = makeSettingsRow('colors-swatch')
const rowNotif = makeSettingsRow('bell')
const rowSessions = makeSettingsRow('archive')
const rowAbout = makeSettingsRow('circle-info')
const rowDocs = makeSettingsRow('book-open')
const rowAdvanced = makeSettingsRow('settings-cog')
const rowMemory = makeSettingsRow('lightbulb')
const rowUsage = makeSettingsRow('coins')

// Two eye-blink instances to test ID namespacing
const btnEye1 = doc.createElement('button')
const iconEye1 = doc.createElement('svg')
iconEye1.setAttribute('data-pixel-icon', 'eye')
btnEye1.append(iconEye1)

const btnEye2 = doc.createElement('button')
const iconEye2 = doc.createElement('svg')
iconEye2.setAttribute('data-pixel-icon', 'eye')
btnEye2.append(iconEye2)

// Spinner & standalone icon (must stay excluded)
const btnSpinner = doc.createElement('button')
const iconSpinner = doc.createElement('svg')
iconSpinner.setAttribute('class', 'animate-spin')
iconSpinner.setAttribute('data-pixel-icon', 'loader')
btnSpinner.append(iconSpinner)

const standaloneDiv = doc.createElement('div')
const standaloneIcon = doc.createElement('svg')
standaloneIcon.setAttribute('data-pixel-icon', 'mic')
standaloneDiv.append(standaloneIcon)

const globalNav = doc.createElement('nav')
globalNav.setAttribute('data-slot', 'global-nav')
globalNav.append(btnAgents, btnConnections, btnMarket)
const sidebar = doc.createElement('aside')
sidebar.setAttribute('class', 'portal-sidebar')
sidebar.append(btnNewChat, btnProject)

doc.body.append(
  wc,
  globalNav,
  sidebar,
  rowBilling.b,
  rowProviders.b,
  rowAppearance.b,
  rowNotif.b,
  rowSessions.b,
  rowAbout.b,
  rowDocs.b,
  rowAdvanced.b,
  rowMemory.b,
  rowUsage.b,
)

doc.documentElement.dataset.hermesTheme = 'default'
plugin.register(ctx)
assert.equal(plugin.id, 'hermes-ultraviolet')
assert.equal(plugin.name, 'Hermes Ultraviolet')
assert.equal(registered[0].id, 'ultraviolet')
assert.equal(registered[0].data.label, plugin.name)
assert.equal(registered[0].data.colors.primary, '#8700FF')
assert.ok(registered[0].data.customCSS.includes('--portal-raw-violet: #8700FF;'))
doc.documentElement.dataset.hermesTheme = 'ultramarine'
assert.equal(doc.body.querySelectorAll('svg[data-ultraviolet-gf]').length, 0)

// Verify window-control backgrounds were reverted, while icon sizing rules exist.
const themeCss = registered[0].data.customCSS
assert.ok(!themeCss.includes('[data-window-controls] > button:hover'), 'window-control background hover rule must be reverted')
assert.ok(!themeCss.includes('--ultraviolet-wc-close-hover-fg'), 'window-control close fg token must be reverted')
assert.ok(themeCss.includes('[data-window-controls] > button .codicon'), 'window-control icon size bump must exist')
assert.ok(themeCss.includes('.portal-composer-send .ultraviolet-gf-icon'), 'send button centering/size CSS must exist')
assert.ok(themeCss.includes('.portal-composer-mic .ultraviolet-gf-icon'), 'mic button centering/size CSS must exist')
assert.ok(themeCss.includes("[data-slot='global-nav'] .portal-nav-row-icon"), 'sidebar icon enlargement CSS must exist')

// The viewport backdrop survives navigation while the wing stays landing-only.
assert.ok(src.includes('position:fixed;inset:0;z-index:-1;'), 'one viewport backdrop renders below shell content')
assert.ok(themeCss.includes("[data-slot='global-nav'], [data-chat-surface], [data-slot='page-toolbar']"), 'rail, chat, and page toolbar let the backdrop through')
assert.ok(themeCss.includes('anchor-name: --ultraviolet-wing-stage;'), 'wing anchors only to new-chat landing')
assert.ok(themeCss.includes('anchor-name: --portal-toast-floor, --ultraviolet-composer;'), 'active-chat composer preserves --portal-toast-floor')
assert.ok(themeCss.includes('--portal-surface-stage-veil-conversation: transparent;'), 'active-chat veil is transparent so backdrop shows through')
assert.ok(themeCss.includes('.portal-sidebar {\n  --portal-sidebar-background: transparent;'), 'Chats sidebar does not paint over the backdrop')
assert.ok(themeCss.includes('backdrop-filter: blur(2px) brightness(var(--ultraviolet-chats-backdrop-gain, 1))'), 'Chats sidebar can brighten the shared backdrop without changing the foreground')
assert.ok(themeCss.includes("[data-global-nav-collapsed='true'] [data-slot='global-nav'][data-collapsed='true']"), 'rail sizing applies only when collapsed')
assert.ok(src.includes('uniform float uWingVis;') && src.includes('uniform float uWingReveal;'), 'shader exposes separate wing visibility/reveal uniforms')
assert.ok(src.includes('uniform vec3 uWave;') && src.includes('uniform vec4 uTrail[8];') && src.includes('float segDist('), 'shader exposes the sampled capsule trail and domain-warped wave')
assert.ok(src.includes('uniform float uHalo;') && src.includes('HALO_FADE_MS = 180'), 'cursor halo fades smoothly in 180 ms when pointer is still')
assert.ok(src.includes('uniform float uGlowSpeed;'), 'cursor glow uses latched movement speed so fade never drops out early')
assert.ok(src.includes('vec2 fluidFlow = vec2(0.0);'), 'shader applies subtle fluid wake advection behind cursor motion')
const fragSrc = src.match(/const WING_FRAGMENT = `([\s\S]*?)`/)[1]
assert.ok(!/smoothstep\(\s*[^,]+,\s*0(?:\.0)?\s*,/.test(fragSrc), 'GLSL ES 1.00 forbids smoothstep(edge0, edge1, x) with edge0 >= edge1')
assert.ok(!/\bpow\s*\(/.test(fragSrc), 'avoid undefined GLSL ES 1.00 pow(0.0, y)')
assert.ok(src.includes('uniform vec4 uWingClip;'), 'shader clips wing to new-chat landing stage')
assert.ok(!src.includes('uRipple'), 'ripple effect must be removed')
assert.ok(!src.includes('uDock'), 'shader composer cutout shadow must be removed')
assert.ok(themeCss.includes('backdrop-filter: blur(10px)'), 'composer must be translucent')
assert.ok(themeCss.includes("--portal-composer-fill: color-mix(in oklab, color-mix(in oklab, var(--portal-surface-brand)"), 'composer fill must have subtle theme tint and translucency')
assert.ok(themeCss.includes('--ultraviolet-user-bubble-fill:'), 'user chat bubbles must be translucent')
assert.ok(themeCss.includes("[data-slot='aui_sticky-prompt-edge'] {\n  display: none !important;"), 'sticky prompt shadow bar must be removed')
assert.ok(themeCss.includes("[data-slot='composer-dock'][data-redesigned-composer]:not([data-popped-out])::before"), 'composer dock dark fade ::before must be removed')
assert.ok(themeCss.includes(".discovery-landing-greeting[data-moment]"), 'Welcome back greeting must be hidden on new chat')

// Test new-chat compact device/agent label replacement.
doc.documentElement.dataset.shell = 'portal'
const activeAgentGroup = doc.createElement('div')
activeAgentGroup.setAttribute('data-slot', 'agent-group')
activeAgentGroup.setAttribute('aria-current', 'true')
activeAgentGroup.setAttribute('aria-label', 'Hermes · MJ_Desktop')

const chatSurface = doc.createElement('div')
chatSurface.setAttribute('data-chat-surface', '')
chatSurface.setAttribute('data-chat-landing', 'true')
chatSurface.setAttribute('data-composer-target', 'local::default')
const composerDock = doc.createElement('div')
composerDock.setAttribute('data-slot', 'composer-dock')
const composerRoot = doc.createElement('div')
composerRoot.setAttribute('data-slot', 'composer-root')
composerRoot.append(btnSend, btnMic, btnEye1, btnEye2, btnSpinner, standaloneDiv)
composerDock.append(composerRoot)
chatSurface.append(composerDock)
doc.body.append(activeAgentGroup, chatSurface)

// Activate Hermes Ultraviolet theme.
doc.documentElement.dataset.hermesTheme = 'ultraviolet'
flushRaf()

// Verify compact Device / Agent label mounted above composer on new chat.
const landingEl = composerDock.querySelector('[data-ultraviolet-landing-target="1"]')
assert.ok(landingEl, 'landing device/agent label must mount on new chat')
assert.equal(landingEl.children[0].textContent, 'MJ_Desktop')
assert.equal(landingEl.children[2].textContent, 'Hermes')

// Neither inline nor portaled menus may mount animated rows on a new chat.
const assertStockMenu = (parent, attr, value, role) => {
  const menu = doc.createElement('div')
  menu.setAttribute(attr, value)
  if (role) menu.setAttribute('role', role)
  parent.append(menu)
  for (let batch = 0; batch < 2; batch++) {
    const row = doc.createElement('button')
    const glyph = doc.createElement('i')
    glyph.setAttribute('class', 'codicon codicon-terminal')
    row.append(glyph)
    menu.append(row)
    flushRaf()
    assert.equal(!!row.querySelector('svg[data-ultraviolet-gf]'), false, `${value} rows must stay native`)
    assert.equal(glyph.hasAttribute('data-ultraviolet-gf-hidden'), false)
    row.remove()
  }
  menu.remove()
}
assertStockMenu(composerRoot, 'data-slot', 'composer-completion-drawer', 'listbox')
assertStockMenu(doc.body, 'data-model-picker-portal', 'true', 'dialog')
assertStockMenu(sidebar, 'data-slot', 'dropdown-menu-content', 'menu')

// A split landing must not borrow or cache the other composer's sidebar label.
const otherSurface = doc.createElement('div')
otherSurface.setAttribute('data-chat-surface', '')
otherSurface.setAttribute('data-chat-landing', 'true')
otherSurface.setAttribute('data-chat-unfocused', '')
otherSurface.setAttribute('data-composer-target', 'studio::writer')
const otherDock = doc.createElement('div')
otherDock.setAttribute('data-slot', 'composer-dock')
const otherComposer = doc.createElement('div')
otherComposer.setAttribute('data-slot', 'composer-root')
otherDock.append(otherComposer)
otherSurface.append(otherDock)
doc.body.append(otherSurface)
flushRaf()
const otherLabel = otherDock.querySelector('[data-ultraviolet-landing-target="1"]')
assert.equal(otherLabel?.children[0].textContent, 'studio', 'unfocused pane uses its own device')
assert.equal(otherLabel?.children[2].textContent, 'writer', 'unfocused pane uses its own agent')

chatSurface.setAttribute('data-chat-unfocused', '')
otherSurface.removeAttribute('data-chat-unfocused')
activeAgentGroup.setAttribute('aria-label', 'Writer · Studio PC')
flushRaf()
assert.equal(otherLabel.children[0].textContent, 'Studio PC', 'focused pane uses the active device label')
assert.equal(landingEl.children[2].textContent, 'Hermes', 'previous pane keeps only its own cached label')

otherSurface.remove()
chatSurface.removeAttribute('data-chat-unfocused')
activeAgentGroup.setAttribute('aria-label', 'Hermes · MJ_Desktop')
flushRaf()

// Sending a chat removes data-chat-landing="true" -> label disappears cleanly.
chatSurface.removeAttribute('data-chat-landing')
flushRaf()
assert.equal(composerDock.querySelector('[data-ultraviolet-landing-target="1"]'), null, 'landing label must disappear once chat is sent')
assert.equal(btnMic.querySelector('svg[data-ultraviolet-gf]'), null, 'existing chats use native composer icons')
assert.equal(iconMic.hasAttribute('data-ultraviolet-gf-hidden'), false)
assert.ok(btnProject.querySelector('svg[data-ultraviolet-gf]'), 'sidebar icons remain animated in existing chats')
assertStockMenu(composerRoot, 'data-slot', 'composer-completion-drawer', 'listbox')
// Returning to new chat restores it.
chatSurface.setAttribute('data-chat-landing', 'true')
flushRaf()
assert.ok(composerDock.querySelector('[data-ultraviolet-landing-target="1"]'))

// Window controls MUST remain original glyphs (no Gentleface SVG mounted).
assert.equal(wc.querySelectorAll('svg[data-ultraviolet-gf]').length, 0, 'all window-control buttons must keep original icons')

// Sidebar icons mapped accurately.
const gfAgents = btnAgents.querySelector('svg[data-ultraviolet-gf]')
assert.equal(gfAgents?.getAttribute('data-ultraviolet-gf'), 'bot-signal')
assert.equal(gfAgents.classList.contains('bg-current'), false, 'bg-current must not leak onto bot SVG')
assert.equal(btnConnections.querySelector('svg[data-ultraviolet-gf]')?.getAttribute('data-ultraviolet-gf'), 'link-connect')
assert.equal(btnMarket.querySelector('svg[data-ultraviolet-gf]')?.getAttribute('data-ultraviolet-gf'), 'package-open')
assert.equal(btnNewChat.querySelector('svg[data-ultraviolet-gf]')?.getAttribute('data-ultraviolet-gf'), 'message-typing')
assert.equal(btnNewChat.querySelector('svg[data-ultraviolet-gf]')?.classList.contains('portal-new-session-icon'), true)

const gfProject = btnProject.querySelector('svg[data-ultraviolet-gf]')
assert.equal(gfProject?.getAttribute('data-ultraviolet-gf'), 'folder-open-swing')
assert.equal(gfProject.style.color, '#3366ff', 'custom project folder color preserved')
assert.equal(gfProject.style.fontSize, '0.875rem', 'inline fontSize preserved')

// Composer Send & Dictate icons mapped accurately.
const gfSend = btnSend.querySelector('svg[data-ultraviolet-gf]')
const gfMic = btnMic.querySelector('svg[data-ultraviolet-gf]')
assert.equal(gfSend?.getAttribute('data-ultraviolet-gf'), 'arrow-up-flap')
assert.equal(gfMic?.getAttribute('data-ultraviolet-gf'), 'mic-level')
assert.equal(gfMic._paused, true, 'idle static on mount')

// Settings icons always stay native, even when a new chat sits behind the route.
for (const row of [rowBilling, rowProviders, rowAppearance, rowNotif, rowSessions, rowAbout, rowDocs, rowAdvanced, rowMemory, rowUsage]) {
  assert.equal(row.b.querySelector('svg[data-ultraviolet-gf]'), null)
  assert.equal(row.s.hasAttribute('data-ultraviolet-gf-hidden'), false)
}
assert.ok(!themeCss.includes('.settings-home-row .settings-home-row-icon'), 'settings keep native icon sizes')

// Excluded spinner and standalone icon remain untouched.
assert.equal(btnSpinner.querySelector('svg[data-ultraviolet-gf]'), null)
assert.equal(standaloneDiv.querySelector('svg[data-ultraviolet-gf]'), null)

// Hover on dictate button starts SMIL, leaving pauses & resets.
dispatch(doc, 'pointerover', { pointerType: 'mouse', target: btnMic, relatedTarget: doc.body })
assert.equal(gfMic._paused, false)
dispatch(doc, 'pointerout', { pointerType: 'mouse', target: btnMic, relatedTarget: doc.body })
assert.equal(gfMic._paused, true)
assert.equal(gfMic._time, 0)

// Reduced motion keeps icons static.
reducedMotion.matches = true
dispatch(reducedMotion, 'change', {})
dispatch(doc, 'pointerover', { pointerType: 'mouse', target: btnMic, relatedTarget: doc.body })
assert.equal(gfMic._paused, true)
reducedMotion.matches = false

// ID namespacing across two eye-blink instances.
const gfEye1 = btnEye1.querySelector('svg[data-ultraviolet-gf]')
const gfEye2 = btnEye2.querySelector('svg[data-ultraviolet-gf]')
const ids1 = gfEye1.querySelectorAll('[id]').map(n => n.getAttribute('id'))
const ids2 = gfEye2.querySelectorAll('[id]').map(n => n.getAttribute('id'))
assert.ok(ids1.length > 0 && ids2.length > 0)
assert.notEqual(ids1[0], ids2[0])

// React rerender: dictate switches to transcribing spinner -> restores original spinner.
iconMic.setAttribute('class', 'animate-spin')
iconMic.setAttribute('data-pixel-icon', 'loader')
flushRaf()
assert.equal(btnMic.querySelector('svg[data-ultraviolet-gf]'), null)
assert.equal(iconMic.hasAttribute('data-ultraviolet-gf-hidden'), false)

// An overlay route may cover a still-mounted landing. Restore stock icons there
// until it closes, but do not touch the persistent Chats/Agents sidebar.
doc.documentElement.setAttribute('data-route-covered', '')
flushRaf()
assert.equal(!!btnSend.querySelector('svg[data-ultraviolet-gf]'), false)
assert.ok(btnNewChat.querySelector('svg[data-ultraviolet-gf]'))
doc.documentElement.removeAttribute('data-route-covered')
flushRaf()
assert.ok(btnSend.querySelector('svg[data-ultraviolet-gf]'))

// Cleanup on theme deactivation and plugin disposal.
doc.documentElement.dataset.hermesTheme = 'other'
flushRaf()
assert.equal(doc.body.querySelectorAll('svg[data-ultraviolet-gf]').length, 0)

doc.documentElement.dataset.hermesTheme = 'ultraviolet-accent-3366ff'
flushRaf()
assert.ok(doc.body.querySelectorAll('svg[data-ultraviolet-gf]').length > 0)
for (const d of disposers) d()
assert.equal(doc.body.querySelectorAll('svg[data-ultraviolet-gf]').length, 0)

// Validate all mapped keys exist and all 106 catalog entries pass defensive validation.
const T = sandbox.__TEST__
const mappedKeys = new Set([
  ...Object.values(T.GENTLEFACE_EXACT),
  ...Object.values(T.GENTLEFACE_ALIASES),
  ...Object.values(T.GENTLEFACE_PIXEL_ALIASES),
  ...Object.values(T.GENTLEFACE_SETTINGS_PIXEL_ALIASES)
])
for (const key of mappedKeys) {
  assert.ok(Object.prototype.hasOwnProperty.call(T.GENTLEFACE_MOTIONS, key), `mapped key ${key} missing`)
}
const testCache = new Map()
for (const key of Object.keys(T.GENTLEFACE_MOTIONS)) {
  assert.ok(T.parseValidatedGentlefaceSvg(key, testCache), `catalog entry ${key} must validate`)
}

console.log('ALL UPDATED GENTLEFACE + ICON SIZING TESTS PASSED', {
  inlinedMotions: Object.keys(vendorMotions).length,
  uniqueMappedMotions: mappedKeys.size
})
