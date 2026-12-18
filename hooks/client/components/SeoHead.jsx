import React from 'react'

const SITE = 'https://clevertree.net'
const DEFAULT_IMAGE = SITE + '/assets/og-social.png'

const HOIST = `(function(){var d=document;var els=d.querySelectorAll('[data-ct-seo]');for(var i=0;i<els.length;i++){var el=els[i];if(el.parentNode===d.head){continue;}if(el.tagName==='TITLE'){var ht=d.head.querySelector('title');if(ht){ht.textContent=el.textContent;el.parentNode.removeChild(el);continue;}}var key=el.getAttribute('name')?'meta[name="'+el.getAttribute('name')+'"]':el.getAttribute('property')?'meta[property="'+el.getAttribute('property')+'"]':el.getAttribute('rel')?'link[rel="'+el.getAttribute('rel')+'"]':'';var old=key?d.head.querySelector(key):null;if(old){d.head.removeChild(old);}d.head.appendChild(el);}})();`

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
