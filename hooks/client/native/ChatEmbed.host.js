/**
 * ct-chat-embed → Clevertree Chat launcher (IRC + SI), not the retired board widget.
 */
(function (global) {
  'use strict'

  var TAG = 'ct-chat-embed'
  var NATIVE = 'ct-chat-embed'
  var API_BASE = 'https://api.clevertree.chat'
  var SCRIPTS = [
    API_BASE + '/fronts/room/context-tags.js',
    API_BASE + '/fronts/room/channel-route.js',
    API_BASE + '/fronts/room/clevertree-room.js?v=chatif2',
    API_BASE + '/fronts/room/chat-launcher.js?v=chatif2',
  ]
  var CSS = [
    API_BASE + '/fronts/room/tokens.css',
    API_BASE + '/fronts/room/clevertree-room.css?v=chatif2',
  ]

  function ensureCss() {
    if (!global.document) return
    CSS.forEach(function (href, i) {
      var id = 'ct-room-css-' + i
      if (global.document.getElementById(id)) return
      var link = global.document.createElement('link')
      link.id = id
      link.rel = 'stylesheet'
      link.href = href
      global.document.head.appendChild(link)
    })
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var existing = global.document.querySelector('script[data-ct-src="' + src + '"]')
      if (existing) {
        resolve()
        return
      }
      var s = global.document.createElement('script')
      s.src = src
      s.async = false
      s.setAttribute('data-ct-src', src)
      s.onload = function () {
        resolve()
      }
      s.onerror = function () {
        reject(new Error(src))
      }
      global.document.head.appendChild(s)
    })
  }

  function ensureJs(done) {
    ensureCss()
    var chain = Promise.resolve()
    SCRIPTS.forEach(function (src) {
      chain = chain.then(function () {
        return loadScript(src)
      })
    })
    chain.then(function () {
      if (done) done()
    }).catch(function () {
      if (done) done()
    })
  }

  function buildChatEmbed(props) {
    props = props || {}
    var el = global.document.createElement('div')
    el.className = 'ct-chat-embed'
    var btn = global.document.createElement('button')
    btn.type = 'button'
    btn.className = 'ct-chat-open'
    btn.textContent = props.title || 'Open chat'
    btn.onclick = function () {
      ensureJs(function () {
        if (global.ClevertreeChatLauncher) {
          global.ClevertreeChatLauncher.open({
            url: global.location && global.location.href,
            topicId: 0,
            apiBase: API_BASE,
          })
        }
      })
    }
    el.appendChild(btn)
    return el
  }

  function upgrade(node) {
    if (!node || node.getAttribute('data-ct-upgraded') === '1') return
    node.setAttribute('data-ct-upgraded', '1')
    var built = buildChatEmbed({
      path: node.getAttribute('data-path') || '/',
      title: node.getAttribute('data-title') || 'Open chat',
    })
    node.innerHTML = ''
    node.appendChild(built)
  }

  function scan() {
    var nodes = global.document.querySelectorAll(TAG + ', [data-relay-park-native="' + NATIVE + '"]')
    for (var i = 0; i < nodes.length; i++) upgrade(nodes[i])
  }

  function boot() {
    ensureJs(function () {
      scan()
      if (global.ClevertreeChatLauncher && !global.__ctChatFabMounted) {
        global.__ctChatFabMounted = true
        global.ClevertreeChatLauncher.mountButton(null, {
          apiBase: API_BASE,
          url: global.location && global.location.href,
        })
      }
    })
  }

  if (global.document) {
    if (global.document.readyState === 'loading') {
      global.document.addEventListener('DOMContentLoaded', boot)
    } else {
      boot()
    }
  }

  try {
    var park = global.__fbParkNativeRegistry
    if (park && typeof park.register === 'function') {
      park.register(NATIVE, buildChatEmbed)
      park.register(TAG, buildChatEmbed)
    }
  } catch (e) {}
})(typeof window !== 'undefined' ? window : this)
