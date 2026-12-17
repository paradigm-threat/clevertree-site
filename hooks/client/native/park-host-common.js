/**
 * Park-native boot for clevertree.net.
 * Gateway injects this as park-host-common.js when data-relay-park-native is present.
 * CleverScript shells stay in hooks/client/components; embeds upgrade via *.host.js.
 */
(function (global) {
  'use strict'
  if (typeof global.__fbScheduleParkNativeReupgrade !== 'function') {
    global.__fbScheduleParkNativeReupgrade = function (fn) {
      if (typeof fn === 'function') {
        try {
          fn()
        } catch (e) {}
        if (global.document && global.document.addEventListener) {
          global.document.addEventListener('relay-soft-hydrate', function () {
            try {
              fn()
            } catch (e2) {}
          })
        }
      }
    }
  }

  function ensureBrandHeadLinks() {
    try {
      if (!global.document || !global.document.head) return
      var head = global.document.head
      if (head.querySelector('link[data-ct-brand-icons="1"]')) return

      function addLink(attrs) {
        var el = global.document.createElement('link')
        for (var k in attrs) {
          if (Object.prototype.hasOwnProperty.call(attrs, k)) {
            el.setAttribute(k, attrs[k])
          }
        }
        el.setAttribute('data-ct-brand-icons', '1')
        head.appendChild(el)
      }

      addLink({ rel: 'icon', href: '/favicon.ico', sizes: 'any' })
      addLink({
        rel: 'icon',
        type: 'image/png',
        sizes: '32x32',
        href: '/favicon-32x32.png',
      })
      addLink({
        rel: 'icon',
        type: 'image/png',
        sizes: '16x16',
        href: '/favicon-16x16.png',
      })
      addLink({ rel: 'apple-touch-icon', href: '/apple-touch-icon.png' })
      addLink({ rel: 'manifest', href: '/site.webmanifest' })

      if (!head.querySelector('meta[name="theme-color"]')) {
        var theme = global.document.createElement('meta')
        theme.name = 'theme-color'
        theme.content = '#041619'
        head.appendChild(theme)
      }

      // Share card when gateway SEO has no catalog poster for `/`.
      if (!head.querySelector('meta[property="og:image"]')) {
        var og = global.document.createElement('meta')
        og.setAttribute('property', 'og:image')
        og.content = 'https://clevertree.net/logo/og.png'
        head.appendChild(og)
        var tw = global.document.createElement('meta')
        tw.setAttribute('name', 'twitter:image')
        tw.content = 'https://clevertree.net/logo/og.png'
        head.appendChild(tw)
      }
    } catch (e) {}
  }

  ensureBrandHeadLinks()

  // Tip pins — gateway still injects older TreeGrow.host.js?v=9 in HTML.
  // Load tip hosts now and again after gateway scripts so tip sizing wins.
  var hosts = [
    '/hooks/client/native/TreeGrow.host.js?v=10',
    '/hooks/client/native/ChatEmbed.host.js?v=2',
    '/hooks/client/native/SongWalkerEmbed.host.js?v=2',
  ]

  function loadHost(src, forceReload) {
    if (!global.document) return
    if (!forceReload && global.document.querySelector('script[src="' + src + '"]')) {
      return
    }
    // Gateway may already inject an older ?v= host. Still load the tip host so
    // custom-element / sizing fixes win after the cached host.
    var base = src.split('?')[0]
    var forceTip =
      (base.indexOf('TreeGrow.host.js') >= 0 ||
        base.indexOf('ChatEmbed.host.js') >= 0 ||
        base.indexOf('SongWalkerEmbed.host.js') >= 0) &&
      src.indexOf('?v=') >= 0
    if (!forceTip && !forceReload) {
      var existing = global.document.querySelectorAll('script[src]')
      for (var i = 0; i < existing.length; i++) {
        var s = existing[i].getAttribute('src') || ''
        if (s.indexOf(base) >= 0) return
      }
    }
    var el = global.document.createElement('script')
    // Unique query on late reload so the browser does not reuse a stale body.
    el.src = forceReload ? src + (src.indexOf('?') >= 0 ? '&' : '?') + 'late=1' : src
    el.async = false
    el.setAttribute('data-ct-park-host', '1')
    global.document.head.appendChild(el)
  }

  for (var h = 0; h < hosts.length; h++) {
    loadHost(hosts[h], false)
  }

  function reloadTipHosts() {
    for (var i = 0; i < hosts.length; i++) {
      if (hosts[i].indexOf('TreeGrow.host.js') >= 0) {
        loadHost(hosts[i], true)
      }
    }
  }

  function heroTreeHeightPx() {
    var vh = 800
    try {
      vh = global.innerHeight || (global.document && global.document.documentElement
        ? global.document.documentElement.clientHeight
        : 800)
    } catch (e) {}
    if (!(vh > 80)) vh = 800
    var h = Math.round(Math.min(vh * 0.68, 760))
    return h < 320 ? 320 : h
  }

  function forceHeroTreeBox() {
    if (!global.document) return
    var nodes = global.document.querySelectorAll(
      'ct-tree-grow.ct-tree-hero, .ct-tree-canvas.ct-tree-hero, [data-relay-park-native="ct-tree-grow"][data-size="hero"]',
    )
    var aspect = 520 / 400
    for (var i = 0; i < nodes.length; i++) {
      var host = nodes[i]
      var parent = host.parentElement
      var pw = parent && parent.clientWidth ? parent.clientWidth : 0
      if (!(pw > 40)) {
        try {
          pw = global.innerWidth || 360
        } catch (e0) {
          pw = 360
        }
        // stacked hero: account for page padding
        if (pw > 48) pw = pw - 32
      }
      var h = heroTreeHeightPx()
      // Keep the grow aspect inside the column so mobile does not overflow.
      var maxH = Math.floor(pw / aspect)
      if (maxH > 0 && h > maxH) h = maxH
      if (h < 260) h = 260
      try {
        host.style.setProperty('display', 'block', 'important')
        host.style.setProperty('box-sizing', 'border-box', 'important')
        host.style.setProperty('width', '100%', 'important')
        host.style.setProperty('max-width', '100%', 'important')
        host.style.setProperty('height', h + 'px', 'important')
        host.style.setProperty('min-height', Math.min(300, h) + 'px', 'important')
        host.style.setProperty('overflow', 'hidden', 'important')
        host.style.setProperty('margin-left', '0', 'important')
        host.style.setProperty('margin-right', 'auto', 'important')
      } catch (e1) {}
      var canvas = host.querySelector('canvas')
      if (!canvas) continue
      try {
        canvas.style.setProperty('display', 'block', 'important')
        canvas.style.setProperty('width', '100%', 'important')
        canvas.style.setProperty('max-width', '100%', 'important')
        canvas.style.setProperty('height', '100%', 'important')
        canvas.style.setProperty('min-height', Math.min(300, h) + 'px', 'important')
      } catch (e2) {}
      // Restart when undersized, overflowing, or not yet grown with fillView
      // (an older unversioned grow-hill-tree.js may have started first).
      var tooSmall = canvas.height > 0 && canvas.height < h - 40
      var tooWide = canvas.clientWidth > pw + 24
      var needFill = host._ctTreeFillView !== 1
      if (tooSmall || tooWide || needFill || host.clientHeight + 24 < h) {
        try {
          if (typeof canvas._growStop === 'function') canvas._growStop()
        } catch (e3) {}
        canvas._ctGrowStarted = false
        if (typeof global.growHillTree === 'function') {
          try {
            global.growHillTree(canvas, {
              duration: 14000,
              delay: 0,
              leafPalette: 'aspen',
              habit: 0.45,
              branchiness: 0.55,
              clickable: true,
              shade: true,
              fillView: true,
              viewPad: 10,
            })
            canvas._ctGrowStarted = true
            host._ctTreeFillView = 1
          } catch (e4) {}
        }
      }
    }
  }

  function ensureGrowScript(done) {
    // Tip grow script with fillView — replace a stale unversioned copy if needed.
    if (typeof global.growHillTree === 'function' && global.__ctGrowHillVer === 6) {
      if (typeof done === 'function') done()
      return
    }
    if (global.document.querySelector('script[data-ct-grow-hill-ver="6"]')) {
      var n = 0
      var t = global.setInterval(function () {
        n += 1
        if ((typeof global.growHillTree === 'function' && global.__ctGrowHillVer === 6) || n > 40) {
          global.clearInterval(t)
          if (typeof done === 'function') done()
        }
      }, 50)
      return
    }
    var s = global.document.createElement('script')
    s.src = '/js/grow-hill-tree.js?v=hero6'
    s.setAttribute('data-ct-grow-hill-tree', '1')
    s.setAttribute('data-ct-grow-hill-ver', '6')
    s.onload = function () {
      if (typeof done === 'function') done()
    }
    s.onerror = function () {
      if (typeof done === 'function') done()
    }
    global.document.head.appendChild(s)
  }

  function scheduleHeroTreeFix() {
    ensureGrowScript(function () {
      forceHeroTreeBox()
    })
    try {
      global.setTimeout(function () {
        ensureGrowScript(forceHeroTreeBox)
      }, 200)
      global.setTimeout(function () {
        ensureGrowScript(forceHeroTreeBox)
      }, 700)
      global.setTimeout(function () {
        ensureGrowScript(forceHeroTreeBox)
      }, 1800)
      global.addEventListener('resize', function () {
        global.setTimeout(forceHeroTreeBox, 100)
      })
    } catch (e) {}
  }

  try {
    global.setTimeout(reloadTipHosts, 500)
    global.setTimeout(reloadTipHosts, 1600)
    if (global.document.readyState === 'loading') {
      global.document.addEventListener('DOMContentLoaded', scheduleHeroTreeFix)
    } else {
      scheduleHeroTreeFix()
    }
  } catch (e) {}
})(typeof globalThis !== 'undefined' ? globalThis : this)
