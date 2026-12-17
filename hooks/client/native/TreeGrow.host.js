/**
 * Web host + custom element for ct-tree-grow (portfolio hillside tree).
 * CleverScript stub: hooks/client/components/TreeGrow.jsx
 * Grower: /js/grow-hill-tree.js (no other platforms yet).
 */
(function (global) {
  'use strict'

  var GROW_SRC = '/js/grow-hill-tree.js?v=hero6'
  var TAG = 'ct-tree-grow'
  var NATIVE = 'ct-tree-grow'
  // Bump when sizing logic changes so a later tip host can replace a
  // gateway-pinned older TreeGrow.host.js that already defined the element.
  var HOST_VER = 12
  // grow-hill-tree.js virtual canvas aspect (TREE_VW / TREE_VH)
  var ASPECT = 520 / 400

  function loadGrowScript(done) {
    if (typeof global.growHillTree === 'function') {
      done()
      return
    }
    if (global.document.querySelector('script[data-ct-grow-hill-tree="1"]')) {
      var n = 0
      var t = global.setInterval(function () {
        n += 1
        if (typeof global.growHillTree === 'function' || n > 50) {
          global.clearInterval(t)
          done()
        }
      }, 100)
      return
    }
    var s = global.document.createElement('script')
    s.src = GROW_SRC
    s.setAttribute('data-ct-grow-hill-tree', '1')
    s.onload = function () {
      done()
    }
    s.onerror = function () {
      done()
    }
    global.document.head.appendChild(s)
  }

  function readReduce() {
    try {
      return !!(
        global.matchMedia &&
        global.matchMedia('(prefers-reduced-motion: reduce)').matches
      )
    } catch (e) {
      return false
    }
  }

  function startGrow(canvas) {
    if (!canvas || canvas._ctGrowStarted) return
    if (typeof global.growHillTree !== 'function') return
    canvas._ctGrowStarted = true
    global.growHillTree(canvas, {
      reduce: readReduce(),
      duration: 14000,
      delay: 200,
      leafPalette: 'aspen',
      habit: 0.45,
      branchiness: 0.55,
      clickable: true,
      shade: true,
      fillView: true,
      viewPad: 10,
    })
  }

  function sizeKind(host) {
    var size = (host && host.getAttribute('data-size')) || ''
    if (size === 'logo' || size === 'hero' || size === 'figure') return size
    var cls = String((host && host.className) || '')
    if (cls.indexOf('ct-tree-logo') >= 0) return 'logo'
    if (cls.indexOf('ct-tree-hero') >= 0) return 'hero'
    return 'figure'
  }

  function viewportHeight() {
    try {
      var h = global.innerHeight || 0
      if (h > 80) return h
      if (global.document && global.document.documentElement) {
        h = global.document.documentElement.clientHeight || 0
      }
      return h > 80 ? h : 800
    } catch (e) {
      return 800
    }
  }

  function measureBox(host) {
    var kind = sizeKind(host)
    var parent = host.parentElement
    var pw = parent && parent.clientWidth ? parent.clientWidth : 0
    var box = 360
    var height = 220
    if (kind === 'logo') {
      box = 120
      height = 120
    } else if (kind === 'hero') {
      // Fill the hero column; height tracks the viewport so the tree reads
      // as a landscape focal point on desktop and mobile Chromium alike.
      var vh = viewportHeight()
      height = Math.round(Math.min(vh * 0.68, 760))
      if (height < 320) height = 320
      var wantW = Math.round(height * ASPECT)
      if (pw > 40) {
        box = Math.min(pw, Math.max(wantW, Math.round(pw * 0.92)))
        // If the column is narrower than aspect, keep height in proportion.
        if (box < wantW) {
          height = Math.max(300, Math.round(box / ASPECT))
        }
      } else {
        box = wantW
      }
    } else {
      box = pw > 80 ? Math.min(pw, 400) : 360
      height = 220
    }
    return { kind: kind, box: box, height: height }
  }

  function ensureCanvas(host) {
    var m = measureBox(host)
    host.style.display = 'block'
    host.style.boxSizing = 'border-box'
    if (m.kind === 'hero') {
      // Let theme.yaml (!important) own hero size so a gateway-pinned older
      // host cannot shrink the tree with inline 340×280 styles.
      host.style.width = ''
      host.style.height = ''
      host.style.minWidth = '0'
      host.style.maxWidth = '100%'
      host.style.minHeight = ''
      host.style.marginLeft = '0'
      host.style.marginRight = 'auto'
      host.style.flexShrink = '0'
    } else {
      host.style.width = m.box + 'px'
      host.style.maxWidth = '100%'
      host.style.height = m.height + 'px'
      host.style.minHeight = ''
      if (m.kind === 'logo') {
        host.style.minWidth = '96px'
        host.style.flexShrink = '0'
      }
    }
    var canvas = host.querySelector('canvas')
    if (!canvas) {
      canvas = global.document.createElement('canvas')
      canvas.setAttribute('role', 'img')
      var label = host.getAttribute('aria-label') || 'A tree grows — click to regrow'
      canvas.setAttribute('aria-label', label)
      host.appendChild(canvas)
    }
    canvas.style.display = 'block'
    if (m.kind === 'hero') {
      canvas.style.width = ''
      canvas.style.height = ''
      canvas.style.minHeight = ''
    } else {
      canvas.style.width = '100%'
      canvas.style.height = m.height + 'px'
      canvas.style.minHeight = ''
    }
    // Prefer measured CSS box after layout for resize comparisons.
    var cssW = host.clientWidth || m.box
    var cssH = host.clientHeight || m.height
    host._ctTreeBox = cssW + 'x' + cssH
    return canvas
  }

  function stopGrow(canvas) {
    if (!canvas) return
    if (typeof canvas._growStop === 'function') {
      try {
        canvas._growStop()
      } catch (e) {}
    }
    canvas._ctGrowStarted = false
  }

  function attachResize(host) {
    if (!host || host._ctTreeResizeBound) return
    host._ctTreeResizeBound = true
    var timer = null
    var onResize = function () {
      if (timer) global.clearTimeout(timer)
      timer = global.setTimeout(function () {
        timer = null
        if (!host.isConnected) return
        var m = measureBox(host)
        var next = m.box + 'x' + m.height
        if (next !== (host._ctTreeBox || '')) {
          bootHost(host)
        }
      }, 120)
    }
    try {
      if (typeof global.ResizeObserver === 'function') {
        var ro = new global.ResizeObserver(onResize)
        var parent = host.parentElement
        if (parent) ro.observe(parent)
        else ro.observe(host)
        host._ctTreeRo = ro
      }
    } catch (e) {}
    try {
      global.addEventListener('resize', onResize)
      host._ctTreeWinResize = onResize
    } catch (e2) {}
  }

  function bootHost(host) {
    if (!host) return
    var m = measureBox(host)
    var nextKey = m.box + 'x' + m.height
    var prevKey = host._ctTreeBox || ''
    var canvas = host.querySelector('canvas')
    var verOk = host._ctTreeHostVer === HOST_VER
    // Skip only when this host version already grew the measured layout box.
    if (
      verOk &&
      canvas &&
      canvas._ctGrowStarted &&
      canvas.width > 40 &&
      prevKey === nextKey
    ) {
      attachResize(host)
      return
    }
    if (canvas && canvas._ctGrowStarted) {
      stopGrow(canvas)
    }
    host._ctTreeHostVer = HOST_VER
    canvas = ensureCanvas(host)
    host.setAttribute('data-ct-tree-upgraded', '1')
    attachResize(host)
    loadGrowScript(function () {
      var run = function () {
        // Re-measure after layout; soft hydrate / flex can change parent width.
        var again = measureBox(host)
        var key = again.box + 'x' + again.height
        if (host._ctTreeBox !== key) {
          canvas = ensureCanvas(host)
        }
        startGrow(canvas)
      }
      if (global.requestAnimationFrame) {
        global.requestAnimationFrame(function () {
          global.requestAnimationFrame(run)
        })
      } else {
        global.setTimeout(run, 0)
      }
    })
  }

  function buildTreeGrow(props) {
    var el = global.document.createElement(TAG)
    if (props) {
      var cls = props.className || props['class']
      if (cls) el.className = String(cls)
      var label = props['aria-label'] || props.ariaLabel
      if (label) el.setAttribute('aria-label', String(label))
      var size = props['data-size'] || props.size
      if (size) el.setAttribute('data-size', String(size))
    }
    el.setAttribute('data-relay-park-native', NATIVE)
    // connectedCallback will boot; also kick immediately for replaceChildren paths
    global.setTimeout(function () {
      bootHost(el)
    }, 0)
    return el
  }

  function upgradePlaceholders() {
    try {
      var nodes = global.document.querySelectorAll(
        '[data-relay-park-native="' + NATIVE + '"]',
      )
      for (var i = 0; i < nodes.length; i++) {
        var host = nodes[i]
        if (host.tagName && host.tagName.toLowerCase() === TAG) {
          bootHost(host)
          continue
        }
        if (host.getAttribute('data-ct-tree-upgraded') === '1') continue
        var built = buildTreeGrow({
          className: host.className,
          'aria-label': host.getAttribute('aria-label'),
          'data-size': host.getAttribute('data-size'),
        })
        host.replaceWith(built)
      }
    } catch (e) {}
  }

  function defineElement() {
    if (!global.customElements) return
    if (global.customElements.get(TAG)) return
    global.customElements.define(
      TAG,
      class extends global.HTMLElement {
        connectedCallback() {
          bootHost(this)
        }
        disconnectedCallback() {
          var canvas = this.querySelector('canvas')
          stopGrow(canvas)
          try {
            if (this._ctTreeRo) this._ctTreeRo.disconnect()
          } catch (e) {}
          try {
            if (this._ctTreeWinResize) {
              global.removeEventListener('resize', this._ctTreeWinResize)
            }
          } catch (e2) {}
        }
      },
    )
  }

  function register() {
    defineElement()
    var reg = global.__relayRegisterParkNative
    if (typeof reg === 'function') {
      reg(NATIVE, buildTreeGrow)
      reg(TAG, buildTreeGrow)
    }
    upgradePlaceholders()
    // Gateway may inject an older pinned TreeGrow.host.js?v=N after this file.
    // Re-apply tip sizing once the DOM has settled.
    try {
      if (!global.__ctTreeGrowVerTimer) {
        global.__ctTreeGrowVerTimer = global.setTimeout(function () {
          global.__ctTreeGrowVerTimer = null
          upgradePlaceholders()
        }, 400)
      }
    } catch (e) {}
  }

  function boot() {
    register()
    var n = 0
    var t = global.setInterval(function () {
      register()
      n += 1
      if (typeof global.__relayRegisterParkNative === 'function' || n > 80) {
        global.clearInterval(t)
      }
    }, 50)
    var sched = global.__fbScheduleParkNativeReupgrade
    if (typeof sched === 'function') {
      sched(function () {
        register()
      })
    }
  }

  if (typeof global.document !== 'undefined') {
    if (global.document.readyState === 'loading') {
      global.document.addEventListener('DOMContentLoaded', boot)
    } else {
      boot()
    }
  } else {
    register()
  }
})(typeof globalThis !== 'undefined' ? globalThis : this)
