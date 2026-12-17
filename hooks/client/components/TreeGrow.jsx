import React from 'react'

/**
 * CleverScript stub for the portfolio hillside tree.
 * CleverScript cannot parse hyphenated custom-element tags in JSX, so the stub
 * emits a div placeholder; TreeGrow.host.js defines <ct-tree-grow> and upgrades.
 * variant="logo" → compact brand mark
 * variant="hero" → left/hero grow over landscape (default figure otherwise)
 */
export default function TreeGrow(props) {
  const p = props || {}
  const raw = p.variant
  const variant = raw === 'logo' ? 'logo' : raw === 'hero' ? 'hero' : 'figure'
  const title = variant === 'logo' ? 'Clevertree' : 'A tree grows'
  const className =
    variant === 'logo'
      ? 'ct-tree-canvas ct-tree-logo'
      : variant === 'hero'
        ? 'ct-tree-canvas ct-tree-hero'
        : 'ct-tree-canvas'
  // CleverScript hydrate loads this module with a bust query; pull tip
  // park-host-common (hero sizing) under a fresh URL so gateway ?v=55 cache
  // cannot keep a stale shrink-to-340 host forever.
  try {
    const g = globalThis
    if (g && g.document && !g.__ctTreeHeroFixBoot) {
      g.__ctTreeHeroFixBoot = 1
      const s = g.document.createElement('script')
      s.src = '/hooks/client/native/park-host-common.js?v=treehero1'
      s.async = true
      g.document.head.appendChild(s)
    }
  } catch (e) {}
  const canvas = (
    <div
      className={className}
      data-relay-park-native="ct-tree-grow"
      data-size={variant}
      aria-label={title + ' — click to regrow'}
    />
  )
  if (variant === 'logo' || variant === 'hero') {
    return canvas
  }
  return (
    <figure className="ct-tree-figure" aria-label={title}>
      {canvas}
      <figcaption className="ct-muted ct-tree-caption">
        Knowledge grows like a tree. Click to regrow.
      </figcaption>
    </figure>
  )
}
