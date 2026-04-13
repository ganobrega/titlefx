# TitleFX repository rules

## Core principles

- Purpose: format browser tab titles via presets and, when window/document exist, apply them to document.title, with optional animation and favicon/status.
- Two layers: preset() in src/preset.ts is pure (strings only). The titlefx facade in src/shell.ts orchestrates DOM effects (title, animation, favicon, window state).
- SSR / no DOM: without window and document, titlefx.preset(name, options) only returns the formatted string; it does not persist state or touch the environment.
- Browser singleton: internal state lives on window.__titlefx_state__; window.titlefx points at the same API (useful for debugging and framework-agnostic use).

## API contract

- titlefx.preset(name, options?) returns string
  - Without options: returns the preset template (string with {…} placeholders); does not apply a title.
  - With options: computes the final title; with DOM also updates document.title, animation, and favicon per options.
- titlefx.dispose() returns void
  - DOM only: stops animation, restores document.title and favicon captured on first apply, clears internal state. Keeps window.titlefx on the API object.
- titlefx.debug(overrideTitle?) returns TitlefxDebugReport
  - Evaluates title length and approximate visual width (or the passed string) against desktop tab limits; does not mutate the document.

Additional exported functions (animation and debug) are wired through src/index.ts via re-exports from animate.ts and debug.ts (see docs/api/index.md).

## Constraints and normalization

- Text inputs: values are coerced with String(...) where applicable; relevant parts are trimmed when building segments and separators.
- Separators: separator is normalized to spaces around trim(separator); defaults: default uses -; notifications and progress use the bullet character when omitted.
- prefix / suffix: after trim, get one trailing or leading space when non-empty.
- Counters (notifications.count, progress.count): clampCount yields integer >= 0; non-finite becomes 0.
- Tab limits (debug only; presets do not truncate): comfort ~55 characters, recommended max 60 characters (TITLE_TAB_MAX_CHARS), visual budget ~70 units (TITLE_TAB_MAX_VISUAL_UNITS).

## Presets

Names (TitlePresetName): default, media, notifications, progress, custom.

Preset templates when called without options:

- default: {pre}{title}{separator}{brand}{suf}
- media: {pre}{content} - {author} | {brand}{suf}
- notifications: {pre}({count}) {brand}{separator}{context}{suf}
- progress: {pre}[{count}%] {brand}{separator}{context}{suf}
- custom: {template}

- default: if title is empty, context is used.
- custom: replaces {key} with object values; {pre}, {suf}, {separator} have special formatting; template aliases pre/suf.

Options common to all presets:

- prefix, suffix, separator (where the preset uses a separator)
- animate, animation ("loop" | "bounce" | "blink"), speed ("slow" | "normal" | "fast")
- status: boolean (same as "warning") or "error" | "warning" | "info" | "success" — favicon badge; requires an existing link[rel~=icon]
- icon: URL/path resolved with document.baseURI for favicon / badge source

## Animations

- Types supported in the shell: loop, bounce, blink (there is no marquee API name in code; the README may describe a marquee-like effect informally).
- Visible tab: requestAnimationFrame; in background: timers plus visibilitychange to keep pacing and catch up delayed ticks.

## Favicon

- Icon loading for the badge may use fetch and Promises internally (favicon.ts); the package's public surface stays synchronous for what it exports to consumers (preset / dispose).

## Good practices (aligned with the guide)

- Centralize preset calls in typed helpers instead of scattering raw option objects.
- To stop animation without restoring the original title: call preset again without animate / animation (or animate: false), or use a static helper.
- For a full reset (original title + favicon): titlefx.dispose().
- Use titlefx.debug() when iterating on long titles or emoji-heavy strings.

## Avoid / do not assume

- Do not treat the library as DOM-free: in the browser it depends on document for the main path.
- Do not assume automatic truncation to 60 characters in formatting; limits are guidance via debug only.
- Do not promise async on the main API; async effects stay encapsulated (favicon).
- Do not add presets or change templates without updating types in preset.ts, exports, and docs under docs/.

## Monorepo

- Publishable library: repo root `package.json` + `src/`; build output `dist/`. Docs: `docs/` (VitePress; alias points at `src/index.ts`).
- Releases: Changesets (see .github/contributing.md).
