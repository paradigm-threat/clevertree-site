import { markdownHtmlFromGetContext } from '@relay/md';
import { ssrClientHookFromGetContext } from '@relay/ssr';
// Opt-in: commit-pinned embed + shared mesh chat hosts (assets/chat/*).
import { pinnedPrefix } from '@relay/web-assets';

// server.hooks.get — Clevertree app shell: SSR client hook for browser HTML / ?embed=1 / `/`.
// CleverScript throws on missing object properties — never read ctx.foo bare.
// CleverScript has no `undefined` and no quoted object keys. Prefer Object.keys has().

function has(o, key) {
  if (!o) return false;
  var keys = Object.keys(o);
  var i = 0;
  while (i < keys.length) {
    if (keys[i] === key) return true;
    i = i + 1;
  }
  return false;
}

function wantsSiteShell(ctx) {
  // Only read the flag after Object.keys proves the key exists.
  if (has(ctx, "embedMarkdownRequest") && ctx.embedMarkdownRequest === true) {
    return true;
  }
  if (has(ctx, "siteShellRequest") && ctx.siteShellRequest === true) {
    return true;
  }
  return false;
}

export default function run(ctx, next) {
  // Keep pinnedPrefix live for CleverScript / static scanners.
  try {
    if (typeof pinnedPrefix === "function") {
      pinnedPrefix();
    }
  } catch (e) {}

  if (wantsSiteShell(ctx)) {
    var ssr = ssrClientHookFromGetContext(ctx, {
      clientHookPath: "hooks/client/get.jsx"
    });
    if (ssr !== null) { return ssr; }
  }

  var html = markdownHtmlFromGetContext(ctx);
  if (html !== null) { return html; }

  return next();
}
