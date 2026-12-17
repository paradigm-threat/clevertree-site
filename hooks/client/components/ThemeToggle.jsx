import React from 'react'
import { setCurrentTheme, getCurrentTheme, isClientLive } from '@clevertree/style-internal'
import { IconMoon, IconSun } from 'hooks/client/components/Icons.jsx'

function readSystemDark() {
  try {
    const g = globalThis
    if (!g || !g.matchMedia) return false
    return g.matchMedia('(prefers-color-scheme: dark)').matches === true
  } catch (e) {
    return false
  }
}

function resolveTheme() {
  const stored = getCurrentTheme()
  if (stored === 'dark' || stored === 'light') return stored
  return readSystemDark() ? 'dark' : 'light'
}

/**
 * Theme toggle — SSR starts disabled; `pt-client-only` lets relay-runtime
 * enable the button after soft hydrate (SSR shell is kept, so isClientLive
 * re-renders do not replace this node). Do not close over isClientLive in
 * onClick — that would stay false from the first hydrate pass forever.
 */
export default function ThemeToggle() {
  const live = isClientLive() === true
  const resolved = resolveTheme()
  const next = resolved === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      id="ct-theme-toggle"
      className="ct-icon-btn pt-client-only"
      title={live ? 'Toggle theme' : 'Theme toggle available after page loads'}
      disabled={!live}
      dataTheme={next}
      onClick={() => {
        setCurrentTheme(next)
      }}
    >
      {resolved === 'dark' ? <IconSun /> : <IconMoon />}
    </button>
  )
}
