# Browser singleton (TitleFX)

This note explains only the rules section about unique browser state and what window stores.

## Two different ideas

1. Single API object in the bundled JavaScript

   The module exports one titlefx object (default export). Every import titlefx from "titlefx" in the same document gets the same reference. That is normal ES module behavior: one shared instance, not a class you instantiate with new each time.

2. Per-tab state stored on window

   Only when window and document exist (a real browser environment), the library also writes to window to remember what was applied in this tab and to allow use outside your bundled code.

## What lives on window

Internal state key: the string __titlefx_state__ used as a property on window (in code: window with that key; the spec does not give it a special name).

That state object holds, among other things:

- originalTitle: document.title captured on the first apply with options (so dispose can restore)
- lastTitle: last title built by the preset
- lastPreset and lastOptions: preset name and options used (useful for inspection)
- animation: animation state (frames, index, timer / requestAnimationFrame handles)
- originalFaviconHref and faviconSourceHref: original icon href and the source used to draw the badge

Convenience property: window.titlefx points at the same API object you import. That lets you call window.titlefx.preset(...) from the DevTools console or in snippets without going through the bundler import.

## When this is written

- When the module finishes loading in the browser: if there is a DOM, window.titlefx is set to the API (eager attach).
- After each titlefx.preset(...) with options and DOM: the object under __titlefx_state__ is replaced with a new one; window.titlefx is assigned again to the same API (same reference, just reaffirmed).
- In titlefx.dispose(): the __titlefx_state__ entry is removed; title and favicon return to baseline; window.titlefx still points at the API (so you can use or inspect it again).

## What singleton does not mean here

- It is not a global lock across sites: each tab has its own window and its own state.
- It does not mean the pure preset (string-only) uses window: without DOM, none of this is touched.

## Why import if window.titlefx already exists

Import remains the right approach in the app: types, tree-shaking, tests without window, and explicit code. window.titlefx is extra for debugging and for cases where something external needs the same instance without a module.

## One-sentence summary

There is one API object per module load on the page; in the browser it also exposes mutable session state under a key on window and mirrors the API reference on window.titlefx for convenience and inspection.
