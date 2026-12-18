import React from 'react'

const SITE = 'https://clevertree.net'
const DEFAULT_IMAGE = SITE + '/assets/og-social.png'

/* CleverScript SSR HTML-escapes < > & and double quotes inside <script>; keep HOIST free of them. */
const HOIST = `(function(){var d=document;var Q=String.fromCharCode(34);function sel(tag,attr,v){return tag+'['+attr+'='+Q+v+Q+']';}Array.prototype.forEach.call(d.querySelectorAll('[data-ct-seo]'),function(el){if(el.parentNode===d.head){return;}if(el.tagName==='TITLE'){var ht=d.head.querySelector('title');if(ht){ht.textContent=el.textContent;el.parentNode.removeChild(el);return;}}var n=el.getAttribute('name');var p=el.getAttribute('property');var r=el.getAttribute('rel');var key=n?sel('meta','name',n):p?sel('meta','property',p):r?sel('link','rel',r):'';var old=key?d.head.querySelector(key):null;if(old){d.head.removeChild(old);}d.head.appendChild(el);});})();`

/* Relay SSR shell <head> is shared across paths; emit per-page crawl/share meta in the body and hoist it.
 * CleverScript throws on missing props: callers must pass title, description, path, and type. */
export default function SeoHead(props) {
  const title = props.title
  const description = props.description
  const url = SITE + props.path
  const image = DEFAULT_IMAGE
  const type = props.type

  return (
    <>
      <title data-ct-seo="1">{title}</title>
      <meta data-ct-seo="1" name="description" content={description} />
      <link data-ct-seo="1" rel="canonical" href={url} />
      <meta data-ct-seo="1" property="og:type" content={type} />
      <meta data-ct-seo="1" property="og:site_name" content="Clevertree" />
      <meta data-ct-seo="1" property="og:title" content={title} />
      <meta data-ct-seo="1" property="og:description" content={description} />
      <meta data-ct-seo="1" property="og:url" content={url} />
      <meta data-ct-seo="1" property="og:image" content={image} />
      <meta data-ct-seo="1" property="og:image:width" content="1200" />
      <meta data-ct-seo="1" property="og:image:height" content="630" />
      <meta data-ct-seo="1" name="twitter:card" content="summary_large_image" />
      <meta data-ct-seo="1" name="twitter:title" content={title} />
      <meta data-ct-seo="1" name="twitter:description" content={description} />
      <meta data-ct-seo="1" name="twitter:image" content={image} />
      <script>{HOIST}</script>
    </>
  )
}
