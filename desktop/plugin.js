/**
 * Hermes Ultraviolet: warm near-black, vivid violet, light Inter
 * headlines over Mona Sans text with IBM Plex Mono labels, tight corners,
 * flat panels, solid accent highlights, and a dithered wing over a new chat.
 *
 * One theme, light and dark, registered through the Desktop plugin SDK. The look
 * comes from the "Hermes Desktop" design references in
 * ../references/hermes-desktop (colours and type counted from that source).
 *
 * Nearly everything goes through the SDK's theme fields and the app's own CSS
 * variables: the redesigned shell's --portal-* tokens (type, shape, surfaces,
 * brand) and its artwork layer (--artwork-*), which it leaves empty. Some rules
 * lean on app markup by class, not SDK API: `.portal-page-hero` takes the grain
 * band off, and the "Print details" rules (page rule, selected rows, your
 * messages, red/green offset) use the page-header, nav-row, session-row,
 * user-message and tab-indicator classes. If a Desktop update renames one, that
 * detail goes back to the app's look and nothing else changes.
 *
 * The WebGL backdrop, custom accent control, print rule, hover icons and
 * landing label are installed and cleaned up by this theme plugin.
 *
 * Mona Sans ships inside the app. Inter and IBM Plex Mono come from Google
 * Fonts (one stylesheet request when the theme is applied); offline, headlines
 * fall back to Mona Sans and labels to the system mono.
 */

import { THEMES_AREA } from '@hermes/plugin-sdk'

const PLUGIN = { id: 'hermes-ultraviolet', name: 'Hermes Ultraviolet' }

const NAME = 'ultraviolet'

// The theme itself, or an accent retint of it: picking an accent colour renames the
// active theme to `ultraviolet-accent-<hex>`.
const T = `:root:is([data-hermes-theme="${NAME}"], [data-hermes-theme^="${NAME}-accent-"])`

/* ── Palette ─────────────────────────────────────────────────────────────── */

// The classic light palette uses the default accent directly. Classic dark
// uses a lighter violet for links and strokes against the near-black ground.
const DEFAULT_ACCENT = '#8700FF'
const BLUE_CHOICE = '--ultraviolet-blue-choice'
const INK = {
  blue: '#0000F2',
  link: '#7FA2FF',
  linkHover: '#A9C0FF',
  violetInk: '#C19AFF',
  attention: '#EDFF45'
}

const DARK = {
  background: '#141412',
  foreground: '#F3F3EE',
  card: '#1B1B19',
  cardForeground: '#F3F3EE',
  muted: '#232321',
  mutedForeground: '#A6A69E',
  popover: '#1B1B19',
  popoverForeground: '#F3F3EE',
  primary: INK.violetInk,
  primaryForeground: '#0A0A14',
  secondary: '#232321',
  secondaryForeground: '#F3F3EE',
  accent: '#232321',
  accentForeground: '#F3F3EE',
  border: '#2F2F2C',
  input: '#3A3A36',
  ring: INK.violetInk,
  midground: INK.violetInk,
  midgroundForeground: '#0A0A14',
  composerRing: INK.violetInk,
  destructive: '#FF6B5E',
  destructiveForeground: '#141412',
  sidebarBackground: '#171715',
  sidebarBorder: '#2F2F2C',
  userBubble: '#232321',
  userBubbleBorder: '#2F2F2C'
}

const LIGHT = {
  background: '#F4F4EF',
  foreground: '#141412',
  card: '#FBFBF8',
  cardForeground: '#141412',
  muted: '#EAEAE4',
  mutedForeground: '#5E5E57',
  popover: '#FBFBF8',
  popoverForeground: '#141412',
  primary: DEFAULT_ACCENT,
  primaryForeground: '#FFFFFF',
  secondary: '#EAEAE4',
  secondaryForeground: '#141412',
  accent: '#E4E4DD',
  accentForeground: '#141412',
  border: '#DCDCD5',
  input: '#CFCFC7',
  ring: DEFAULT_ACCENT,
  midground: DEFAULT_ACCENT,
  midgroundForeground: '#FFFFFF',
  composerRing: DEFAULT_ACCENT,
  destructive: '#C8322F',
  destructiveForeground: '#FFFFFF',
  sidebarBackground: '#EFEFEA',
  sidebarBorder: '#DCDCD5',
  userBubble: '#EAEAE4',
  userBubbleBorder: '#DCDCD5'
}

const DARK_TERMINAL = {
  foreground: '#F3F3EE',
  cursor: INK.link,
  selectionBackground: '#7FA2FF40',
  black: '#141412',
  red: '#FF6B5E',
  green: '#7ED79B',
  yellow: INK.attention,
  blue: INK.link,
  magenta: '#B9A2FF',
  cyan: '#6FD3E0',
  white: '#C9C9C2',
  brightBlack: '#6B6B65',
  brightRed: '#FF8F85',
  brightGreen: '#A2E6B7',
  brightYellow: '#F4FF8A',
  brightBlue: INK.linkHover,
  brightMagenta: '#CFC0FF',
  brightCyan: '#9BE2EC',
  brightWhite: '#F3F3EE'
}

const LIGHT_TERMINAL = {
  foreground: '#141412',
  cursor: INK.blue,
  selectionBackground: '#0000F226',
  black: '#141412',
  red: '#C8322F',
  green: '#18794E',
  yellow: '#8A6A00',
  blue: INK.blue,
  magenta: '#7A3FD1',
  cyan: '#00788A',
  white: '#6B6B65',
  brightBlack: '#4A4A45',
  brightRed: '#E0473F',
  brightGreen: '#1F9460',
  brightYellow: '#A88200',
  brightBlue: '#3A46FF',
  brightMagenta: '#9257E0',
  brightCyan: '#0592A8',
  brightWhite: '#141412'
}

/* ── Type ────────────────────────────────────────────────────────────────── */

// Text and controls: Mona Sans, the face the app bundles for its redesign, so
// it is there offline. Inter follows it for the classic shell's fallbacks.
const SANS = "'Mona Sans', 'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
const MONO = "'IBM Plex Mono', ui-monospace, 'SF Mono', 'Cascadia Mono', Consolas, monospace"

const TYPOGRAPHY = {
  fontSans: SANS,
  fontMono: MONO,
  fontUrl:
    'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@300;400;500;600&display=swap'
}

/* ── CSS ─────────────────────────────────────────────────────────────────── */

// The redesigned shell (<html data-shell="portal">) is painted from --portal-*
// tokens. A plugin theme is a "custom skin" there ([data-custom-skin]), and the
// shell's own custom-skin rules sit at the same specificity as a plain scoped
// rule, so this theme's rules carry :root twice to win without !important.
const P = `:root:root[data-shell='portal'][data-custom-skin]:is([data-hermes-theme="${NAME}"], [data-hermes-theme^="${NAME}-accent-"])`
const BACKDROP = `${P} body:has(> [data-ultraviolet-wing])`

const CSS = `
/* ═══ Variables only: the app's own knobs, no markup ═══════════════════════ */

${T} {
  /* Classic shell: 0.5rem x 0.625 = 5px for small controls. */
  --radius-scalar: 0.625;
  /* Key caps in the theme's mono, as the sidebar's and the reference's are;
     the app's default is the system face, which only the command palette kept. */
  --dt-font-kbd: ${MONO};
  /* Fields are flat like everything else: no recessed top shadow. */
  --dt-input-inset: none;
}

${P} {
  /* Type: light Inter for display, as the reference's 36-44px headlines are;
     Mona Sans for body text and controls; the theme's IBM Plex Mono for the
     signal voice. A face picked in Appearance still leads both. */
  --portal-font-display: var(--dt-font-chosen, 'Inter'), var(--dt-font-sans);
  --portal-font-body: var(--dt-font-chosen, 'Mona Sans'), var(--dt-font-sans);
  --portal-weight-display: 300;
  --portal-weight-light: 300;
  --portal-weight-regular: 400;
  --portal-weight-medium: 500;
  --portal-weight-semibold: 600;
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --portal-tracking-title: -0.02em;
  --portal-tracking-overview: -0.02em;
  --portal-tracking-display: -0.02em;
  --portal-tracking-caption: 0.08em;
  --portal-tracking-chip: 0.06em;
  --portal-sidebar-wordmark-tracking: -0.02em;
  /* The nav's brand line: Inter is wider than the display face it replaces,
     so one step down keeps "Hermes Agent" whole in the 200px rail. */
  --portal-type-display-sm-size: 1rem;
  --portal-sidebar-row-weight: 400;
  --portal-sidebar-action-weight: 500;
  --portal-sidebar-label-glyph: 1.1875rem;

  /* Shape: the reference's 5px controls, 6px surfaces and cards, 8px floating. */
  --portal-radius-chip: 3px;
  --portal-radius-control: 5px;
  --portal-radius-card: 6px;
  --portal-radius-tile: 8px;
  --portal-radius-surface: 6px;
  --portal-radius-floating: 8px;
  --portal-radius-panel: 8px;
  --portal-radius-composer: 6px;
  --portal-radius-composer-control: 5px;
  --portal-radius-frame: 8px;
  --portal-radius-settings-link: 6px;
  --portal-radius-settings-nav-row: 5px;
  --portal-sidebar-machine-radius: 6px;
  --portal-sidebar-agent-radius: 6px;
  --portal-sidebar-popover-radius: 8px;
  --portal-sidebar-count-radius: 3px;

  /* Flat, as the reference is: no film grain on the panels, no CRT texture or
     drop shadow on the agent cards. */
  --artwork-panel-noise: linear-gradient(transparent);
  --artwork-stage-noise: linear-gradient(transparent);
  --portal-sidebar-agent-texture-opacity: 0;
  --portal-sidebar-agent-shadow: 0 0 transparent;
  --portal-shadow-workspace: none;
  --portal-shadow-workspace-highlight: none;

  /* Keep the selected hue, but soften its fills and keep text readable. */
  --portal-raw-violet: ${DEFAULT_ACCENT};
  --ultraviolet-accent-source: var(--ultraviolet-custom-accent, var(--portal-raw-accent));
  --portal-surface-brand: oklch(from var(--ultraviolet-accent-source) calc(.24 + l * .28) calc(c * .60) h);
  --portal-text-on-brand: #F3F3EE;
  --portal-raw-accent-ink-light: oklch(from var(--ultraviolet-accent-source) .46 calc(c * .60) h);
  --portal-raw-accent-ink-dark: oklch(from var(--ultraviolet-accent-source) .73 calc(c * .48) h);
  --portal-composer-cta-fill: var(--portal-surface-brand);
  --portal-composer-cta-ink: var(--portal-text-on-brand);
  --portal-spectrum-red: var(--portal-surface-brand);
  --portal-spectrum-yellow: color-mix(in oklab, var(--portal-surface-brand) 70%, var(--portal-text-brand));

  /* The window canvas is the stage's own ground, so rails and stage read as one
     surface and only the chat column and cards step up. */
  --portal-skin-window: var(--theme-background-seed);
  --portal-surface-stage: var(--theme-background-seed);

  /* No window art: the shell's artwork layer stays empty so the WebGL dithered
     backdrop shines cleanly through both new chats and active conversations. */
  --artwork-image: linear-gradient(transparent);
  --portal-surface-stage-veil: transparent;
  --portal-surface-stage-veil-conversation: transparent;
}

/* Hermes uses no data-portal-accent attribute for both a fresh default and an
   explicit Blue selection. Only an explicit selection restores the blue. */
${P}:not([data-portal-accent]) {
  --portal-raw-accent: var(${BLUE_CHOICE}, var(--portal-raw-violet));
}

/* Pages with a hero band (an agent, Account & Plan, Machines) keep a flat top,
   as every page in the reference does: the band's grain is the texture this
   theme takes off everywhere else. Its box stays, so the layout is unchanged. */
${P} .portal-page-hero {
  background: none;
}

${P}.dark {
  /* The reference's three text greys, pinned instead of mixed. */
  --ui-text-primary: #F3F3EE;
  --ui-text-secondary: #C9C9C2;
  --ui-text-tertiary: #A6A69E;
  --ui-text-quaternary: #8E8E87;
  --portal-text-secondary: #C9C9C2;
  --portal-text-tertiary: #A6A69E;
  --portal-text-quaternary: #8E8E87;

  --portal-stroke-hairline: #2F2F2C;
  --portal-stroke-divider: #2F2F2C;
  --portal-stroke-control: #3A3A36;
  --portal-stroke-field: #3A3A36;

  --portal-sidebar-background: ${DARK.sidebarBackground};
  --ultraviolet-chats-backdrop-gain: 1.4;
  --portal-composer-fill: color-mix(in oklab, color-mix(in oklab, var(--portal-surface-brand) 16%, ${DARK.sidebarBackground}) 46%, transparent);
  --ultraviolet-user-bubble-fill: color-mix(in oklab, var(--portal-surface-brand) 60%, transparent);
  --portal-surface-card: ${DARK.card};
  --portal-surface-selected: #232321;

  /* The blocking marker, and the warning badge it inks: on its own dim tint,
     not the app's brown pill. */
  --portal-status-attention: ${INK.attention};
  --portal-badge-warn-fill: color-mix(in srgb, ${INK.attention} 14%, ${DARK.background});

  /* Danger in the theme's one red. */
  --portal-text-danger: ${DARK.destructive};
  --portal-status-error-ink: ${DARK.destructive};

  /* Status-bar chips are solid tiles, like the theme's other controls. */
  --portal-status-chip-fill: ${DARK.card};

  --ui-inline-code-background: #232321;
  --ui-inline-code-foreground: #F3F3EE;
  --ui-selection-background: color-mix(in srgb, var(--portal-text-brand) 24%, transparent);
}

${P} .ultraviolet-accent-picker {
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  font-size: var(--portal-type-ui-size);
  color: var(--portal-text-secondary);
}
${P} .ultraviolet-accent-picker label {
  display: inline-flex;
  align-items: center;
  gap: .375rem;
}
${P} .ultraviolet-accent-picker input[type='color'] {
  width: 2rem;
  height: 2rem;
  padding: .2rem;
  border: 1px solid var(--portal-stroke-control);
  border-radius: var(--portal-radius-control);
  cursor: pointer;
}
${P} .ultraviolet-accent-picker button {
  color: inherit;
  text-decoration: underline;
  cursor: pointer;
}

${P}:not(.dark) {
  --ui-text-primary: #141412;
  --ui-text-secondary: #3B3B37;
  --ui-text-tertiary: #5E5E57;
  --ui-text-quaternary: #6E6E67;
  --portal-text-secondary: #3B3B37;
  --portal-text-tertiary: #5E5E57;
  --portal-text-quaternary: #6E6E67;

  --portal-stroke-hairline: ${LIGHT.border};
  --portal-stroke-divider: ${LIGHT.border};
  --portal-stroke-control: ${LIGHT.input};
  --portal-stroke-field: ${LIGHT.input};

  --portal-sidebar-background: ${LIGHT.sidebarBackground};
  --portal-composer-fill: color-mix(in oklab, color-mix(in oklab, var(--portal-surface-brand) 10%, ${LIGHT.card}) 54%, transparent);
  --ultraviolet-user-bubble-fill: color-mix(in oklab, var(--portal-surface-brand) 72%, transparent);
  --portal-surface-card: ${LIGHT.card};
  --portal-surface-selected: #E4E4DD;

  /* Danger in the theme's light red: the app's #FF7373 is a dark-mode ink and
     reads 2.6:1 on this ground. */
  --portal-text-danger: ${LIGHT.destructive};
  --portal-status-error-ink: ${LIGHT.destructive};

  --portal-status-chip-fill: ${LIGHT.card};

  --ui-inline-code-background: #EAEAE4;
  --ui-inline-code-foreground: #141412;
  --ui-selection-background: color-mix(in srgb, var(--portal-text-brand) 16%, transparent);
}

/* A new chat: the composer sits below the middle, under the wing. Same query
   as the app's centring rule; the offset is capped at 12% of the stage so a
   short window keeps its balance. */
@container chat-stage (min-height: 34rem) {
  ${P} [data-chat-landing='true'] [data-redesigned-composer]:not([data-popped-out]) {
    top: calc(50% - 0.9375rem + min(6rem, 12cqh));
  }
}

/* The open Git drawer supplies its own vertical padding. Move the shell's
   top inset below the divider so the row is centered and the input clears it. */
${P} [data-portal-composer] [data-slot='composer-surface']:has(> .status-drawer:not([data-collapsed]) .coding-status-bar) {
  padding-block-start: 0;

  & > [data-slot='composer-fade'] {
    margin-block-start: .375rem;
  }
}

/* Keep the placeholder and typed text in sync at every chat text scale. */
${P} [data-portal-composer] :is([data-slot='composer-rich-input'], .portal-composer-placeholder) {
  font-size: calc(var(--portal-type-composer-size) * var(--chat-text-scale-relative, 1) - 1pt);
}

/* Translucent composer without the dark fade/shadow behind or around the dock. */
${P} [data-slot='composer-dock'][data-redesigned-composer]:not([data-popped-out])::before {
  content: none !important;
  display: none !important;
}
${P} [data-slot='composer-dock'][data-redesigned-composer],
${P} [data-slot='composer-dock'][data-redesigned-composer] [data-slot='composer-root'],
${P} [data-slot='composer-dock'][data-redesigned-composer] .portal-composer-shell {
  background: transparent !important;
  background-image: none !important;
  box-shadow: none !important;
}
${P} [data-portal-composer] [data-slot='composer-surface'] {
  background-color: var(--portal-composer-fill) !important;
  backdrop-filter: blur(10px) saturate(115%);
  -webkit-backdrop-filter: blur(10px) saturate(115%);
  box-shadow: none !important;
}

/* Remove the opaque shadow bar rendered beneath sticky scrolled user prompts. */
${P} [data-slot='aui_sticky-prompt-edge'] {
  display: none !important;
}

/* On a new chat, replace the large "Welcome back." heading with a compact
   device / agent line directly above the composer. */
${P} [data-chat-landing='true'] .discovery-landing-greeting[data-moment] {
  display: none !important;
}
${P} .ultraviolet-landing-target {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin-block-end: 0.5rem;
  padding-inline: 0.35rem;
  font-family: var(--portal-font-signal, ${MONO});
  font-size: 0.75rem;
  line-height: 1.3;
  letter-spacing: 0.04em;
  color: var(--portal-text-tertiary);
  user-select: none;
}
${P} .ultraviolet-landing-target .ultraviolet-landing-sep {
  opacity: 0.5;
}
${P} .ultraviolet-landing-target .ultraviolet-landing-agent {
  color: var(--ui-text-secondary);
  font-weight: 500;
}

/* One window-wide layer beneath the shell and its routes. Clear only their
   base paint, not the cards, controls, or modal surfaces above it. */
${BACKDROP} {
  isolation: isolate;
}
${BACKDROP} :is([data-slot='sidebar-wrapper'], [data-contrib-shell], [data-slot='global-nav'], [data-chat-surface], [data-slot='page-toolbar'], [data-slot='developer-rail'], [data-overlay-surface][data-page-surface]),
${BACKDROP} [data-tree-group]:not([data-pane-host], [data-composer-owner]),
${BACKDROP} [data-overlay-surface][data-page-surface] > div > [data-glass-raised] {
  background: transparent;
}
/* Blur the same backdrop behind Chats, including the machine and agent groups
   whose sticky headers otherwise paint an opaque grey layer over it. */
${BACKDROP} .portal-sidebar {
  --portal-sidebar-background: transparent;
  --portal-sidebar-machine-fill: transparent;
  --portal-sidebar-agent-fill: transparent;
  --portal-sidebar-agent-fill-open: transparent;
  background: transparent;
  backdrop-filter: blur(2px) brightness(var(--ultraviolet-chats-backdrop-gain, 1));
}
${BACKDROP} :is([data-page-surface], [data-zone-page]) :is(.page-sidebar-panel, [data-tour='overlay-nav']),
${BACKDROP} [data-tree-group]:not([data-pane-host], [data-composer-owner]):is([data-zone-pane='files'], [data-zone-pane='review'], [data-zone-pane^='preview-tile']) {
  background: color-mix(in srgb, var(--portal-sidebar-background) 38%, transparent);
}
/* Match the host's rail offset to the visual width, without changing its
   expanded width, native-control minimum, or button hit areas. */
${P}[data-global-nav-collapsed='true'] {
  --portal-rail-width: 74px !important;
}
${P}[data-global-nav-collapsed='true'] [data-slot='global-nav'][data-collapsed='true'] {
  max-inline-size: var(--portal-rail-width);
  padding-inline: .5625rem;
}
/* The illustration is still clipped to the new-chat landing. */
${P}:not([data-route-covered]) [data-chat-surface][data-chat-landing='true'] {
  anchor-name: --ultraviolet-wing-stage;
}
${P}:not([data-route-covered]) [data-chat-surface][data-chat-landing='true'] [data-redesigned-composer]:not([data-popped-out]) {
  anchor-name: --ultraviolet-composer;
}
/* Preserve Hermes's --portal-toast-floor anchor on active-chat composers. */
${P}:not([data-route-covered]) [data-chat-surface]:not([data-chat-landing='true']) [data-redesigned-composer]:not([data-popped-out]) {
  anchor-name: --portal-toast-floor, --ultraviolet-composer;
}

/* ═══ Print details and highlights ═════════════════════════════════════════
   The page rule comes from the script ("Print inks" below), drawn in the
   theme's blue (or the picked accent) at one device pixel per dot. */

/* Page titles a step larger, over a blue rule that is solid for a third of its
   length and then breaks into dots. */
${P} .portal-page-header-title h1 {
  font-size: 3rem;
  letter-spacing: -0.035em;
}
/* Keep the rule inside the header grid so it reserves its own space. */
${P} .portal-page-header-block::after {
  content: '';
  margin-block-start: .5rem;
  width: min(100%, calc(900 * var(--ultraviolet-px, 1px)));
  height: calc(2 * var(--ultraviolet-px, 1px));
  background: var(--ultraviolet-rule, linear-gradient(90deg, var(--portal-text-brand) 35%, transparent)) 0 0 / 100% 100% no-repeat;
  opacity: .68;
  image-rendering: pixelated;
  pointer-events: none;
}

/* Share the app's exact accent and contrasting text with the composer button. */
${P} .portal-nav-row[aria-current='page'],
${P} .portal-session-row[aria-current='page'] {
  background: var(--portal-surface-brand);
  color: var(--portal-text-on-brand);
  --portal-nav-count-ink: var(--portal-text-on-brand);
  --portal-sidebar-row-selected-ink: var(--portal-text-on-brand);
  --portal-sidebar-meta: var(--portal-text-on-brand);
  box-shadow: none;
}

/* Translucent theme-colored user chat bubbles so the backdrop shows softly behind them. */
${P} .composer-human-message {
  background: var(--ultraviolet-user-bubble-fill);
  color: var(--portal-text-on-brand);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

${P} .composer-human-message a {
  color: inherit;
  text-decoration: underline;
}

/* Misregistration marks what is active: red a pixel above, green a pixel
   below, as on the wing. The selected tab's underline, and the filled button
   in a page header. */
${P} .portal-page-tabs-indicator {
  background: var(--portal-text-brand);
  box-shadow: 0 -1px 0 var(--ultraviolet-red), 0 1px 0 var(--ultraviolet-green);
}
${P} .portal-page-header-actions [data-variant='default'] {
  box-shadow: -1px -1px 0 var(--ultraviolet-red), 1px 1px 0 var(--ultraviolet-green);
}
${P}.dark {
  --ultraviolet-red: #9A5055;
  --ultraviolet-green: #438364;
}
${P}:not(.dark) {
  --ultraviolet-red: #AC625B;
  --ultraviolet-green: #498568;
}

${T} ::selection {
  background: var(--ui-selection-background);
}

/* Windows top-right window controls: preserve the app's original button
   backgrounds and original glyphs, just make the glyphs slightly larger. */
${T} [data-window-controls] > button .codicon,
${P} [data-window-controls] > button .codicon {
  font-size: 0.9375rem !important;
}
${T} [data-window-controls] > button :is(.codicon-chrome-maximize, .codicon-chrome-restore),
${P} [data-window-controls] > button :is(.codicon-chrome-maximize, .codicon-chrome-restore) {
  font-size: 0.8125rem !important;
}

/* Sidebar icons: scale up icons across the global navigation rail and the
   chats/sessions sidebar (including New chat, search, project folders, and actions). */
${P} [data-slot='global-nav'] .portal-nav-row-icon {
  width: calc(var(--nav-glyph-size, 1rem) + 4px);
  height: calc(var(--nav-glyph-size, 1rem) + 4px);
  font-size: calc(var(--nav-glyph-size, 1rem) + 4px);
}
${P} [data-slot='global-nav'] .portal-nav-row-icon :is(.codicon[class*='codicon-'], [data-pixel-icon], .ultraviolet-gf-icon, .portal-rail-robot) {
  width: 100%;
  height: 100%;
  font-size: calc(var(--nav-glyph-size, 1rem) + 4px);
}
${P} .portal-sidebar .portal-nav-row-icon {
  width: 1.25rem;
  height: 1.25rem;
  font-size: 1.25rem;
}
${P} .portal-sidebar .portal-new-session-main :is(.portal-new-session-icon, .ultraviolet-gf-icon) {
  width: 1.25rem;
  height: 1.25rem;
  font-size: 1.25rem;
}
${P} .portal-sidebar .portal-sidebar-search-toggle :is(svg, .codicon),
${P} .portal-sidebar .portal-sidebar-search > :is(svg, .codicon) {
  width: 1.2rem;
  height: 1.2rem;
  font-size: 1.2rem;
}
${P} .portal-sidebar .portal-project-icon {
  width: 1.125rem;
  height: 1.125rem;
  font-size: 1.125rem !important;
}
${P} .portal-sidebar .portal-project-chevron {
  width: 0.9375rem;
  height: 0.9375rem;
}
${P} .portal-sidebar :is(.portal-project-actions, .portal-agent-actions, .portal-section-actions) button :is(svg, .codicon) {
  width: 1.0625rem;
  height: 1.0625rem;
  font-size: 1.0625rem !important;
}

/* Composer send and dictate buttons: larger icons with optical centering for
   Gentleface's 15x15-in-16x16 viewBox coordinates. */
${P} [data-portal-composer] .portal-composer-send:has(.ultraviolet-gf-icon) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
${P} [data-portal-composer] .portal-composer-send .ultraviolet-gf-icon {
  width: 1.375rem;
  height: 1.375rem;
  font-size: 1.375rem !important;
}
${P} [data-portal-composer] .portal-composer-send .ultraviolet-gf-icon[data-ultraviolet-gf='arrow-up-flap'] {
  transform: translate(3.125%, 3.125%);
}
${P} [data-portal-composer] .portal-composer-mic .ultraviolet-gf-icon {
  width: 1.25rem;
  height: 1.25rem;
  font-size: 1.25rem !important;
}
${P} [data-portal-composer] .portal-composer-mic .ultraviolet-gf-icon[data-ultraviolet-gf='mic-level'] {
  transform: translateX(3.125%);
}

/* Gentleface SMIL icon replacements: hide the original icon non-destructively
   so React can still reconcile or unmount it, and let app sizing utilities win. */
${T} [data-ultraviolet-gf-hidden='1'] {
  display: none !important;
}
:where(${T} .ultraviolet-gf-icon) {
  display: inline-block;
  width: 1em;
  height: 1em;
  vertical-align: middle;
  flex-shrink: 0;
  color: currentColor;
}
`
/* ── The wing: the app's own wing, dithered, over a new chat ──────────────── */

// A new chat shows the app's own wing (the redesign's "Wing" window art) above
// the composer, exactly as wide as the composer and following it as the window
// resizes. It is reprinted in the theme's ultramarine as an ordered dither,
// with red and green misregistered a pixel along its outer edge like a
// two-pass riso print, over a faint dithered mist that fills the whole stage.
// The wing breathes and a slow wave runs out along its feathers; the pointer is
// a lens (dots fill in and the inks split apart around it; the mist thickens
// while it moves and settles when it rests),
// a fast move or a click sends a ripple through it, and its tip lifts or dips a
// little toward the pointer.
//
// The art is not copied into the theme: the app's stylesheet names its own
// file, which is read once into a WebGL texture. If an update renames or drops
// it, there is simply no wing. The canvas is in the plugin's own layer in
// <body>, which CSS anchor positioning lays over the new chat's stage; it is
// 0x0 whenever no new chat is on screen. The theme's CSS moves the composer
// down and names the two anchors.

const WING = {
  cell: 1, // CSS px per dither cell (snapped to whole device pixels)
  fps: 30,
  gap: 20, // CSS px between the wing and the composer
  minWidth: 280, // CSS px: a narrower composer gets no wing
  headroom: 16, // CSS px kept clear above the wing's tip
  texture: [1024, 512] // power of two, so the GPU can mipmap the art
}

// Offset inks per mode. The main ink follows the selected accent.
const WING_INKS = {
  dark: { red: '#9A5055', green: '#438364', gain: 1 },
  light: { red: '#AC625B', green: '#498568', gain: 1.25 }
}

// The URL of the app's wing art, as its own stylesheet gives it (the build
// adds a hash to the name). Its ghost and thumbnail variants are skipped.
function findWingArt() {
  for (const sheet of document.styleSheets) {
    let rules
    try {
      rules = sheet.cssRules
    } catch {
      continue
    }
    const stack = [...rules]
    while (stack.length) {
      const rule = stack.pop()
      if (rule.cssRules) stack.push(...rule.cssRules)
      for (const match of rule.cssText.matchAll(/url\(["']?([^"')]*artwork-wing-[^"')]*\.avif)["']?\)/g)) {
        const file = match[1].split('/').pop()
        if (!/ghost|thumb/.test(file)) return new URL(match[1], sheet.href || document.baseURI).href
      }
    }
  }
  return null
}

// Read the art, crop it to the drawing, and find its shoulder (the drawing's
// lowest-left point), the pivot it breathes and turns on.
async function loadWingArt(url) {
  const image = new Image()
  image.src = url
  await image.decode()
  const w = image.naturalWidth
  const h = image.naturalHeight
  const probe = document.createElement('canvas')
  probe.width = w
  probe.height = h
  const g = probe.getContext('2d', { willReadFrequently: true })
  g.drawImage(image, 0, 0)
  const data = g.getImageData(0, 0, w, h).data
  let x0 = w, y0 = h, x1 = 0, y1 = 0, px = 0, py = 0, corner = -Infinity
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] < 16) continue
      if (x < x0) x0 = x
      if (x > x1) x1 = x
      if (y < y0) y0 = y
      if (y > y1) y1 = y
      if (y - x > corner) {
        corner = y - x
        px = x
        py = y
      }
    }
  }
  if (x1 <= x0 || y1 <= y0) throw new Error('empty art')
  const bw = x1 - x0 + 1
  const bh = y1 - y0 + 1
  const [W, H] = WING.texture
  const scale = Math.min(W / bw, H / bh)
  const out = document.createElement('canvas')
  out.width = W
  out.height = H
  const o = out.getContext('2d')
  o.imageSmoothingQuality = 'high'
  o.drawImage(image, x0, y0, bw, bh, 0, 0, bw * scale, bh * scale)
  return {
    canvas: out,
    used: [(bw * scale) / W, (bh * scale) / H],
    aspect: bh / bw,
    pivot: [(px - x0) / bw, (py - y0) / bh]
  }
}

const WING_VERTEX = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`

const WING_FRAGMENT = `
precision highp float;
uniform sampler2D uArt;
uniform vec2 uRes;      // canvas px
uniform float uCell;    // CSS px per canvas px: the sizes below are in CSS px
uniform vec2 uAnchor;   // the shoulder, canvas px
uniform vec2 uWing;     // the drawing's size, canvas px
uniform vec2 uPivot;    // the shoulder, in the drawing's uv
uniform vec2 uUsed;     // the share of the texture the drawing fills
// Time enters only as phases and offsets wrapped in JS: a raw clock grows without
// bound, and after hours on screen sin() and the noise hash lose precision on the GPU.
uniform vec4 uPhase;    // breath, second breath, bend, feather wave (radians)
uniform float uRuffle;  // the ruffle's phase (radians)
uniform vec3 uWave;     // backdrop wave drift x, y and travelling swell phase (radians)
uniform float uTick;    // the dust's frame, six a second
uniform vec3 uPointer;  // canvas px, presence 0..1
uniform float uHalo;    // 0..1 cursor halo strength (fades out when cursor is still)
uniform float uGlowSpeed; // 0..1 latched movement speed for cursor glow brightness
uniform vec4 uTrail[8]; // xy: captured point, z: opacity, w: link to the next older point
uniform float uSpeed;   // eased pointer speed 0..1
uniform float uLean;    // turn toward the pointer
uniform vec2 uCentre;   // the middle of the feathers, canvas px
uniform float uReveal;  // 0..1 since the backdrop appeared
uniform float uWingReveal; // 0..1 since the wing appeared on a new chat
uniform float uWingVis; // 0..1 visibility of the wing (1 on new chat, 0 in active chat)
uniform vec4 uWingClip; // new-chat stage bounds (left, top, right, bottom) in canvas px
uniform vec3 uInk;
uniform vec3 uRed;
uniform vec3 uGreen;
uniform float uGain;    // ink weight: light ground needs more dots to read the same

float bayer2(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }
// Without sin: at large inputs sin loses precision on the GPU and the sin hash
// falls into diagonal bands of zeros, which print as streaks and discs of dust.
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) { return 0.55 * vnoise(p) + 0.3 * vnoise(p * 2.03 + 7.1) + 0.15 * vnoise(p * 4.1 + 3.3); }

vec2 turn(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }

// Distance from point p to line segment a-b, plus parameter h in 0..1 along the segment.
float segDist(vec2 p, vec2 a, vec2 b, out float h) {
  vec2 pa = p - a, ba = b - a;
  float l2 = dot(ba, ba);
  h = l2 > 0.001 ? clamp(dot(pa, ba) / l2, 0.0, 1.0) : 0.0;
  return length(pa - ba * h);
}

// Sampled on every pixel and masked after: a texture read inside a branch has
// no defined derivatives where neighbouring pixels take the other path, and some
// GPUs (Apple's, through ANGLE) then read a coarse mip there, which printed the
// drawing's box edges as dotted lines.
vec4 art(vec2 uv) {
  vec4 t = texture2D(uArt, clamp(uv, 0.0, 1.0) * uUsed);
  vec2 inside = step(vec2(0.0), uv) * step(uv, vec2(1.0));
  return t * inside.x * inside.y;
}

// Where a screen point lands on the art.
vec2 wingUv(vec2 p, float extra) {
  vec2 q = p - uAnchor;
  float r = length(q) / uWing.x;
  // Breath, a slow bend that travels out to the tips, and the turn toward the pointer.
  float breath = 0.035 * sin(uPhase.x) + 0.012 * sin(uPhase.y + 1.0);
  float bend = 0.05 * r * sin(uPhase.z - r * 3.2);
  q = turn(q, breath + bend + uLean + extra * r);
  vec2 uv = uPivot + q / uWing;
  // A slow wave runs out along the feathers, strongest toward the tip.
  uv.y += sin(uv.x * 9.0 - uPhase.w) * 0.006 * uv.x;
  return uv;
}

// The art's coverage is its ink: its engraved shading is in the alpha.
float density(vec4 t) { return t.a; }

// The three inks at a point, each sampled where its pass landed, and the
// blue pass's coverage.
vec4 inks(vec2 p, vec2 split) {
  // A fast pointer shakes the feathers, the tip most.
  float r = length(p - uAnchor) / uWing.x;
  float ruffle = r * r * 0.03 * uSpeed * sin(uRuffle - r * 18.0);
  vec2 base = wingUv(p, ruffle);
  vec2 s = split / uWing;
  vec4 blue = art(base);
  // Red lands above the blue pass and green below it, as in the app's own art.
  return vec4(density(art(base + s)), density(art(base - s * 0.8)), density(blue), blue.a);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 at = p;

  // The pointer lens: inks split apart radially around it and the dots fill in.
  vec2 toPointer = at - uPointer.xy;
  float toLen = length(toPointer);
  float near = uPointer.z * (1.0 - smoothstep(0.0, 220.0, toLen * uCell));
  vec2 toDir = toLen > 0.001 ? toPointer / toLen : vec2(0.0);
  vec2 split = (vec2(0.5, 1.5) + toDir * near * 5.5 + vec2(uSpeed * 4.5, 0.0)) / uCell;

  float inWingZone = step(uWingClip.x, p.x) * step(uWingClip.y, p.y) * step(p.x, uWingClip.z) * step(p.y, uWingClip.w);
  vec3 d = vec3(0.0);
  float red = 0.0;
  float green = 0.0;
  if (uWingVis > 0.001) {
    vec4 ink = inks(at, split);
    d = ink.rgb * uGain;

    // Grow out from the shoulder on arrival.
    float reach = length(at - uAnchor) / max(uWing.x * 1.1, 1.0);
    d *= clamp(uWingReveal * 1.6 - reach * 0.6, 0.0, 1.0) * uWingVis * inWingZone;
    d += near * 0.16 * step(0.02, d);

    // The red and green passes show only where they overrun the blue one's
    // silhouette; inside it, the gaps between feathers stay dark.
    float outside = 1.0 - smoothstep(0.2, 0.7, ink.a);
    red = clamp(d.r * 1.1, 0.0, 1.0) * outside;
    green = clamp(d.g * 1.1, 0.0, 1.0) * outside;
  }
  float th = bayer8(gl_FragCoord.xy);
  // The canvas lies over the stage, so it prints only ink: where no dot lands it stays clear.
  vec4 col = vec4(0.0);
  if (green > th) col = vec4(uGreen, 1.0);
  if (red > th) col = vec4(uRed, 1.0);
  if (d.b > th) col = vec4(uInk, 1.0);

  // Consistent, low-key ordered-dither wave backdrop across the whole workspace:
  // domain-warped fBm + gentle travelling swell (no dead voids or blotches),
  // with a wider capsule trail, a cursor halo that fades when still, and a
  // subtle viscous fluid wake advecting the waves behind cursor motion.
  float minDim = max(min(uRes.x, uRes.y), 1.0);
  float trailRadius = clamp(minDim * 0.23, 125.0 / uCell, 245.0 / uCell);
  float haloStrength = uPointer.z * uHalo;
  float pointerRadius = trailRadius * 0.78 * (0.65 + 0.35 * uHalo);
  float revealMask = haloStrength * (1.0 - smoothstep(0.0, max(pointerRadius, 0.001), length(at - uTrail[0].xy)));
  vec2 fluidFlow = vec2(0.0);
  for (int i = 0; i < 7; i++) {
    vec4 a = uTrail[i];
    vec4 b = uTrail[i + 1];
    if (a.w < 0.5) continue;
    float h;
    float dSeg = segDist(at, a.xy, b.xy, h);
    float w = mix(a.z, b.z, h);
    float segR = trailRadius * (0.24 + 0.44 * w);
    revealMask = max(revealMask, w * (1.0 - smoothstep(0.0, max(segR, 0.001), dSeg)));

    // Subtle fluid advection + lateral curl along each moving trail segment.
    vec2 seg = a.xy - b.xy;
    float segLen = length(seg);
    if (segLen > 0.5) {
      vec2 dir = seg / segLen;
      vec2 perp = vec2(-dir.y, dir.x);
      vec2 closest = mix(a.xy, b.xy, h);
      vec2 rel = at - closest;
      float fluidR = segR * 1.45;
      float falloff = (1.0 - smoothstep(0.0, max(fluidR, 0.001), dSeg)) * w;
      float vel = clamp(segLen * uCell / 28.0, 0.15, 1.0);
      float side = dot(rel, perp) / max(fluidR, 1.0);
      vec2 curl = dir * (0.14 - 0.18 * side * side) + perp * (side * 0.11);
      fluidFlow += curl * falloff * vel;
    }
  }
  float flowMag = length(fluidFlow);
  if (flowMag > 0.28) fluidFlow *= 0.28 / flowMag;
  revealMask = revealMask * revealMask * (3.0 - 2.0 * revealMask);

  vec2 uv = at / minDim;
  vec2 pWave = uv * 2.15 - fluidFlow * 0.65;
  vec2 q1 = vec2(
    fbm(pWave + vec2(uWave.x * 0.55, -uWave.y * 0.42)),
    fbm(pWave + vec2(4.2 - uWave.y * 0.46, 1.7 + uWave.x * 0.38))
  );
  float warped = fbm(pWave + q1 * 1.1 - fluidFlow * 0.45 + vec2(uWave.x * 0.30, uWave.y * 0.22));
  float swell = 0.5 + 0.5 * sin(uv.x * 3.4 - uv.y * 2.1 + uWave.z + q1.x * 2.8 - dot(fluidFlow, vec2(2.2, -1.6)));
  // Gentle contrast curve (~0.9) so wave bands read smoothly everywhere without clumping.
  float field = clamp(mix(warped, swell, 0.26), 0.0, 1.0);
  float bands = smoothstep(0.18, 0.86, field);

  float halo = 0.0;
  if (uWingVis > 0.001) {
    vec2 hVec = (at - uCentre) / max(uWing * vec2(0.55, 0.7), vec2(1.0));
    halo = exp(-dot(hVec, hVec)) * uWingVis * inWingZone;
  }
  float stageFade = clamp(uReveal * 1.5, 0.0, 1.0);

  // Scale cursor effect brightness proportionally to latched movement speed so
  // the glow never drops out before its fade-out finishes.
  float speedScale = mix(0.14, 1.0, clamp(uGlowSpeed, 0.0, 1.0));
  float revealStrength = revealMask * speedScale;

  // Balanced ordered-dither backdrop lifted in proportion to cursor speed.
  float passiveWave = 0.075 + bands * 0.19;
  float revealedWave = revealStrength * (0.055 + bands * 0.20);
  float mist = (passiveWave + halo * 0.06 + revealedWave) * stageFade;
  float invGain2 = 1.0 / (uGain * uGain);
  float mistAlpha = mix(0.32, 0.56, clamp(revealStrength * 0.9, 0.0, 1.0)) * invGain2;
  if (d.b <= th && mist > th && red <= th && green <= th) col = vec4(uInk, mistAlpha);

  // Subtle loose dust scaled by cursor speed along the moving wake.
  float grain = hash(floor(gl_FragCoord.xy) + uTick * 17.0);
  if (d.b <= th && grain < near * uTrail[0].z * speedScale * 0.01 * stageFade) col = vec4(uInk, 0.44 * invGain2);

  gl_FragColor = col;
}
`

const hexRgb = hex => {
  const n = parseInt(hex.slice(1), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

const isAccentHex = value => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)
const CUSTOM_ACCENT = '--ultraviolet-custom-accent'

function selectedAccent(root) {
  const custom = root.style.getPropertyValue(CUSTOM_ACCENT)
  if (isAccentHex(custom)) return custom
  const preset = getComputedStyle(root).getPropertyValue('--portal-raw-accent').trim()
  return isAccentHex(preset) ? preset : DEFAULT_ACCENT
}

function wingPalette() {
  const root = document.documentElement
  const inks = WING_INKS[root.classList.contains('dark') ? 'dark' : 'light']
  return {
    uInk: hexRgb(selectedAccent(root)),
    uRed: hexRgb(inks.red),
    uGreen: hexRgb(inks.green),
    uGain: inks.gain
  }
}

// The plugin's own elements live in <body>. CSS anchors track only the wing's
// landing and composer boxes; the shared backdrop follows the viewport.
const anchored = name =>
  `position:fixed;position-anchor:${name};left:anchor(left,0px);top:anchor(top,0px);` +
  'width:anchor-size(width,0px);height:anchor-size(height,0px);pointer-events:none;'

function createWing(ctx) {
  // The body isolates this ink layer below the app but above the window base.
  const layer = document.createElement('div')
  layer.setAttribute('aria-hidden', 'true')
  layer.dataset.ultravioletWing = ''
  layer.style.cssText = 'position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none;opacity:0;transition:opacity .5s ease;'
  // An empty box on the composer, to read its place from.
  const dock = document.createElement('div')
  dock.setAttribute('aria-hidden', 'true')
  dock.style.cssText = `${anchored('--ultraviolet-composer')}visibility:hidden;`
  // An empty box anchored only to the new-chat landing, so the wing shows there
  // and disappears once a chat is sent while the interactive backdrop stays.
  const wingZone = document.createElement('div')
  wingZone.setAttribute('aria-hidden', 'true')
  wingZone.style.cssText = `${anchored('--ultraviolet-wing-stage')}visibility:hidden;`
  const canvas = document.createElement('canvas')
  canvas.style.cssText = 'position:absolute;left:0;top:0;image-rendering:pixelated;image-rendering:crisp-edges;'
  layer.append(canvas)

  const gl = canvas.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
    // Kept, so a capture of a hidden window does not wait on a frame that never comes.
    preserveDrawingBuffer: true
  })

  if (!gl) {
    return { destroy() {}, refresh() {} }
  }
  document.body.append(layer, dock, wingZone)

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let art = null
  let gone = false
  let program = null
  let at = {}
  let palette = wingPalette()
  let present = false
  let hiddenSince = 0
  let raf = 0
  let last = 0
  let born = performance.now()
  let wingBorn = performance.now()
  let wingVis = 0
  let lost = false
  let stageBox = null
  let layout = null
  let lastWingLayout = null
  const off = []
  // The pointer, in CSS px relative to the stage, eased toward where it is.
  const pointer = { x: 0, y: 0, tx: 0, ty: 0, presence: 0, target: 0, speed: 0, glowSpeed: 0, seen: 0, lx: 0, ly: 0, lt: 0 }
  let lean = 0
  let cellSize = WING.cell
  const TRAIL_LEN = 8
  const TRAIL_FADE_MS = 200
  const HALO_FADE_MS = 180
  const TRAIL_SAMPLE_MS = TRAIL_FADE_MS / (TRAIL_LEN - 1)
  const TRAIL_GAP_MS = 55
  const TRAIL_JUMP_PX = 160
  const trail = []
  const trBuf = new Float32Array(TRAIL_LEN * 4)
  let trailMoveAt = -Infinity
  let trailStroke = 0
  let trailActive = false

  const compile = (type, source) => {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn(`[${PLUGIN.id}] wing shader:`, gl.getShaderInfoLog(shader))
      return null
    }
    return shader
  }

  // The art into the bound texture, with mipmaps so it shrinks cleanly.
  const upload = () => {
    if (!art || !program) return
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, art.canvas)
    gl.generateMipmap(gl.TEXTURE_2D)
  }

  const build = () => {
    const vs = compile(gl.VERTEX_SHADER, WING_VERTEX)
    const fs = compile(gl.FRAGMENT_SHADER, WING_FRAGMENT)
    if (!vs || !fs) return
    program = gl.createProgram()
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.bindAttribLocation(program, 0, 'aPos')
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn(`[${PLUGIN.id}] wing program:`, gl.getProgramInfoLog(program))
      program = null
      return
    }
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    // Seed a 1x1 transparent texture so the mist renders cleanly before wing art loads.
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]))
    upload()
    const names = ['uArt', 'uRes', 'uCell', 'uAnchor', 'uWing', 'uPivot', 'uUsed', 'uPhase', 'uRuffle', 'uWave', 'uTick', 'uPointer', 'uHalo', 'uGlowSpeed', 'uTrail', 'uSpeed', 'uLean', 'uCentre', 'uReveal', 'uWingReveal', 'uWingVis', 'uWingClip', 'uInk', 'uRed', 'uGreen', 'uGain']
    at = Object.fromEntries(names.map(n => [n, gl.getUniformLocation(program, n)]))
    gl.uniform1i(at.uArt, 0)
  }

  // Size the canvas to the window, and the wing to the new-chat
  // composer only while on the new-chat landing.
  const measure = () => {
    const box = layer.getBoundingClientRect()
    present = box.width > 0 && box.height > 0
    if (!present) {
      stageBox = null
      layout = null
      return
    }
    stageBox = box
    const composer = dock.getBoundingClientRect()
    const docked = composer.width > 0 && composer.height > 0 ? composer : null
    const landingBox = wingZone.getBoundingClientRect()
    const onLanding = landingBox.width > 0 && landingBox.height > 0
    // Whole device pixels per cell, so every dot is the same size.
    const dpr = window.devicePixelRatio || 1
    const cell = (cellSize = Math.max(1, Math.round(WING.cell * dpr)) / dpr)
    const columns = Math.max(1, Math.ceil(box.width / cell))
    const rows = Math.max(1, Math.ceil(box.height / cell))
    if (canvas.width !== columns || canvas.height !== rows) {
      canvas.width = columns
      canvas.height = rows
      canvas.style.width = `${columns * cell}px`
      canvas.style.height = `${rows * cell}px`
    }
    if (!onLanding || !art || !docked || docked.width < WING.minWidth) {
      layout = null
      return
    }
    // As wide as the composer, unless the room above it inside the chat landing
    // stage is too short: then smaller and centred over it so the tip clears the title bar.
    const room = docked.top - landingBox.top - WING.gap - WING.headroom
    const width = Math.min(docked.width, room / art.aspect)
    if (width < WING.minWidth) {
      layout = null
      return
    }
    const height = width * art.aspect
    const left = docked.left - box.left + (docked.width - width) / 2
    const top = docked.top - box.top - WING.gap - height
    layout = {
      x: left + art.pivot[0] * width,
      y: top + art.pivot[1] * height,
      cx: left + width / 2,
      cy: top + height / 2,
      width,
      height,
      clip: [
        landingBox.left - box.left,
        landingBox.top - box.top,
        landingBox.right - box.left,
        landingBox.bottom - box.top
      ],
      box
    }
    lastWingLayout = layout
  }

  const draw = now => {
    if (!program || lost || !present || !stageBox) return
    const still = motion.matches
    const elapsed = Math.max(0, (now - (pointer.lt || now)) / 1000)
    const dt = Math.min(0.1, elapsed)
    pointer.lt = now
    const k = still ? 1 : 1 - Math.pow(0.0002, dt)
    const pk = still ? 1 : 1 - Math.pow(0.00005, dt)
    pointer.x += (pointer.tx - pointer.x) * k
    pointer.y += (pointer.ty - pointer.y) * k
    pointer.presence += ((still ? 0 : pointer.target) - pointer.presence) * pk
    // On real elapsed time, so the stir has settled after a stall too.
    pointer.speed *= Math.pow(0.08, elapsed)

    if (document.documentElement.hasAttribute('data-route-covered')) {
      // Keep the viewport backdrop, but never fade the old wing through a page.
      layout = lastWingLayout = null
      wingVis = 0
    } else if (layout) wingVis = 1
    else wingVis = still ? 0 : Math.max(0, wingVis - dt * 3.5)

    const wLayout = layout || (wingVis > 0.001 ? lastWingLayout : null)
    const effectiveWingVis = wLayout && art ? wingVis : 0
    const cell = cellSize
    if (wLayout) {
      // The wing turns toward the pointer's bearing from its shoulder, a little:
      // the tip lifts when the pointer is above the wing's line, dips below it.
      const bearing = Math.atan2(pointer.y - wLayout.y, pointer.x - wLayout.x)
      const want = still ? 0 : Math.max(-0.5, Math.min(0.5, -0.35 - bearing)) * 0.1 * pointer.presence
      lean += (want - lean) * k * 0.5
    }

    const t = still ? 12 : (now - born) / 1000
    const reveal = still ? 1 : Math.min(1, t / 1.8)
    const wt = still ? 12 : (now - wingBorn) / 1000
    const wingReveal = still ? 1 : Math.min(1, wt / 1.8)

    // Keep the head at the live pointer. Each older point stays on the path
    // and expires by age, even if the cursor is still moving.
    if (still) {
      trail.length = 0
      trailMoveAt = -Infinity
      pointer.glowSpeed = 0
    }
    while (trail.length && now - trail.at(-1).at >= TRAIL_FADE_MS) trail.pop()
    const opacity = at => Math.max(0, 1 - Math.max(0, now - at) / TRAIL_FADE_MS)
    const headOpacity = opacity(trailMoveAt)
    const rawHalo = still ? 0 : Math.max(0, 1 - Math.max(0, now - trailMoveAt) / HALO_FADE_MS)
    const haloOpacity = rawHalo * rawHalo * (3 - 2 * rawHalo)
    trailActive = headOpacity > 0 || haloOpacity > 0 || trail.length > 0 || (!still && pointer.speed > 0.01)
    trBuf.fill(0)
    trBuf.set([pointer.tx / cell, pointer.ty / cell, headOpacity,
      headOpacity > 0 && trail[0]?.stroke === trailStroke ? 1 : 0])
    for (let i = 0; i < trail.length; i++) {
      const point = trail[i]
      const link = trail[i + 1]?.stroke === point.stroke ? 1 : 0
      trBuf.set([point.x / cell, point.y / cell, opacity(point.at), link], (i + 1) * 4)
    }

    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(at.uRes, canvas.width, canvas.height)
    gl.uniform1f(at.uCell, cell)
    gl.uniform2f(at.uAnchor, wLayout ? wLayout.x / cell : 0, wLayout ? wLayout.y / cell : 0)
    gl.uniform2f(at.uWing, wLayout ? wLayout.width / cell : 1, wLayout ? wLayout.height / cell : 1)
    gl.uniform2f(at.uPivot, art ? art.pivot[0] : 0, art ? art.pivot[1] : 0)
    gl.uniform2f(at.uUsed, art ? art.used[0] : 0, art ? art.used[1] : 0)
    // Wrapped here, in double precision, so the shader's inputs stay small however long the stage is up.
    const phase = f => (t * f) % (2 * Math.PI)
    gl.uniform4f(at.uPhase, phase(0.55), phase(1.31), phase(0.9), phase(1.3))
    gl.uniform1f(at.uRuffle, phase(9))
    gl.uniform3f(at.uWave, (64 + t * 0.14) % 2048, (32 + t * 0.10) % 2048, phase(0.55))
    gl.uniform1f(at.uTick, Math.floor(t * 6) % 4096)
    gl.uniform3f(at.uPointer, pointer.x / cell, pointer.y / cell, pointer.presence)
    gl.uniform1f(at.uHalo, haloOpacity)
    gl.uniform1f(at.uGlowSpeed, still ? 0 : Math.min(1, pointer.glowSpeed))
    gl.uniform4fv(at.uTrail, trBuf)
    gl.uniform1f(at.uSpeed, still ? 0 : Math.min(1, pointer.speed))
    gl.uniform1f(at.uLean, lean)
    gl.uniform2f(at.uCentre, wLayout ? wLayout.cx / cell : 0, wLayout ? wLayout.cy / cell : 0)
    gl.uniform1f(at.uReveal, reveal)
    gl.uniform1f(at.uWingReveal, wingReveal)
    gl.uniform1f(at.uWingVis, effectiveWingVis)
    const clip = wLayout?.clip ?? [0, 0, 0, 0]
    gl.uniform4f(at.uWingClip, clip[0] / cell, clip[1] / cell, clip[2] / cell, clip[3] / cell)
    for (const key of ['uInk', 'uRed', 'uGreen']) gl.uniform3fv(at[key], palette[key])
    gl.uniform1f(at.uGain, palette.uGain)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  const tick = now => {
    raf = requestAnimationFrame(tick)
    const fps = trailActive ? 60 : WING.fps
    if (now - last >= 1000 / fps - 2) {
      last = now
      draw(now)
    }
  }

  const play = () => {
    cancelAnimationFrame(raf)
    raf = 0
    if (!present || lost) return
    if (!motion.matches && !document.hidden) raf = requestAnimationFrame(tick)
    else draw(performance.now())
  }

  // Re-fit when the stage or the composer changes size (the anchored boxes
  // follow them), so the wing keeps the composer's width as the window resizes.
  const show = () => {
    layer.style.opacity = present ? '.66' : '0'
  }
  const refit = () => {
    const was = present
    const hadWing = !!layout
    measure()
    if (layout && !hadWing) {
      wingBorn = performance.now()
      wingVis = 1
    }
    if (present && !was) {
      // Back after a while away: fade the stage backdrop in again.
      if (performance.now() - hiddenSince > 1200) born = performance.now()
      play()
    } else if (!present && was) {
      hiddenSince = performance.now()
      play()
    }
    show()
  }
  const sizes = new ResizeObserver(() => {
    refit()
    draw(performance.now())
  })
  sizes.observe(layer)
  sizes.observe(dock)
  sizes.observe(wingZone)

  const onMove = event => {
    if (!stageBox) return
    const box = stageBox
    const x = event.clientX - box.left
    const y = event.clientY - box.top
    const now = performance.now()
    const inside = x >= 0 && y >= 0 && x <= box.width && y <= box.height
    pointer.target = inside ? 1 : 0
    if (!pointer.seen) {
      pointer.x = x
      pointer.y = y
      pointer.seen = 1
    }
    const dt = Math.max(8, now - (pointer.mt || now - 16))
    const distance = Math.hypot(x - pointer.tx, y - pointer.ty)
    if (!inside || motion.matches) {
      trailMoveAt = -Infinity
      pointer.glowSpeed = 0
    } else if (distance > 0) {
      const gap = now - trailMoveAt > TRAIL_GAP_MS || distance > TRAIL_JUMP_PX
      if (gap) trailStroke++
      const latest = trail[0]
      if (latest?.stroke !== trailStroke || now - latest.at >= TRAIL_SAMPLE_MS) {
        trail.unshift({ x, y, at: now, stroke: trailStroke })
        if (trail.length >= TRAIL_LEN) trail.pop()
      }
      const instSpeed = Math.min(1, distance / dt / 1.8)
      if (gap || now - trailMoveAt > HALO_FADE_MS) pointer.glowSpeed = instSpeed
      else if (instSpeed > pointer.glowSpeed) pointer.glowSpeed += (instSpeed - pointer.glowSpeed) * 0.65
      else pointer.glowSpeed += (instSpeed - pointer.glowSpeed) * Math.min(1, dt / 90)
      trailMoveAt = now
      trailActive = true
    }
    pointer.mt = now
    pointer.tx = x
    pointer.ty = y
    pointer.speed = Math.min(1.2, Math.max(pointer.speed, distance / dt / 1.8))

    if (!raf) draw(now)
  }

  const onLeave = () => {
    pointer.target = 0
    pointer.glowSpeed = 0
    trailMoveAt = -Infinity
  }

  const onLost = event => {
    event.preventDefault()
    lost = true
    cancelAnimationFrame(raf)
  }

  const onRestored = () => {
    lost = false
    build()
    play()
  }

  // A resize clears the canvas; paint it again even when no loop is running.
  const onResize = () => {
    measure()
    draw(performance.now())
  }

  off.push(
    ctx.addEventListener(canvas, 'webglcontextlost', onLost),
    ctx.addEventListener(canvas, 'webglcontextrestored', onRestored),
    ctx.addEventListener(window, 'pointermove', onMove, { passive: true }),
    ctx.addEventListener(document.documentElement, 'pointerleave', onLeave),
    ctx.addEventListener(window, 'resize', onResize),
    ctx.addEventListener(document, 'visibilitychange', play),
    ctx.addEventListener(motion, 'change', play)
  )

  build()
  refit()
  // A move of the composer that keeps its size (the window grows taller) fires
  // no ResizeObserver, so re-read the two boxes a few times a second as well.
  off.push(ctx.setInterval(refit, 400))

  // The art arrives once; until then (or if the app has none) there is no wing.
  const url = findWingArt()
  if (url) {
    loadWingArt(url)
      .then(loaded => {
        if (gone) return
        art = loaded
        gl.activeTexture(gl.TEXTURE0)
        upload()
        wingBorn = performance.now()
        measure()
        if (layout) wingVis = 1
        show()
        play()
      })
      .catch(error => console.warn(`[${PLUGIN.id}] wing art:`, error))
  } else {
    console.warn(`[${PLUGIN.id}] wing: the app's wing art was not found, so there is no wing`)
  }

  return {
    // Mode or accent changed: read the colours again.
    refresh() {
      palette = wingPalette()
      draw(performance.now())
    },
    destroy() {
      gone = true
      sizes.disconnect()
      cancelAnimationFrame(raf)
      for (const dispose of off.splice(0)) dispose()
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      layer.remove()
      dock.remove()
      wingZone.remove()
    }
  }
}

const isUltraviolet = id => id === NAME || id.startsWith(`${NAME}-accent-`)
const isPortalTheme = root => root.dataset.shell === 'portal' && isUltraviolet(root.dataset.hermesTheme ?? '')

// The Appearance color row has no plugin slot. Add one owned control without
// replacing the app's radios or writing to the app's own accent state.
function accentPicker(ctx) {
  const root = document.documentElement
  const key = 'appearance.customAccent'
  const blueKey = 'appearance.explicitBlue'
  const target = '.appearance-make-it-yours .discovery-theme-colors'
  let picked = ctx.storage.get(key, null)
  let blue = ctx.storage.get(blueKey, false) === true

  const picker = document.createElement('span')
  picker.className = 'ultraviolet-accent-picker'
  const label = document.createElement('label')
  label.textContent = 'Custom'
  const input = document.createElement('input')
  input.type = 'color'
  input.setAttribute('aria-label', 'Custom Hermes Ultraviolet accent color')
  label.append(input)
  const reset = document.createElement('button')
  reset.type = 'button'
  reset.textContent = 'Use preset'
  picker.append(label, reset)

  const sync = () => {
    const active = isPortalTheme(root)
    if (active && isAccentHex(picked)) root.style.setProperty(CUSTOM_ACCENT, picked)
    else root.style.removeProperty(CUSTOM_ACCENT)
    if (active && blue) root.style.setProperty(BLUE_CHOICE, 'var(--portal-raw-blue)')
    else root.style.removeProperty(BLUE_CHOICE)
    if (!active) {
      picker.remove()
      return
    }
    const fieldset = document.querySelector(target)
    if (fieldset && picker.parentNode !== fieldset) fieldset.append(picker)
    reset.hidden = !isAccentHex(picked)
    input.value = selectedAccent(root)
  }

  const clear = () => {
    if (!isAccentHex(picked)) return
    picked = null
    ctx.storage.remove(key)
    sync()
  }
  const select = () => {
    picked = input.value
    sync()
  }
  input.addEventListener('input', select)
  input.addEventListener('change', () => {
    select()
    ctx.storage.set(key, picked)
  })
  reset.addEventListener('click', clear)
  const preset = event => {
    if (!isPortalTheme(root) || !(event.target instanceof Element)) return
    const swatch = event.target.closest('.discovery-theme-color[data-accent]')
    if (!swatch?.closest(target)) return
    const nextBlue = swatch.getAttribute('data-accent') === 'blue'
    if (blue !== nextBlue) {
      blue = nextBlue
      if (blue) ctx.storage.set(blueKey, true)
      else ctx.storage.remove(blueKey)
    }
    if (isAccentHex(picked)) clear()
    else sync()
  }
  document.addEventListener('click', preset)
  document.addEventListener('change', preset)

  const observer = new MutationObserver(records => {
    if (records.some(record => record.type === 'attributes') ||
        (isPortalTheme(root) && !picker.isConnected && records.some(record =>
          Array.from(record.addedNodes).some(node => node instanceof Element &&
            (node.matches(target) || node.querySelector(target)))))) sync()
  })
  observer.observe(root, { attributes: true, attributeFilter: ['data-shell', 'data-hermes-theme', 'data-portal-accent'] })
  observer.observe(document.body, { childList: true, subtree: true })
  sync()

  return () => {
    observer.disconnect()
    document.removeEventListener('click', preset)
    document.removeEventListener('change', preset)
    picker.remove()
    root.style.removeProperty(CUSTOM_ACCENT)
    root.style.removeProperty(BLUE_CHOICE)
  }
}

// Run the wing while this theme is active in the redesigned shell, and only then.
function wingBackdrop(ctx) {
  const root = document.documentElement
  let wing = null
  let pending = 0

  const sync = () => {
    pending = 0
    const active = isPortalTheme(root)
    if (active && !wing) {
      wing = createWing(ctx)
    } else if (!active && wing) {
      wing.destroy()
      wing = null
    } else if (wing) {
      wing.refresh()
    }
  }

  // Theme, shell, mode (the `dark` class) and accent all land on <html>.
  const observer = new MutationObserver(() => {
    pending ||= requestAnimationFrame(sync)
  })
  observer.observe(root, { attributes: true, attributeFilter: ['data-hermes-theme', 'data-shell', 'class', 'style', 'data-portal-accent', 'data-route-covered'] })
  sync()

  return () => {
    observer.disconnect()
    cancelAnimationFrame(pending)
    wing?.destroy()
    wing = null
  }
}

/* ── Print inks: the page rule ─────────────────────────────────────────── */

// The page rule uses the wing's 8x8 ordered dither at one device pixel per dot.
// Redraw it when the mode, accent or zoom changes.
const PRINT_RULE = [900, 340] // rule length and its solid part, in device pixels

const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21
]

const png = (width, height, lit) => {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const g = canvas.getContext('2d')
  const image = g.createImageData(width, height)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const a = lit(x, y)
      if (a) image.data.set([...printInk.rgb, Math.round(a * 255)], (y * width + x) * 4)
    }
  }
  g.putImageData(image, 0, 0)
  return `url(${canvas.toDataURL('image/png')})`
}

const printInk = { rgb: [0, 0, 0] }

// Solid, then thinning out along the same dither: the rule's dots fall away
// toward its end.
const rule = () => {
  const [width, solid] = PRINT_RULE
  return png(width, 2, (x, y) => {
    const v = x < solid ? 1 : Math.pow(1 - (x - solid) / (width - solid), 1.6)
    return v * 64 > BAYER[((y * 3) % 8) * 8 + (x % 8)] + 0.5 ? 1 : 0
  })
}

function printInks() {
  const root = document.documentElement
  const style = document.createElement('style')
  style.dataset.ultraviolet = 'print'
  let drawn = ''

  const sync = () => {
    const active = isPortalTheme(root)
    if (!active) {
      style.remove()
      return
    }
    const hex = selectedAccent(root)
    const dpr = window.devicePixelRatio || 1
    const key = `${hex} ${dpr}`
    if (key !== drawn) {
      drawn = key
      printInk.rgb = hexRgb(hex).map(c => Math.round(c * 255))
      style.textContent = `:root {
  --ultraviolet-px: ${1 / dpr}px;
  --ultraviolet-rule: ${rule()};
}`
    }
    if (!style.isConnected) document.head.append(style)
  }

  const observer = new MutationObserver(sync)
  observer.observe(root, { attributes: true, attributeFilter: ['data-hermes-theme', 'data-shell', 'style', 'data-portal-accent'] })
  // Zoom changes the device pixel ratio and fires a resize.
  window.addEventListener('resize', sync)
  sync()

  return () => {
    observer.disconnect()
    window.removeEventListener('resize', sync)
    style.remove()
  }
}

/* ── Gentleface SMIL hover icons ─────────────────────────────────────────── */

// Verified MIT Gentleface motions inlined from desktop/gentleface/motions.json
// (license: desktop/gentleface/LICENSE.txt). No runtime or relative fetch.
const GENTLEFACE_MOTIONS = /* gentleface:start */ {"archive-file":{"icon":"archive","duration":3.2,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 5C14.5 5.276 14.276 5.5 14 5.5L14 5.5C13.724 5.5 13.5 5.724 13.5 6L13.5 13C13.5 13.276 13.276 13.5 13 13.5L3 13.5C2.724 13.5 2.5 13.276 2.5 13L2.5 6C2.5 5.724 2.276 5.5 2 5.5L2 5.5C1.724 5.5 1.5 5.276 1.5 5L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z\"><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.078;0.731\" values=\"visible;hidden;visible\"/></path><path d=\"M2.5 5.5L13.5 5.5\"><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.078;0.731\" values=\"visible;hidden;visible\"/></path><path d=\"M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 5C14.5 5.276 14.276 5.5 14 5.5L2 5.5C1.724 5.5 1.5 5.276 1.5 5L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z\" visibility=\"hidden\"><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.094;0.231;0.5;0.619;0.688;1\" values=\"0 0;0 0;0 -7.2;0 -7.2;0 .4;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.078;0.731\" values=\"hidden;visible;hidden\"/></path><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.612;0.638;0.719;1\" values=\"0 0;0 0;0 .5;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M13.5 5.5L13.5 13C13.5 13.276 13.276 13.5 13 13.5C10 13.5 6 13.5 3 13.5C2.724 13.5 2.5 13.276 2.5 13L2.5 5.5\" visibility=\"hidden\"><animate attributeName=\"d\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.35;0.375;0.444;0.488;1\" values=\"M13.5 5.5L13.5 13C13.5 13.276 13.276 13.5 13 13.5C10 13.5 6 13.5 3 13.5C2.724 13.5 2.5 13.276 2.5 13L2.5 5.5;M13.5 5.5L13.5 13C13.5 13.276 13.276 13.5 13 13.5C10 13.5 6 13.5 3 13.5C2.724 13.5 2.5 13.276 2.5 13L2.5 5.5;M13.5 5.5L13.5 13C13.5 13.276 13.276 13.5 13 13.5C10 14.3 6 14.3 3 13.5C2.724 13.5 2.5 13.276 2.5 13L2.5 5.5;M13.5 5.5L13.5 13C13.5 13.276 13.276 13.5 13 13.5C10 13.35 6 13.35 3 13.5C2.724 13.5 2.5 13.276 2.5 13L2.5 5.5;M13.5 5.5L13.5 13C13.5 13.276 13.276 13.5 13 13.5C10 13.5 6 13.5 3 13.5C2.724 13.5 2.5 13.276 2.5 13L2.5 5.5;M13.5 5.5L13.5 13C13.5 13.276 13.276 13.5 13 13.5C10 13.5 6 13.5 3 13.5C2.724 13.5 2.5 13.276 2.5 13L2.5 5.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.078;0.731\" values=\"hidden;visible;hidden\"/></path><path d=\"M5.5 -5L10.5 -5L10.5 -1L5.5 -1Z\" visibility=\"hidden\"><animate attributeName=\"d\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.219;0.356;0.375;0.425;0.475;0.612;0.7;1\" values=\"M5.5 -5L10.5 -5L10.5 -1L5.5 -1Z;M5.5 -5L10.5 -5L10.5 -1L5.5 -1Z;M5.5 8.5L10.5 8.5L10.5 12.5L5.5 12.5Z;M5.1 9L10.9 9L10.9 12.5L5.1 12.5Z;M5.5 7.6L10.5 7.6L10.5 11.6L5.5 11.6Z;M5.5 8.5L10.5 8.5L10.5 12.5L5.5 12.5Z;M5.5 8.5L10.5 8.5L10.5 12.5L5.5 12.5Z;M6.5 8.5L9.5 8.5L9.5 8.5L6.5 8.5Z;M6.5 8.5L9.5 8.5L9.5 8.5L6.5 8.5Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.219;0.731\" values=\"hidden;visible;hidden\"/></path></g><path d=\"M6.5 8.5L9.5 8.5\"><animate attributeName=\"d\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.078;0.131;0.725;0.731;1\" values=\"M6.5 8.5L9.5 8.5;M6.5 8.5L9.5 8.5;M7.99 8.5L8.01 8.5;M7.99 8.5L8.01 8.5;M6.5 8.5L9.5 8.5;M6.5 8.5L9.5 8.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.131;0.731\" values=\"visible;hidden;visible\"/></path></svg>"},"arrow-down-bungee":{"icon":"arrow-down","duration":2.4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7.5 2.5L7.5 12.5\"><animate attributeName=\"d\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.104;0.175;0.308;0.313;0.55;0.625;1\" values=\"M7.5 2.5L7.5 12.5;M7.5 2.5L7.5 12.5;M7.5 2.5L7.5 11.8;M7.5 17.01L7.5 21.01;M7.5 -14.01L7.5 -5.01;M7.5 2.5L7.5 13.3;M7.5 2.5L7.5 12.5;M7.5 2.5L7.5 12.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M11.5 8.5L7.5 12.5L3.5 8.5\"><animate attributeName=\"d\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.104;0.175;0.308;0.313;0.55;0.625;1\" values=\"M11.5 8.5L7.5 12.5L3.5 8.5;M11.5 8.5L7.5 12.5L3.5 8.5;M11.5 7.8L7.5 11.8L3.5 7.8;M11.5 17.01L7.5 21.01L3.5 17.01;M11.5 -9.01L7.5 -5.01L3.5 -9.01;M11.5 9.3L7.5 13.3L3.5 9.3;M11.5 8.5L7.5 12.5L3.5 8.5;M11.5 8.5L7.5 12.5L3.5 8.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"},"arrow-left-whip":{"icon":"arrow-left","duration":2.4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12.5 7.5L2.5 7.5\"><animate attributeName=\"d\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.104;0.175;0.308;0.313;0.55;0.625;1\" values=\"M12.5 7.5L2.5 7.5;M12.5 7.5L2.5 7.5;M12.5 7.5L3.2 7.5;M-1.01 7.5L-5.01 7.5;M30.01 7.5L21.01 7.5;M12.5 7.5L1.7 7.5;M12.5 7.5L2.5 7.5;M12.5 7.5L2.5 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M6.5 3.5L2.5 7.5L6.5 11.5\"><animate attributeName=\"d\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.104;0.175;0.308;0.313;0.55;0.625;1\" values=\"M6.5 3.5L2.5 7.5L6.5 11.5;M6.5 3.5L2.5 7.5L6.5 11.5;M7.2 3.5L3.2 7.5L7.2 11.5;M-1.01 3.5L-5.01 7.5L-1.01 11.5;M25.01 3.5L21.01 7.5L25.01 11.5;M5.7 3.5L1.7 7.5L5.7 11.5;M6.5 3.5L2.5 7.5L6.5 11.5;M6.5 3.5L2.5 7.5L6.5 11.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"},"arrow-right-go":{"icon":"arrow-right","duration":2.4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 7.5L12.5 7.5\"><animate attributeName=\"d\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.104;0.175;0.308;0.313;0.55;0.625;1\" values=\"M2.5 7.5L12.5 7.5;M2.5 7.5L12.5 7.5;M2.5 7.5L11.8 7.5;M17.01 7.5L21.01 7.5;M-14.01 7.5L-5.01 7.5;M2.5 7.5L13.3 7.5;M2.5 7.5L12.5 7.5;M2.5 7.5L12.5 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M8.5 3.5L12.5 7.5L8.5 11.5\"><animate attributeName=\"d\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.104;0.175;0.308;0.313;0.55;0.625;1\" values=\"M8.5 3.5L12.5 7.5L8.5 11.5;M8.5 3.5L12.5 7.5L8.5 11.5;M7.8 3.5L11.8 7.5L7.8 11.5;M17.01 3.5L21.01 7.5L17.01 11.5;M-9.01 3.5L-5.01 7.5L-9.01 11.5;M9.3 3.5L13.3 7.5L9.3 11.5;M8.5 3.5L12.5 7.5L8.5 11.5;M8.5 3.5L12.5 7.5L8.5 11.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"},"arrow-up-flap":{"icon":"arrow-up","duration":2.4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7.5 12.5L7.5 2.5\"><animate attributeName=\"d\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.104;0.175;0.308;0.313;0.55;0.625;1\" values=\"M7.5 12.5L7.5 2.5;M7.5 12.5L7.5 2.5;M7.5 12.5L7.5 3.2;M7.5 -1.01L7.5 -5.01;M7.5 30.01L7.5 21.01;M7.5 12.5L7.5 1.7;M7.5 12.5L7.5 2.5;M7.5 12.5L7.5 2.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M3.5 6.5L7.5 2.5L11.5 6.5\"><animate attributeName=\"d\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.104;0.175;0.308;0.313;0.55;0.625;1\" values=\"M3.5 6.5L7.5 2.5L11.5 6.5;M3.5 6.5L7.5 2.5L11.5 6.5;M3.5 7.2L7.5 3.2L11.5 7.2;M3.5 -1.01L7.5 -5.01L11.5 -1.01;M3.5 25.01L7.5 21.01L11.5 25.01;M3.5 5.7L7.5 1.7L11.5 5.7;M3.5 6.5L7.5 2.5L11.5 6.5;M3.5 6.5L7.5 2.5L11.5 6.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"},"arrow-up-right-climb":{"icon":"arrow-up-right","duration":2.4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 11.5L11.5 3.5\"><animate attributeName=\"d\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.104;0.175;0.308;0.313;0.55;0.625;1\" values=\"M3.5 11.5L11.5 3.5;M3.5 11.5L11.5 3.5;M3.5 11.5L11.005 3.995;M15.86 -.86L20.855 -5.855;M-10.982 25.982L-3.689 18.689;M3.5 11.5L12.066 2.934;M3.5 11.5L11.5 3.5;M3.5 11.5L11.5 3.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M6.5 3.5L11.5 3.5L11.5 8.5\"><animate attributeName=\"d\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.104;0.175;0.308;0.313;0.55;0.625;1\" values=\"M6.5 3.5L11.5 3.5L11.5 8.5;M6.5 3.5L11.5 3.5L11.5 8.5;M6.005 3.995L11.005 3.995L11.005 8.995;M15.855 -5.855L20.855 -5.855L20.855 -.855;M-8.689 18.689L-3.689 18.689L-3.689 23.689;M7.066 2.934L12.066 2.934L12.066 7.934;M6.5 3.5L11.5 3.5L11.5 8.5;M6.5 3.5L11.5 3.5L11.5 8.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"},"bell-off-strike":{"icon":"bell","duration":3.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 11.5L4.053 10.394C4.347 9.806 4.5 9.158 4.5 8.5L4.5 6C4.5 4.067 6.067 2.5 8 2.5C9.933 2.5 11.5 4.067 11.5 6L11.5 8.5C11.5 9.158 11.653 9.806 11.947 10.394L12.5 11.5\" stroke-dasharray=\"7.366 200\" stroke-dashoffset=\"0\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.208;0.214;0.221;0.228;0.234;0.241;0.248;0.254;0.261;0.268;0.274;0.695;0.702;0.708;0.715;0.722;0.728;0.735;0.742;0.748;0.755;0.762;1\" values=\"7.366 200;7.366 200;7.153 200;7.029 200;6.963 200;6.924 200;6.901 200;6.886 200;6.876 200;6.871 200;6.868 200;6.867 200;6.867 200;6.872 200;6.893 200;6.942 200;7.05 200;7.194 200;7.281 200;7.327 200;7.351 200;7.363 200;7.366 200;7.366 200\"/></path><path d=\"M3.5 11.5L4.053 10.394C4.347 9.806 4.5 9.158 4.5 8.5L4.5 6C4.5 4.067 6.067 2.5 8 2.5C9.933 2.5 11.5 4.067 11.5 6L11.5 8.5C11.5 9.158 11.653 9.806 11.947 10.394L12.5 11.5\" stroke-dasharray=\"15.061 200\" stroke-dashoffset=\"-7.366\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.201;0.208;0.215;0.221;0.228;0.235;0.242;0.249;0.255;0.262;0.268;0.274;0.281;0.288;0.295;0.302;0.308;0.315;0.322;0.647;0.654;0.661;0.668;0.675;0.681;0.688;0.695;0.701;0.708;0.714;0.721;0.728;0.735;0.741;0.748;0.755;0.762;1\" values=\"15.061 200;15.061 200;15.06 200;14.375 200;13.986 200;13.778 200;13.657 200;13.584 200;13.538 200;13.509 200;12.127 200;11.332 200;10.895 200;10.625 200;10.461 200;10.359 200;10.296 200;10.259 200;10.24 200;10.235 200;10.235 200;10.271 200;10.41 200;10.745 200;11.481 200;12.406 200;12.935 200;13.21 200;13.363 200;13.488 200;13.691 200;14.007 200;14.479 200;14.777 200;14.931 200;15.012 200;15.05 200;15.061 200;15.061 200\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.208;0.274;0.695;0.762;1\" values=\"-7.366;-7.366;-8.944;-8.944;-7.366;-7.366\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path><path d=\"M2.5 11.5L13.5 11.5\" stroke-dasharray=\"11.05 200\" stroke-dashoffset=\"0\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.253;0.26;0.267;0.273;0.28;0.287;0.293;0.3;0.307;0.313;0.32;0.649;0.656;0.663;0.669;0.676;0.683;0.689;0.696;0.703;0.709;0.716;1\" values=\"11.05 200;11.05 200;10.145 200;9.651 200;9.385 200;9.23 200;9.134 200;9.074 200;9.037 200;9.015 200;9.003 200;9 200;9 200;9.022 200;9.105 200;9.301 200;9.732 200;10.312 200;10.66 200;10.843 200;10.94 200;10.987 200;11.05 200;11.05 200\"/></path><path fill=\"currentColor\" stroke=\"none\" d=\"M6 12C6 13.105 6.895 14 8 14C9.105 14 10 13.105 10 12L6 12Z\"></path><path d=\"M1.5 1.5L14.5 14.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.292;0.611;0.736;1\" values=\"0 2;0 2;1.05 2;1.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.292;0.611;0.736;1\" values=\"0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.736\" values=\"hidden;visible;hidden\"/></path></svg>"},"bell-ring":{"icon":"bell","duration":2.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.077;0.138;0.223;0.308;0.392;0.469;0.538;1\" values=\"0 8 2;0 8 2;12 8 2;-10 8 2;7.5 8 2;-5 8 2;3 8 2;0 8 2;0 8 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M3.5 11.5L4.05 10.39C4.31 9.86 4.5 9.08 4.5 8.5V6A3.5 3.5 0 0 1 11.5 6V8.5C11.5 9.08 11.69 9.86 11.95 10.39L12.5 11.5\"/><path d=\"M2.5 11.5H13.5\"/></g><path fill=\"currentColor\" stroke=\"none\" d=\"M6 12A2 2 0 0 0 10 12Z\"><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.104;0.165;0.25;0.335;0.419;0.496;0.565;1\" values=\"0 8 2;0 8 2;16.2 8 2;-13.5 8 2;10.125 8 2;-6.75 8 2;4.05 8 2;0 8 2;0 8 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/></path><path visibility=\"hidden\" pathLength=\"1\" d=\"M13 1.5A6 6 0 0 1 15 6\"><animate attributeName=\"stroke-dasharray\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.138;0.192;0.215;0.216;1\" values=\"0 2;0 2;1.05 2;.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.138;0.192;0.215;0.216;1\" values=\"0;0;0;-1;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.138;0.215\" values=\"hidden;visible;hidden\"/></path><path visibility=\"hidden\" pathLength=\"1\" d=\"M3 1.5A6 6 0 0 0 1 6\"><animate attributeName=\"stroke-dasharray\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.223;0.277;0.3;0.3;1\" values=\"0 2;0 2;1.05 2;.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.223;0.277;0.3;0.3;1\" values=\"0;0;0;-1;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.223;0.3\" values=\"hidden;visible;hidden\"/></path></svg>"},"bold-weight":{"icon":"bold","duration":2.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"currentColor\" stroke=\"none\" d=\"M4 2L9.5 2A2.5 2.5 0 0 1 12 4.5A1.5 3 0 0 1 10.5 7.5L10.5 7.5A2.5 3 0 0 1 13 10.5A2.5 3.5 0 0 1 10.5 14L4 14ZM6 4L9 4A1 1 0 0 1 10 5L10 6A1 1 0 0 1 9 7L6 7ZM6 9L10 9A1 1 0 0 1 11 10L11 11A1 1 0 0 1 10 12L6 12Z\" fill-rule=\"evenodd\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.115;0.315;0.446;0.623;0.692;1\" values=\"M4 2L9.5 2A2.5 2.5 0 0 1 12 4.5A1.5 3 0 0 1 10.5 7.5L10.5 7.5A2.5 3 0 0 1 13 10.5A2.5 3.5 0 0 1 10.5 14L4 14ZM6 4L9 4A1 1 0 0 1 10 5L10 6A1 1 0 0 1 9 7L6 7ZM6 9L10 9A1 1 0 0 1 11 10L11 11A1 1 0 0 1 10 12L6 12Z;M4 2L9.5 2A2.5 2.5 0 0 1 12 4.5A1.5 3 0 0 1 10.5 7.5L10.5 7.5A2.5 3 0 0 1 13 10.5A2.5 3.5 0 0 1 10.5 14L4 14ZM6 4L9 4A1 1 0 0 1 10 5L10 6A1 1 0 0 1 9 7L6 7ZM6 9L10 9A1 1 0 0 1 11 10L11 11A1 1 0 0 1 10 12L6 12Z;M4.5 2.5L9.5 2.5A2 2 0 0 1 11.5 4.5A1 2.5 0 0 1 10.5 7L10.5 8A2 2.5 0 0 1 12.5 10.5A2 3 0 0 1 10.5 13.5L4.5 13.5ZM5.5 3.5L9 3.5A1.5 1.5 0 0 1 10.5 5L10.5 6A1.5 1.5 0 0 1 9 7.5L5.5 7.5ZM5.5 8.5L10 8.5A1.5 1.5 0 0 1 11.5 10L11.5 11A1.5 1.5 0 0 1 10 12.5L5.5 12.5Z;M4.5 2.5L9.5 2.5A2 2 0 0 1 11.5 4.5A1 2.5 0 0 1 10.5 7L10.5 8A2 2.5 0 0 1 12.5 10.5A2 3 0 0 1 10.5 13.5L4.5 13.5ZM5.5 3.5L9 3.5A1.5 1.5 0 0 1 10.5 5L10.5 6A1.5 1.5 0 0 1 9 7.5L5.5 7.5ZM5.5 8.5L10 8.5A1.5 1.5 0 0 1 11.5 10L11.5 11A1.5 1.5 0 0 1 10 12.5L5.5 12.5Z;M3.9 1.9L9.5 1.9A2.6 2.6 0 0 1 12.1 4.5A1.6 3.1 0 0 1 10.5 7.6L10.5 7.4A2.6 3.1 0 0 1 13.1 10.5A2.6 3.6 0 0 1 10.5 14.1L3.9 14.1ZM6.1 4.1L9 4.1A.9 .9 0 0 1 9.9 5L9.9 6A.9 .9 0 0 1 9 6.9L6.1 6.9ZM6.1 9.1L10 9.1A.9 .9 0 0 1 10.9 10L10.9 11A.9 .9 0 0 1 10 11.9L6.1 11.9Z;M4 2L9.5 2A2.5 2.5 0 0 1 12 4.5A1.5 3 0 0 1 10.5 7.5L10.5 7.5A2.5 3 0 0 1 13 10.5A2.5 3.5 0 0 1 10.5 14L4 14ZM6 4L9 4A1 1 0 0 1 10 5L10 6A1 1 0 0 1 9 7L6 7ZM6 9L10 9A1 1 0 0 1 11 10L11 11A1 1 0 0 1 10 12L6 12Z;M4 2L9.5 2A2.5 2.5 0 0 1 12 4.5A1.5 3 0 0 1 10.5 7.5L10.5 7.5A2.5 3 0 0 1 13 10.5A2.5 3.5 0 0 1 10.5 14L4 14ZM6 4L9 4A1 1 0 0 1 10 5L10 6A1 1 0 0 1 9 7L6 7ZM6 9L10 9A1 1 0 0 1 11 10L11 11A1 1 0 0 1 10 12L6 12Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"},"bot-signal":{"icon":"bot","duration":3.3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle fill=\"currentColor\" stroke=\"none\" cx=\"7.5\" cy=\"2.5\" r=\"1.5\"><animate attributeName=\"r\" dur=\"3.3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.091;0.121;0.167;0.197;0.248;1\" values=\"1.5;1.5;1.9;1.5;1.9;1.5;1.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></circle><path d=\"M7.5 4L7.5 5.5\"></path><path d=\"M7.5 5.5L11 5.5C11.276 5.5 11.5 5.724 11.5 6L11.5 13C11.5 13.276 11.276 13.5 11 13.5L4 13.5C3.724 13.5 3.5 13.276 3.5 13L3.5 6C3.5 5.724 3.724 5.5 4 5.5L7.5 5.5Z\"></path><path d=\"M1.5 9.5L3.5 9.5\"></path><path d=\"M11.5 9.5L13.5 9.5\"></path><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3.3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.242;0.297;0.379;0.455;0.561;0.652;0.742;0.818;1\" values=\"0 0;0 0;0 -.6;0 -.6;-.7 0;-.7 0;.7 0;.7 0;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M5 9C5 8.448 5.448 8 6 8C6.552 8 7 8.448 7 9C7 9.552 6.552 10 6 10C5.448 10 5 9.552 5 9Z\"><animate attributeName=\"d\" dur=\"3.3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.836;0.861;0.891;0.921;1\" values=\"M5 9C5 8.448 5.448 8 6 8C6.552 8 7 8.448 7 9C7 9.552 6.552 10 6 10C5.448 10 5 9.552 5 9Z;M5 9C5 8.448 5.448 8 6 8C6.552 8 7 8.448 7 9C7 9.552 6.552 10 6 10C5.448 10 5 9.552 5 9Z;M5 9C5 8.934 5.448 8.88 6 8.88C6.552 8.88 7 8.934 7 9C7 9.066 6.552 9.12 6 9.12C5.448 9.12 5 9.066 5 9Z;M5 9C5 8.934 5.448 8.88 6 8.88C6.552 8.88 7 8.934 7 9C7 9.066 6.552 9.12 6 9.12C5.448 9.12 5 9.066 5 9Z;M5 9C5 8.448 5.448 8 6 8C6.552 8 7 8.448 7 9C7 9.552 6.552 10 6 10C5.448 10 5 9.552 5 9Z;M5 9C5 8.448 5.448 8 6 8C6.552 8 7 8.448 7 9C7 9.552 6.552 10 6 10C5.448 10 5 9.552 5 9Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/></path><path fill=\"currentColor\" stroke=\"none\" d=\"M8 9C8 8.448 8.448 8 9 8C9.552 8 10 8.448 10 9C10 9.552 9.552 10 9 10C8.448 10 8 9.552 8 9Z\"><animate attributeName=\"d\" dur=\"3.3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.836;0.861;0.891;0.921;1\" values=\"M8 9C8 8.448 8.448 8 9 8C9.552 8 10 8.448 10 9C10 9.552 9.552 10 9 10C8.448 10 8 9.552 8 9Z;M8 9C8 8.448 8.448 8 9 8C9.552 8 10 8.448 10 9C10 9.552 9.552 10 9 10C8.448 10 8 9.552 8 9Z;M8 9C8 8.934 8.448 8.88 9 8.88C9.552 8.88 10 8.934 10 9C10 9.066 9.552 9.12 9 9.12C8.448 9.12 8 9.066 8 9Z;M8 9C8 8.934 8.448 8.88 9 8.88C9.552 8.88 10 8.934 10 9C10 9.066 9.552 9.12 9 9.12C8.448 9.12 8 9.066 8 9Z;M8 9C8 8.448 8.448 8 9 8C9.552 8 10 8.448 10 9C10 9.552 9.552 10 9 10C8.448 10 8 9.552 8 9Z;M8 9C8 8.448 8.448 8 9 8C9.552 8 10 8.448 10 9C10 9.552 9.552 10 9 10C8.448 10 8 9.552 8 9Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/></path></g></svg>"},"bots-chat":{"icon":"bots","duration":3.4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><mask id=\"w7aBots\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"16\" height=\"16\"><rect width=\"16\" height=\"16\" fill=\"#fff\" stroke=\"none\"/><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.088;0.124;0.176;0.765;0.806;0.859;1\" values=\"0 0;0 0;0 -.7;0 0;0 0;0 .5;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M4 4.5C4 3.672 4.672 3 5.5 3C6.328 3 7 3.672 7 4.5C7 5.328 6.328 6 5.5 6C4.672 6 4 5.328 4 4.5\" fill=\"#000\" stroke=\"#000\" stroke-width=\"2\"/><path d=\"M5.5 6L5.5 7.5\" stroke=\"#000\" stroke-width=\"3\"/><path d=\"M5.5 7.5L9 7.5C9.276 7.5 9.5 7.724 9.5 8L9.5 14C9.5 14.276 9.276 14.5 9 14.5L2 14.5C1.724 14.5 1.5 14.276 1.5 14L1.5 8C1.5 7.724 1.724 7.5 2 7.5L5.5 7.5Z\" fill=\"#000\" stroke=\"#000\" stroke-width=\"3\"/></g></mask><g mask=\"url(#w7aBots)\"><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.253;0.288;0.341;0.779;0.821;0.874;1\" values=\"0 0;0 0;0 -.6;0 0;0 0;0 .5;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><circle fill=\"currentColor\" stroke=\"none\" cx=\"10.5\" cy=\"2.5\" r=\"1.5\"><animate attributeName=\"r\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.253;0.282;0.335;1\" values=\"1.5;1.5;1.8;1.5;1.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></circle><path d=\"M10.5 4L10.5 5.5\"></path><path d=\"M10.5 5.5L14 5.5C14.276 5.5 14.5 5.724 14.5 6L14.5 12C14.5 12.276 14.276 12.5 14 12.5L7 12.5C6.724 12.5 6.5 12.276 6.5 12L6.5 6C6.5 5.724 6.724 5.5 7 5.5L10.5 5.5Z\"></path><path fill=\"currentColor\" stroke=\"none\" d=\"M11 9C11 8.448 11.448 8 12 8C12.552 8 13 8.448 13 9C13 9.552 12.552 10 12 10C11.448 10 11 9.552 11 9Z\"><animate attributeName=\"d\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.559;0.582;0.612;0.641;1\" values=\"M11 9C11 8.448 11.448 8 12 8C12.552 8 13 8.448 13 9C13 9.552 12.552 10 12 10C11.448 10 11 9.552 11 9Z;M11 9C11 8.448 11.448 8 12 8C12.552 8 13 8.448 13 9C13 9.552 12.552 10 12 10C11.448 10 11 9.552 11 9Z;M11 9C11 8.934 11.448 8.88 12 8.88C12.552 8.88 13 8.934 13 9C13 9.066 12.552 9.12 12 9.12C11.448 9.12 11 9.066 11 9Z;M11 9C11 8.934 11.448 8.88 12 8.88C12.552 8.88 13 8.934 13 9C13 9.066 12.552 9.12 12 9.12C11.448 9.12 11 9.066 11 9Z;M11 9C11 8.448 11.448 8 12 8C12.552 8 13 8.448 13 9C13 9.552 12.552 10 12 10C11.448 10 11 9.552 11 9Z;M11 9C11 8.448 11.448 8 12 8C12.552 8 13 8.448 13 9C13 9.552 12.552 10 12 10C11.448 10 11 9.552 11 9Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/></path></g></g><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.088;0.124;0.176;0.765;0.806;0.859;1\" values=\"0 0;0 0;0 -.7;0 0;0 0;0 .5;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><circle fill=\"currentColor\" stroke=\"none\" cx=\"5.5\" cy=\"4.5\" r=\"1.5\"><animate attributeName=\"r\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.088;0.118;0.171;1\" values=\"1.5;1.5;1.9;1.5;1.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></circle><path d=\"M5.5 6L5.5 7.5\"></path><path d=\"M5.5 7.5L9 7.5C9.276 7.5 9.5 7.724 9.5 8L9.5 14C9.5 14.276 9.276 14.5 9 14.5L2 14.5C1.724 14.5 1.5 14.276 1.5 14L1.5 8C1.5 7.724 1.724 7.5 2 7.5L5.5 7.5Z\"></path><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4;0.459;0.676;0.735;1\" values=\"0 0;0 0;.6 0;.6 0;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M3 11C3 10.448 3.448 10 4 10C4.552 10 5 10.448 5 11C5 11.552 4.552 12 4 12C3.448 12 3 11.552 3 11Z\"></path><path fill=\"currentColor\" stroke=\"none\" d=\"M6 11C6 10.448 6.448 10 7 10C7.552 10 8 10.448 8 11C8 11.552 7.552 12 7 12C6.448 12 6 11.552 6 11Z\"></path></g></g></svg>"},"brain-pulse":{"icon":"brain","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.714 5.011C3.253 3.971 3.553 2.751 4.444 2.043C5.334 1.335 6.59 1.317 7.5 2C8.41 1.317 9.666 1.335 10.556 2.043C11.447 2.751 11.747 3.971 11.286 5.011C12.152 4.918 12.979 5.397 13.33 6.194C13.681 6.991 13.476 7.924 12.823 8.5C13.378 8.99 13.618 9.746 13.445 10.466C13.272 11.186 12.716 11.752 11.999 11.937C12.027 13.024 11.348 14.005 10.321 14.362C9.293 14.719 8.153 14.37 7.5 13.5C6.847 14.37 5.707 14.719 4.679 14.362C3.652 14.005 2.973 13.024 3.001 11.937C2.284 11.752 1.728 11.186 1.555 10.466C1.382 9.746 1.622 8.99 2.177 8.5C1.524 7.924 1.319 6.991 1.67 6.194C2.021 5.397 2.848 4.918 3.714 5.011Z\"></path><path d=\"M7.5 2L7.5 13.5\"></path><path d=\"M7.5 5.5L6.5 5.5C5.948 5.5 5.5 5.948 5.5 6.5L5.5 7.5\"></path><path d=\"M7.5 10.5L8.5 10.5C9.052 10.5 9.5 10.052 9.5 9.5L9.5 8.5\"></path><path d=\"M2.5 8.5L3.5 8.5\"></path><path d=\"M12.5 8.5L11.5 8.5\"></path><path d=\"M7.5 11.5L5.5 11.5\"></path><path d=\"M7.5 4.5L9.5 4.5\"></path><path d=\"M7.5 13.5L7.5 2\" stroke-width=\"1.9\" pathLength=\"1\" visibility=\"hidden\"><animate attributeName=\"stroke-dasharray\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.129;0.271;0.311;1\" values=\"0 2;0 2;.217 2;.267 2;.05 2;.05 2\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.129;0.271;0.311;1\" values=\"0;0;0;-.783;-1;-1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.311\" values=\"hidden;visible;hidden\"/></path><path d=\"M7.5 11.5L5.5 11.5\" stroke-width=\"1.9\" pathLength=\"1\" visibility=\"hidden\"><animate attributeName=\"stroke-dasharray\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.142;0.182;0.209;0.249;1\" values=\"0 2;0 2;.6 2;.65 2;.05 2;.05 2\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.142;0.182;0.209;0.249;1\" values=\"0;0;0;-.4;-1;-1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.142;0.249\" values=\"hidden;visible;hidden\"/></path><path d=\"M7.5 10.5L8.5 10.5C9.052 10.5 9.5 10.052 9.5 9.5L9.5 8.5\" stroke-width=\"1.9\" pathLength=\"1\" visibility=\"hidden\"><animate attributeName=\"stroke-dasharray\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.161;0.189;0.241;0.268;1\" values=\"0 2;0 2;.351 2;.401 2;.05 2;.05 2\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.161;0.189;0.241;0.268;1\" values=\"0;0;0;-.649;-1;-1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.161;0.268\" values=\"hidden;visible;hidden\"/></path><path d=\"M7.5 5.5L6.5 5.5C5.948 5.5 5.5 5.948 5.5 6.5L5.5 7.5\" stroke-width=\"1.9\" pathLength=\"1\" visibility=\"hidden\"><animate attributeName=\"stroke-dasharray\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.258;0.285;0.337;0.365;1\" values=\"0 2;0 2;.351 2;.401 2;.05 2;.05 2\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.258;0.285;0.337;0.365;1\" values=\"0;0;0;-.649;-1;-1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.258;0.365\" values=\"hidden;visible;hidden\"/></path><path d=\"M7.5 4.5L9.5 4.5\" stroke-width=\"1.9\" pathLength=\"1\" visibility=\"hidden\"><animate attributeName=\"stroke-dasharray\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.277;0.317;0.344;0.384;1\" values=\"0 2;0 2;.6 2;.65 2;.05 2;.05 2\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.277;0.317;0.344;0.384;1\" values=\"0;0;0;-.4;-1;-1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.277;0.384\" values=\"hidden;visible;hidden\"/></path><path d=\"M7.5 2C8.41 1.317 9.666 1.335 10.556 2.043C11.447 2.751 11.747 3.971 11.286 5.011C12.152 4.918 12.979 5.397 13.33 6.194C13.681 6.991 13.476 7.924 12.823 8.5C13.378 8.99 13.618 9.746 13.445 10.466C13.272 11.186 12.716 11.752 11.999 11.937C12.027 13.024 11.348 14.005 10.321 14.362C9.293 14.719 8.153 14.37 7.5 13.5\" stroke-width=\"1.9\" pathLength=\"1\" visibility=\"hidden\"><animate attributeName=\"stroke-dasharray\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.321;0.362;0.645;0.686;1\" values=\"0 2;0 2;.126 2;.176 2;.05 2;.05 2\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.321;0.362;0.645;0.686;1\" values=\"0;0;0;-.874;-1;-1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.321;0.686\" values=\"hidden;visible;hidden\"/></path><path d=\"M7.5 2C6.59 1.317 5.334 1.335 4.444 2.043C3.553 2.751 3.253 3.971 3.714 5.011C2.848 4.918 2.021 5.397 1.67 6.194C1.319 6.991 1.524 7.924 2.177 8.5C1.622 8.99 1.382 9.746 1.555 10.466C1.728 11.186 2.284 11.752 3.001 11.937C2.973 13.024 3.652 14.005 4.679 14.362C5.707 14.719 6.847 14.37 7.5 13.5\" stroke-width=\"1.9\" pathLength=\"1\" visibility=\"hidden\"><animate attributeName=\"stroke-dasharray\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.321;0.362;0.645;0.686;1\" values=\"0 2;0 2;.126 2;.176 2;.05 2;.05 2\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.321;0.362;0.645;0.686;1\" values=\"0;0;0;-.874;-1;-1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.321;0.686\" values=\"hidden;visible;hidden\"/></path><path d=\"M12.5 8.5L11.5 8.5\" stroke-width=\"1.9\" pathLength=\"1\" visibility=\"hidden\"><animate attributeName=\"stroke-dasharray\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.479;0.51;0.518;0.55;1\" values=\"0 2;0 2;.8 2;.85 2;.05 2;.05 2\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.479;0.51;0.518;0.55;1\" values=\"0;0;0;-.2;-1;-1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.479;0.55\" values=\"hidden;visible;hidden\"/></path><path d=\"M2.5 8.5L3.5 8.5\" stroke-width=\"1.9\" pathLength=\"1\" visibility=\"hidden\"><animate attributeName=\"stroke-dasharray\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.479;0.51;0.518;0.55;1\" values=\"0 2;0 2;.8 2;.85 2;.05 2;.05 2\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.479;0.51;0.518;0.55;1\" values=\"0;0;0;-.2;-1;-1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.479;0.55\" values=\"hidden;visible;hidden\"/></path></svg>"},"bug-crawl":{"icon":"bug","duration":2.4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.125;0.177;0.281;0.385;0.49;0.542;1\" values=\"0 8 9;0 8 9;2 8 9;-2 8 9;2 8 9;-2 8 9;0 8 9;0 8 9\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M8 5.5L11 5.5C11.276 5.5 11.5 5.724 11.5 6L11.5 10C11.5 11.933 9.933 13.5 8 13.5C6.067 13.5 4.5 11.933 4.5 10L4.5 6C4.5 5.724 4.724 5.5 5 5.5L8 5.5Z\"></path><path d=\"M6.5 5.5L6.5 4C6.5 3.172 7.172 2.5 8 2.5C8.828 2.5 9.5 3.172 9.5 4L9.5 5.5\"></path><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.125;0.177;0.281;0.385;0.49;0.542;1\" values=\"0 4.5 5.5;0 4.5 5.5;14 4.5 5.5;-14 4.5 5.5;14 4.5 5.5;-14 4.5 5.5;0 4.5 5.5;0 4.5 5.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M2.5 3.5L4.5 5.5\"></path></g><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.125;0.177;0.281;0.385;0.49;0.542;1\" values=\"0 11.5 7.5;0 11.5 7.5;-14 11.5 7.5;14 11.5 7.5;-14 11.5 7.5;14 11.5 7.5;0 11.5 7.5;0 11.5 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M14.5 7.5L11.5 7.5\"></path></g><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.125;0.177;0.281;0.385;0.49;0.542;1\" values=\"0 4.5 9.5;0 4.5 9.5;14 4.5 9.5;-14 4.5 9.5;14 4.5 9.5;-14 4.5 9.5;0 4.5 9.5;0 4.5 9.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M2.5 11.5L4.5 9.5\"></path></g><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.125;0.177;0.281;0.385;0.49;0.542;1\" values=\"0 11.5 5.5;0 11.5 5.5;14 11.5 5.5;-14 11.5 5.5;14 11.5 5.5;-14 11.5 5.5;0 11.5 5.5;0 11.5 5.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M13.5 3.5L11.5 5.5\"></path></g><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.125;0.177;0.281;0.385;0.49;0.542;1\" values=\"0 4.5 7.5;0 4.5 7.5;-14 4.5 7.5;14 4.5 7.5;-14 4.5 7.5;14 4.5 7.5;0 4.5 7.5;0 4.5 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M1.5 7.5L4.5 7.5\"></path></g><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.125;0.177;0.281;0.385;0.49;0.542;1\" values=\"0 11.5 9.5;0 11.5 9.5;14 11.5 9.5;-14 11.5 9.5;14 11.5 9.5;-14 11.5 9.5;0 11.5 9.5;0 11.5 9.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M13.5 11.5L11.5 9.5\"></path></g></g></svg>"},"calendar-flip":{"icon":"calendar","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2.5L12 2.5C12.828 2.5 13.5 3.172 13.5 4L13.5 13C13.5 13.828 12.828 14.5 12 14.5L4 14.5C3.172 14.5 2.5 13.828 2.5 13L2.5 4C2.5 3.172 3.172 2.5 4 2.5L8 2.5Z\"></path><path d=\"M2.5 5.5L13.5 5.5\"></path><path d=\"M8 2.5L12 2.5C12.828 2.5 13.5 3.172 13.5 4L13.5 13C13.5 13.828 12.828 14.5 12 14.5L4 14.5C3.172 14.5 2.5 13.828 2.5 13L2.5 4C2.5 3.172 3.172 2.5 4 2.5L8 2.5Z\" visibility=\"hidden\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.153;0.183;0.208;0.231;0.251;0.27;0.288;0.305;0.321;0.337;0.352;0.367;0.45;0.503;0.533;0.558;0.581;0.601;0.62;0.638;0.655;0.671;0.687;0.702;0.717;1\" values=\"M8 2.5L12 2.5C12.828 2.5 13.5 3.172 13.5 4L13.5 13C13.5 13.828 12.828 14.5 12 14.5L4 14.5C3.172 14.5 2.5 13.828 2.5 13L2.5 4C2.5 3.172 3.172 2.5 4 2.5L8 2.5Z;M8 2.5L12 2.5C12.828 2.5 13.5 3.172 13.5 4L13.5 13C13.5 13.828 12.828 14.5 12 14.5L4 14.5C3.172 14.5 2.5 13.828 2.5 13L2.5 4C2.5 3.172 3.172 2.5 4 2.5L8 2.5Z;M8 2.5L12.153 2.5C13.013 2.5 13.71 3.121 13.71 3.886L13.71 12.201C13.71 12.966 13.013 13.587 12.153 13.587L3.847 13.587C2.987 13.587 2.29 12.966 2.29 12.201L2.29 3.886C2.29 3.121 2.987 2.5 3.847 2.5L8 2.5Z;M8 2.5L12.283 2.5C13.169 2.5 13.889 2.975 13.889 3.561L13.889 9.925C13.889 10.51 13.169 10.985 12.283 10.985L3.717 10.985C2.831 10.985 2.111 10.51 2.111 9.925L2.111 3.561C2.111 2.975 2.831 2.5 3.717 2.5L8 2.5Z;M8 2.5L12.37 2.5C13.274 2.5 14.008 2.757 14.008 3.074L14.008 6.518C14.008 6.835 13.274 7.092 12.37 7.092L3.63 7.092C2.726 7.092 1.992 6.835 1.992 6.518L1.992 3.074C1.992 2.757 2.726 2.5 3.63 2.5L8 2.5Z;M8 2.5L12.4 2.5C13.311 2.5 14.05 2.5 14.05 2.5L14.05 2.5C14.05 2.5 13.311 2.5 12.4 2.5L3.6 2.5C2.689 2.5 1.95 2.5 1.95 2.5L1.95 2.5C1.95 2.5 2.689 2.5 3.6 2.5L8 2.5Z;M8 2.5L12.37 2.5C13.274 2.5 14.008 2.243 14.008 1.926L14.008 -1.518C14.008 -1.835 13.274 -2.092 12.37 -2.092L3.63 -2.092C2.726 -2.092 1.992 -1.835 1.992 -1.518L1.992 1.926C1.992 2.243 2.726 2.5 3.63 2.5L8 2.5Z;M8 2.5L12.283 2.5C13.169 2.5 13.889 2.025 13.889 1.439L13.889 -4.925C13.889 -5.51 13.169 -5.985 12.283 -5.985L3.717 -5.985C2.831 -5.985 2.111 -5.51 2.111 -4.925L2.111 1.439C2.111 2.025 2.831 2.5 3.717 2.5L8 2.5Z;M8 2.5L12.153 2.5C13.013 2.5 13.71 1.879 13.71 1.114L13.71 -7.201C13.71 -7.966 13.013 -8.587 12.153 -8.587L3.847 -8.587C2.987 -8.587 2.29 -7.966 2.29 -7.201L2.29 1.114C2.29 1.879 2.987 2.5 3.847 2.5L8 2.5Z;M8 2.5L12 2.5C12.828 2.5 13.5 1.828 13.5 1L13.5 -8C13.5 -8.828 12.828 -9.5 12 -9.5L4 -9.5C3.172 -9.5 2.5 -8.828 2.5 -8L2.5 1C2.5 1.828 3.172 2.5 4 2.5L8 2.5Z;M8 2.5L11.617 2.5C12.366 2.5 12.974 1.879 12.974 1.114L12.974 -7.201C12.974 -7.966 12.366 -8.587 11.617 -8.587L4.383 -8.587C3.634 -8.587 3.026 -7.966 3.026 -7.201L3.026 1.114C3.026 1.879 3.634 2.5 4.383 2.5L8 2.5Z;M8 2.5L11.293 2.5C11.975 2.5 12.528 2.025 12.528 1.439L12.528 -4.925C12.528 -5.51 11.975 -5.985 11.293 -5.985L4.707 -5.985C4.025 -5.985 3.472 -5.51 3.472 -4.925L3.472 1.439C3.472 2.025 4.025 2.5 4.707 2.5L8 2.5Z;M8 2.5L11.076 2.5C11.713 2.5 12.23 2.243 12.23 1.926L12.23 -1.518C12.23 -1.835 11.713 -2.092 11.076 -2.092L4.924 -2.092C4.287 -2.092 3.77 -1.835 3.77 -1.518L3.77 1.926C3.77 2.243 4.287 2.5 4.924 2.5L8 2.5Z;M8 2.5L11 2.5C11.621 2.5 12.125 2.5 12.125 2.5L12.125 2.5C12.125 2.5 11.621 2.5 11 2.5L5 2.5C4.379 2.5 3.875 2.5 3.875 2.5L3.875 2.5C3.875 2.5 4.379 2.5 5 2.5L8 2.5Z;M8 2.5L12 2.5C12.828 2.5 13.5 3.172 13.5 4L13.5 13C13.5 13.828 12.828 14.5 12 14.5L4 14.5C3.172 14.5 2.5 13.828 2.5 13L2.5 4C2.5 3.172 3.172 2.5 4 2.5L8 2.5Z;M8 2.5L12.153 2.5C13.013 2.5 13.71 3.121 13.71 3.886L13.71 12.201C13.71 12.966 13.013 13.587 12.153 13.587L3.847 13.587C2.987 13.587 2.29 12.966 2.29 12.201L2.29 3.886C2.29 3.121 2.987 2.5 3.847 2.5L8 2.5Z;M8 2.5L12.283 2.5C13.169 2.5 13.889 2.975 13.889 3.561L13.889 9.925C13.889 10.51 13.169 10.985 12.283 10.985L3.717 10.985C2.831 10.985 2.111 10.51 2.111 9.925L2.111 3.561C2.111 2.975 2.831 2.5 3.717 2.5L8 2.5Z;M8 2.5L12.37 2.5C13.274 2.5 14.008 2.757 14.008 3.074L14.008 6.518C14.008 6.835 13.274 7.092 12.37 7.092L3.63 7.092C2.726 7.092 1.992 6.835 1.992 6.518L1.992 3.074C1.992 2.757 2.726 2.5 3.63 2.5L8 2.5Z;M8 2.5L12.4 2.5C13.311 2.5 14.05 2.5 14.05 2.5L14.05 2.5C14.05 2.5 13.311 2.5 12.4 2.5L3.6 2.5C2.689 2.5 1.95 2.5 1.95 2.5L1.95 2.5C1.95 2.5 2.689 2.5 3.6 2.5L8 2.5Z;M8 2.5L12.37 2.5C13.274 2.5 14.008 2.243 14.008 1.926L14.008 -1.518C14.008 -1.835 13.274 -2.092 12.37 -2.092L3.63 -2.092C2.726 -2.092 1.992 -1.835 1.992 -1.518L1.992 1.926C1.992 2.243 2.726 2.5 3.63 2.5L8 2.5Z;M8 2.5L12.283 2.5C13.169 2.5 13.889 2.025 13.889 1.439L13.889 -4.925C13.889 -5.51 13.169 -5.985 12.283 -5.985L3.717 -5.985C2.831 -5.985 2.111 -5.51 2.111 -4.925L2.111 1.439C2.111 2.025 2.831 2.5 3.717 2.5L8 2.5Z;M8 2.5L12.153 2.5C13.013 2.5 13.71 1.879 13.71 1.114L13.71 -7.201C13.71 -7.966 13.013 -8.587 12.153 -8.587L3.847 -8.587C2.987 -8.587 2.29 -7.966 2.29 -7.201L2.29 1.114C2.29 1.879 2.987 2.5 3.847 2.5L8 2.5Z;M8 2.5L12 2.5C12.828 2.5 13.5 1.828 13.5 1L13.5 -8C13.5 -8.828 12.828 -9.5 12 -9.5L4 -9.5C3.172 -9.5 2.5 -8.828 2.5 -8L2.5 1C2.5 1.828 3.172 2.5 4 2.5L8 2.5Z;M8 2.5L11.617 2.5C12.366 2.5 12.974 1.879 12.974 1.114L12.974 -7.201C12.974 -7.966 12.366 -8.587 11.617 -8.587L4.383 -8.587C3.634 -8.587 3.026 -7.966 3.026 -7.201L3.026 1.114C3.026 1.879 3.634 2.5 4.383 2.5L8 2.5Z;M8 2.5L11.293 2.5C11.975 2.5 12.528 2.025 12.528 1.439L12.528 -4.925C12.528 -5.51 11.975 -5.985 11.293 -5.985L4.707 -5.985C4.025 -5.985 3.472 -5.51 3.472 -4.925L3.472 1.439C3.472 2.025 4.025 2.5 4.707 2.5L8 2.5Z;M8 2.5L11.076 2.5C11.713 2.5 12.23 2.243 12.23 1.926L12.23 -1.518C12.23 -1.835 11.713 -2.092 11.076 -2.092L4.924 -2.092C4.287 -2.092 3.77 -1.835 3.77 -1.518L3.77 1.926C3.77 2.243 4.287 2.5 4.924 2.5L8 2.5Z;M8 2.5L11 2.5C11.621 2.5 12.125 2.5 12.125 2.5L12.125 2.5C12.125 2.5 11.621 2.5 11 2.5L5 2.5C4.379 2.5 3.875 2.5 3.875 2.5L3.875 2.5C3.875 2.5 4.379 2.5 5 2.5L8 2.5Z;M8 2.5L11 2.5C11.621 2.5 12.125 2.5 12.125 2.5L12.125 2.5C12.125 2.5 11.621 2.5 11 2.5L5 2.5C4.379 2.5 3.875 2.5 3.875 2.5L3.875 2.5C3.875 2.5 4.379 2.5 5 2.5L8 2.5Z\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.367;0.45;0.717\" values=\"hidden;visible;hidden;visible;hidden\"/></path><path d=\"M2.5 5.5L13.5 5.5\" visibility=\"hidden\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.153;0.183;0.208;0.231;0.251;0.27;0.288;0.305;0.321;0.337;0.352;0.367;0.45;0.503;0.533;0.558;0.581;0.601;0.62;0.638;0.655;0.671;0.687;0.702;0.717;1\" values=\"M2.5 5.5L13.5 5.5;M2.5 5.5L13.5 5.5;M2.29 5.272L13.71 5.272;M2.111 4.621L13.889 4.621;M1.992 3.648L14.008 3.648;M1.95 2.5L14.05 2.5;M1.992 1.352L14.008 1.352;M2.111 .379L13.889 .379;M2.29 -.272L13.71 -.272;M2.5 -.5L13.5 -.5;M3.026 -.272L12.974 -.272;M3.472 .379L12.528 .379;M3.77 1.352L12.23 1.352;M3.875 2.5L12.125 2.5;M2.5 5.5L13.5 5.5;M2.29 5.272L13.71 5.272;M2.111 4.621L13.889 4.621;M1.992 3.648L14.008 3.648;M1.95 2.5L14.05 2.5;M1.992 1.352L14.008 1.352;M2.111 .379L13.889 .379;M2.29 -.272L13.71 -.272;M2.5 -.5L13.5 -.5;M3.026 -.272L12.974 -.272;M3.472 .379L12.528 .379;M3.77 1.352L12.23 1.352;M3.875 2.5L12.125 2.5;M3.875 2.5L12.125 2.5\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.367;0.45;0.717\" values=\"hidden;visible;hidden;visible;hidden\"/></path><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.233;0.307;0.517;0.583;0.657;1\" values=\"0 0;0 0;0 -.45;0 0;0 0;0 -.45;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M5.5 1.5L5.5 3.5\"></path><path d=\"M10.5 1.5L10.5 3.5\"></path></g></svg>"},"check-double-write":{"icon":"check-double","duration":2.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 8.5L4.5 11.5L11.5 4.5\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.115;0.231;0.231;0.327;0.381;0.465;1\" values=\"1.05 2;1.05 2;.05 2;0 2;0 2;.3 2;1.05 2;1.05 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;.37 0 .63 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.115;0.231;0.231;0.327;0.381;0.465;1\" values=\"0;0;-1;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;.37 0 .63 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.231;0.327\" values=\"visible;hidden;visible\"/></path><path d=\"M8.5 10.5L9.5 11.5L13.5 7.5\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.085;0.2;0.2;0.469;0.523;0.608;1\" values=\"1.05 2;1.05 2;.05 2;0 2;0 2;.2 2;1.05 2;1.05 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;.37 0 .63 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.085;0.2;0.2;0.469;0.523;0.608;1\" values=\"0;0;-1;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;.37 0 .63 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2;0.469\" values=\"visible;hidden;visible\"/></path></svg>"},"check-write":{"icon":"check","duration":2.2,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 8.5L5.5 11.5L12.5 4.5\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"2.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.136;0.2;0.232;0.234;0.309;0.311;0.364;0.386;0.477;1\" values=\"1.05 2;1.05 2;.3 2;.14 2;0 2;0 2;.14 2;.3 2;.31 2;1.05 2;1.05 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;.37 0 .63 1;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.136;0.2;0.232;0.234;0.309;0.311;0.364;0.386;0.477;1\" values=\"0;0;0;0;0;0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;.37 0 .63 1;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.232;0.311\" values=\"visible;hidden;visible\"/><animate attributeName=\"d\" dur=\"2.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.436;0.482;0.545;1\" values=\"M2.5 8.5L5.5 11.5L12.5 4.5;M2.5 8.5L5.5 11.5L12.5 4.5;M2.5 8.5L5.5 11.5L12.9 4.1;M2.5 8.5L5.5 11.5L12.5 4.5;M2.5 8.5L5.5 11.5L12.5 4.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"},"chevron-left-swim":{"icon":"chevron-left","duration":2.4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9.5 3.5L5.5 7.5L9.5 11.5\"><animate attributeName=\"d\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.104;0.175;0.308;0.313;0.55;0.625;1\" values=\"M9.5 3.5L5.5 7.5L9.5 11.5;M9.5 3.5L5.5 7.5L9.5 11.5;M10.2 3.5L6.2 7.5L10.2 11.5;M-1.01 3.5L-5.01 7.5L-1.01 11.5;M25.01 3.5L21.01 7.5L25.01 11.5;M8.7 3.5L4.7 7.5L8.7 11.5;M9.5 3.5L5.5 7.5L9.5 11.5;M9.5 3.5L5.5 7.5L9.5 11.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"},"chevron-right-walk":{"icon":"chevron-right","duration":2.4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 11.5L9.5 7.5L5.5 3.5\"><animate attributeName=\"d\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.104;0.175;0.308;0.313;0.55;0.625;1\" values=\"M5.5 11.5L9.5 7.5L5.5 3.5;M5.5 11.5L9.5 7.5L5.5 3.5;M4.8 11.5L8.8 7.5L4.8 3.5;M17.01 11.5L21.01 7.5L17.01 3.5;M-9.01 11.5L-5.01 7.5L-9.01 3.5;M6.3 11.5L10.3 7.5L6.3 3.5;M5.5 11.5L9.5 7.5L5.5 3.5;M5.5 11.5L9.5 7.5L5.5 3.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"},"chevron-toggle":{"icon":"chevron-down","duration":2.4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 5.5L7.5 9.5L11.5 5.5\"><animate attributeName=\"d\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.125;0.283;0.542;0.7;0.767;0.842;1\" values=\"M3.5 5.5L7.5 9.5L11.5 5.5;M3.5 5.5L7.5 9.5L11.5 5.5;M3.5 9.5L7.5 5.5L11.5 9.5;M3.5 9.5L7.5 5.5L11.5 9.5;M3.5 5.5L7.5 9.5L11.5 5.5;M3.5 5.2L7.5 10.1L11.5 5.2;M3.5 5.5L7.5 9.5L11.5 5.5;M3.5 5.5L7.5 9.5L11.5 5.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"},"chevron-up-hop":{"icon":"chevron-up","duration":2.4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 9.5L7.5 5.5L11.5 9.5\"><animate attributeName=\"d\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.104;0.175;0.308;0.313;0.55;0.625;1\" values=\"M3.5 9.5L7.5 5.5L11.5 9.5;M3.5 9.5L7.5 5.5L11.5 9.5;M3.5 10.2L7.5 6.2L11.5 10.2;M3.5 -1.01L7.5 -5.01L11.5 -1.01;M3.5 25.01L7.5 21.01L11.5 25.01;M3.5 8.7L7.5 4.7L11.5 8.7;M3.5 9.5L7.5 5.5L11.5 9.5;M3.5 9.5L7.5 5.5L11.5 9.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"},"clipboard-clip":{"icon":"clipboard","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.221;0.257;0.357;1\" values=\"0 0;0 0;0 .4;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M5.5 2.5L4 2.5C3.172 2.5 2.5 3.172 2.5 4L2.5 13C2.5 13.828 3.172 14.5 4 14.5L12 14.5C12.828 14.5 13.5 13.828 13.5 13L13.5 4C13.5 3.172 12.828 2.5 12 2.5L10.5 2.5\"></path></g><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.179;0.236;0.336;1\" values=\"0 0;0 0;0 -.7;0 .7;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;.15 .75 .25 1;0 0 1 1\"/><path d=\"M5.5 1.5L10.5 1.5L10.5 3.5L5.5 3.5L5.5 1.5Z\"></path></g><path d=\"M5.5 9.5L7 11L10.5 7.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.293;0.35;0.45;0.75;0.864;0.865;1\" values=\"0 2;0 2;.3 2;1.05 2;1.05 2;.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.293;0.35;0.45;0.75;0.864;0.865;1\" values=\"0;0;0;0;0;-1;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.293;0.864\" values=\"hidden;visible;hidden\"/></path></svg>"},"clock-spin":{"icon":"clock","duration":3.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 7.5C1.5 4.186 4.186 1.5 7.5 1.5C10.814 1.5 13.5 4.186 13.5 7.5C13.5 10.814 10.814 13.5 7.5 13.5C4.186 13.5 1.5 10.814 1.5 7.5Z\"></path><path d=\"M7.5 4.5V7.5\"><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.083;0.097;0.111;0.125;0.139;0.153;0.167;0.181;0.194;0.208;0.222;0.236;0.25;0.264;0.278;0.292;0.306;0.319;0.333;0.347;0.361;0.375;0.389;0.403;0.417;0.431;0.444;0.458;0.472;0.486;0.5;0.514;0.528;0.542;0.556;0.569;0.583;0.597;0.611;0.625;0.639;0.653;0.667;0.681;0.694;0.708;0.722;0.736;0.75;0.764;0.778;0.792;0.806;0.819;0.833;0.847;0.861;0.875;0.889;0.903;0.917;1\" values=\"0 7.5 7.5;0 7.5 7.5;.735 7.5 7.5;5.803 7.5 7.5;19.112 7.5 7.5;43.766 7.5 7.5;81.755 7.5 7.5;133.766 7.5 7.5;199.112 7.5 7.5;275.803 7.5 7.5;360.735 7.5 7.5;450 7.5 7.5;540 7.5 7.5;630 7.5 7.5;720 7.5 7.5;810 7.5 7.5;900 7.5 7.5;990 7.5 7.5;1080 7.5 7.5;1170 7.5 7.5;1260 7.5 7.5;1350 7.5 7.5;1440 7.5 7.5;1530 7.5 7.5;1620 7.5 7.5;1710 7.5 7.5;1800 7.5 7.5;1890 7.5 7.5;1980 7.5 7.5;2070 7.5 7.5;2160 7.5 7.5;2250 7.5 7.5;2340 7.5 7.5;2430 7.5 7.5;2520 7.5 7.5;2610 7.5 7.5;2700 7.5 7.5;2790 7.5 7.5;2880 7.5 7.5;2970 7.5 7.5;3060 7.5 7.5;3150 7.5 7.5;3240 7.5 7.5;3330 7.5 7.5;3420 7.5 7.5;3510 7.5 7.5;3600 7.5 7.5;3690 7.5 7.5;3779.624 7.5 7.5;3867.011 7.5 7.5;3950.034 7.5 7.5;4026.788 7.5 7.5;4095.68 7.5 7.5;4155.511 7.5 7.5;4205.539 7.5 7.5;4245.511 7.5 7.5;4275.68 7.5 7.5;4296.788 7.5 7.5;4310.034 7.5 7.5;4317.011 7.5 7.5;4319.624 7.5 7.5;4320 7.5 7.5;4320 7.5 7.5\"/></path><path d=\"M7.5 7.5H9.5\"><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.083;0.097;0.111;0.125;0.139;0.153;0.167;0.181;0.194;0.208;0.222;0.236;0.25;0.264;0.278;0.292;0.306;0.319;0.333;0.347;0.361;0.375;0.389;0.403;0.417;0.431;0.444;0.458;0.472;0.486;0.5;0.514;0.528;0.542;0.556;0.569;0.583;0.597;0.611;0.625;0.639;0.653;0.667;0.681;0.694;0.708;0.722;0.736;0.75;0.764;0.778;0.792;0.806;0.819;0.833;0.847;0.861;0.875;0.889;0.903;0.917;1\" values=\"0 7.5 7.5;0 7.5 7.5;.061 7.5 7.5;.484 7.5 7.5;1.593 7.5 7.5;3.647 7.5 7.5;6.813 7.5 7.5;11.147 7.5 7.5;16.593 7.5 7.5;22.984 7.5 7.5;30.061 7.5 7.5;37.5 7.5 7.5;45 7.5 7.5;52.5 7.5 7.5;60 7.5 7.5;67.5 7.5 7.5;75 7.5 7.5;82.5 7.5 7.5;90 7.5 7.5;97.5 7.5 7.5;105 7.5 7.5;112.5 7.5 7.5;120 7.5 7.5;127.5 7.5 7.5;135 7.5 7.5;142.5 7.5 7.5;150 7.5 7.5;157.5 7.5 7.5;165 7.5 7.5;172.5 7.5 7.5;180 7.5 7.5;187.5 7.5 7.5;195 7.5 7.5;202.5 7.5 7.5;210 7.5 7.5;217.5 7.5 7.5;225 7.5 7.5;232.5 7.5 7.5;240 7.5 7.5;247.5 7.5 7.5;255 7.5 7.5;262.5 7.5 7.5;270 7.5 7.5;277.5 7.5 7.5;285 7.5 7.5;292.5 7.5 7.5;300 7.5 7.5;307.5 7.5 7.5;314.969 7.5 7.5;322.251 7.5 7.5;329.17 7.5 7.5;335.566 7.5 7.5;341.307 7.5 7.5;346.293 7.5 7.5;350.462 7.5 7.5;353.793 7.5 7.5;356.307 7.5 7.5;358.066 7.5 7.5;359.17 7.5 7.5;359.751 7.5 7.5;359.969 7.5 7.5;360 7.5 7.5;360 7.5 7.5\"/></path></svg>"},"cloud-billow":{"icon":"cloud","duration":3.2,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 12.5C3.515 12.5 1.5 10.485 1.5 8C1.5 5.515 3.515 3.5 6 3.5C8.485 3.5 10.5 5.515 10.5 8C11.865 6.976 13.832 7.591 14.372 9.209C14.911 10.828 13.706 12.5 12 12.5L6 12.5Z\"><animate attributeName=\"d\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.078;0.116;0.153;0.191;0.228;0.266;0.309;0.353;0.397;0.441;0.484;0.525;0.566;0.606;0.647;0.688;0.713;0.738;0.763;0.788;0.813;1\" values=\"M6 12.5C3.515 12.5 1.5 10.485 1.5 8C1.5 5.515 3.515 3.5 6 3.5C8.485 3.5 10.5 5.515 10.5 8C11.865 6.976 13.832 7.591 14.372 9.209C14.911 10.828 13.706 12.5 12 12.5L6 12.5Z;M6 12.5C3.515 12.5 1.5 10.485 1.5 8C1.5 5.515 3.515 3.5 6 3.5C8.485 3.5 10.5 5.515 10.5 8C11.865 6.976 13.832 7.591 14.372 9.209C14.911 10.828 13.706 12.5 12 12.5L6 12.5Z;M5.858 12.5C3.404 12.5 1.415 10.511 1.415 8.057C1.415 5.604 3.404 3.614 5.858 3.614C8.311 3.614 10.301 5.604 10.301 8.057C11.627 6.842 13.76 7.34 14.411 9.016C15.063 10.692 13.826 12.5 12.028 12.5L5.858 12.5Z;M5.575 12.5C3.196 12.5 1.268 10.572 1.268 8.194C1.268 5.815 3.196 3.887 5.575 3.887C7.953 3.887 9.881 5.815 9.881 8.194C11.08 6.589 13.549 6.809 14.447 8.6C15.344 10.391 14.042 12.5 12.038 12.5L5.575 12.5Z;M5.297 12.5C3.008 12.5 1.153 10.645 1.153 8.356C1.153 6.068 3.008 4.213 5.297 4.213C7.585 4.213 9.44 6.068 9.44 8.356C10.447 6.362 13.252 6.243 14.423 8.147C15.594 10.05 14.225 12.5 11.99 12.5L5.297 12.5Z;M5.096 12.5C2.883 12.5 1.089 10.706 1.089 8.493C1.089 6.28 2.883 4.486 5.096 4.486C7.309 4.486 9.103 6.28 9.103 8.493C9.924 6.213 12.974 5.804 14.367 7.787C15.761 9.77 14.342 12.5 11.919 12.5L5.096 12.5Z;M5.018 12.5C2.836 12.5 1.068 10.732 1.068 8.55C1.068 6.368 2.836 4.6 5.018 4.6C7.199 4.6 8.968 6.368 8.968 8.55C9.706 6.159 12.851 5.626 14.336 7.639C15.822 9.653 14.384 12.5 11.882 12.5L5.018 12.5Z;M5.107 12.5C2.879 12.5 1.074 10.694 1.074 8.467C1.074 6.239 2.879 4.434 5.107 4.434C7.334 4.434 9.14 6.239 9.14 8.467C9.984 6.208 13.019 5.828 14.393 7.809C15.768 9.79 14.35 12.5 11.939 12.5L5.107 12.5Z;M5.344 12.5C3.007 12.5 1.112 10.605 1.112 8.268C1.112 5.931 3.007 4.037 5.344 4.037C7.681 4.037 9.575 5.931 9.575 8.268C10.651 6.358 13.394 6.336 14.5 8.229C15.606 10.121 14.241 12.5 12.049 12.5L5.344 12.5Z;M5.693 12.5C3.225 12.5 1.224 10.499 1.224 8.032C1.224 5.564 3.225 3.563 5.693 3.563C8.16 3.563 10.161 5.564 10.161 8.032C11.464 6.623 13.784 7.015 14.553 8.773C15.322 10.531 14.033 12.5 12.115 12.5L5.693 12.5Z;M6.098 12.5C3.52 12.5 1.431 10.411 1.431 7.833C1.431 5.256 3.52 3.166 6.098 3.166C8.675 3.166 10.764 5.256 10.764 7.833C12.188 6.979 14.035 7.717 14.478 9.317C14.921 10.917 13.718 12.5 12.057 12.5L6.098 12.5Z;M6.353 12.5C3.73 12.5 1.603 10.373 1.603 7.75C1.603 5.127 3.73 3 6.353 3C8.976 3 11.103 5.127 11.103 7.75C12.534 7.225 14.093 8.12 14.359 9.621C14.626 11.122 13.472 12.5 11.947 12.5L6.353 12.5Z;M6.255 12.5C3.652 12.5 1.541 10.39 1.541 7.786C1.541 5.183 3.652 3.073 6.255 3.073C8.858 3.073 10.969 5.183 10.969 7.786C12.401 7.134 14.069 7.971 14.403 9.509C14.736 11.047 13.565 12.5 11.991 12.5L6.255 12.5Z;M6.071 12.5C3.516 12.5 1.444 10.429 1.444 7.873C1.444 5.318 3.516 3.246 6.071 3.246C8.626 3.246 10.698 5.318 10.698 7.873C12.109 6.975 13.988 7.682 14.456 9.288C14.924 10.894 13.719 12.5 12.046 12.5L6.071 12.5Z;M5.898 12.5C3.4 12.5 1.375 10.475 1.375 7.977C1.375 5.479 3.4 3.454 5.898 3.454C8.396 3.454 10.421 5.479 10.421 7.977C11.783 6.836 13.864 7.396 14.471 9.066C15.078 10.735 13.841 12.5 12.065 12.5L5.898 12.5Z;M5.776 12.5C3.326 12.5 1.339 10.514 1.339 8.064C1.339 5.613 3.326 3.627 5.776 3.627C8.226 3.627 10.212 5.613 10.212 8.064C11.521 6.747 13.748 7.184 14.461 8.898C15.174 10.612 13.915 12.5 12.058 12.5L5.776 12.5Z;M5.729 12.5C3.299 12.5 1.329 10.53 1.329 8.1C1.329 5.67 3.299 3.7 5.729 3.7C8.159 3.7 10.129 5.67 10.129 8.1C11.412 6.714 13.696 7.1 14.452 8.831C15.208 10.562 13.94 12.5 12.051 12.5L5.729 12.5Z;M5.754 12.5C3.319 12.5 1.344 10.525 1.344 8.09C1.344 5.654 3.319 3.679 5.754 3.679C8.19 3.679 10.165 5.654 10.165 8.09C11.458 6.738 13.712 7.148 14.446 8.868C15.181 10.589 13.919 12.5 12.049 12.5L5.754 12.5Z;M5.817 12.5C3.368 12.5 1.382 10.514 1.382 8.065C1.382 5.615 3.368 3.63 5.817 3.63C8.267 3.63 10.253 5.615 10.253 8.065C11.569 6.798 13.748 7.265 14.431 8.959C15.114 10.653 13.867 12.5 12.04 12.5L5.817 12.5Z;M5.897 12.5C3.431 12.5 1.432 10.501 1.432 8.035C1.432 5.569 3.431 3.57 5.897 3.57C8.363 3.57 10.362 5.569 10.362 8.035C11.703 6.875 13.789 7.409 14.408 9.07C15.027 10.731 13.798 12.5 12.025 12.5L5.897 12.5Z;M5.969 12.5C3.489 12.5 1.479 10.49 1.479 8.01C1.479 5.531 3.489 3.521 5.969 3.521C8.448 3.521 10.458 5.531 10.458 8.01C11.817 6.945 13.82 7.536 14.383 9.167C14.947 10.799 13.735 12.5 12.009 12.5L5.969 12.5Z;M6 12.5C3.515 12.5 1.5 10.485 1.5 8C1.5 5.515 3.515 3.5 6 3.5C8.485 3.5 10.5 5.515 10.5 8C11.865 6.976 13.832 7.591 14.372 9.209C14.911 10.828 13.706 12.5 12 12.5L6 12.5Z;M6 12.5C3.515 12.5 1.5 10.485 1.5 8C1.5 5.515 3.515 3.5 6 3.5C8.485 3.5 10.5 5.515 10.5 8C11.865 6.976 13.832 7.591 14.372 9.209C14.911 10.828 13.706 12.5 12 12.5L6 12.5Z\"/></path></svg>"},"cloud-off-strike":{"icon":"cloud","duration":3.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.32 3.824C4.839 3.615 5.406 3.5 6 3.5C8.485 3.5 10.5 5.515 10.5 8C11.865 6.976 13.832 7.591 14.372 9.209C14.911 10.828 13.706 12.5 12 12.5L6 12.5C3.515 12.5 1.5 10.485 1.5 8C1.5 6.109 2.667 4.49 4.32 3.824\" stroke-dasharray=\"17.357 200\" stroke-dashoffset=\"0\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.197;0.204;0.211;0.218;0.225;0.232;0.239;0.246;0.253;0.26;0.27;0.277;0.284;0.291;0.299;0.306;0.313;0.32;0.327;0.643;0.65;0.657;0.664;0.671;0.678;0.685;0.692;0.699;0.709;0.716;0.723;0.73;0.738;0.745;0.752;0.759;0.766;1\" values=\"17.357 200;17.357 200;17.356 200;16.573 200;16.14 200;15.914 200;15.785 200;15.708 200;15.66 200;15.632 200;15.615 200;14.702 200;14.4 200;14.237 200;14.142 200;14.083 200;14.048 200;14.027 200;14.017 200;14.014 200;14.014 200;14.034 200;14.111 200;14.301 200;14.72 200;15.169 200;15.405 200;15.525 200;15.585 200;15.656 200;15.779 200;16.073 200;16.61 200;17 200;17.196 200;17.297 200;17.344 200;17.357 200;17.357 200\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.204;0.27;0.699;0.766;1\" values=\"0;0;-1.747;-1.747;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path><path d=\"M4.32 3.824C4.839 3.615 5.406 3.5 6 3.5C8.485 3.5 10.5 5.515 10.5 8C11.865 6.976 13.832 7.591 14.372 9.209C14.911 10.828 13.706 12.5 12 12.5L6 12.5C3.515 12.5 1.5 10.485 1.5 8C1.5 6.109 2.667 4.49 4.32 3.824\" stroke-dasharray=\"19.315 200\" stroke-dashoffset=\"-17.357\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.204;0.211;0.218;0.225;0.232;0.239;0.246;0.253;0.26;0.27;0.277;0.284;0.291;0.299;0.306;0.313;0.32;0.327;0.643;0.65;0.657;0.664;0.671;0.678;0.685;0.692;0.699;0.709;0.716;0.723;0.73;0.738;0.745;0.752;0.759;0.766;1\" values=\"19.315 200;19.315 200;19.041 200;18.917 200;18.852 200;18.815 200;18.793 200;18.779 200;18.771 200;18.767 200;18.481 200;18.387 200;18.336 200;18.306 200;18.288 200;18.277 200;18.27 200;18.267 200;18.266 200;18.266 200;18.272 200;18.297 200;18.356 200;18.487 200;18.627 200;18.701 200;18.739 200;18.757 200;18.778 200;18.813 200;18.898 200;19.051 200;19.163 200;19.219 200;19.248 200;19.262 200;19.315 200;19.315 200\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.26;0.327;0.643;0.709;1\" values=\"-17.357;-17.357;-17.856;-17.856;-17.357;-17.357\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path><path d=\"M1.5 1.5L14.5 14.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.292;0.611;0.736;1\" values=\"0 2;0 2;1.05 2;1.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.292;0.611;0.736;1\" values=\"0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.736\" values=\"hidden;visible;hidden\"/></path></svg>"},"compass-settle":{"icon":"compass","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.067;0.107;0.153;0.207;1\" values=\"0 0;0 0;-1 0;.7 0;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M1.5 7.5C1.5 4.186 4.186 1.5 7.5 1.5C10.814 1.5 13.5 4.186 13.5 7.5C13.5 10.814 10.814 13.5 7.5 13.5C4.186 13.5 1.5 10.814 1.5 7.5Z\"></path><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.073;0.167;0.287;0.407;0.527;0.647;0.753;0.84;1\" values=\"0 7.5 7.5;0 7.5 7.5;118 7.5 7.5;-66 7.5 7.5;40 7.5 7.5;-23 7.5 7.5;12 7.5 7.5;-4.5 7.5 7.5;0 7.5 7.5;0 7.5 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M10.5 4.5L9 9L4.5 10.5L6 6L10.5 4.5Z\"></path></g></g></svg>"},"copy-slide":{"icon":"copy","duration":2.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.5 2.5L12 2.5C12.828 2.5 13.5 3.172 13.5 4L13.5 11.5\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.115;0.292;0.462;0.569;0.662;1\" values=\"M4.5 2.5L12 2.5C12.828 2.5 13.5 3.172 13.5 4L13.5 11.5;M4.5 2.5L12 2.5C12.828 2.5 13.5 3.172 13.5 4L13.5 11.5;M4 4.5L10 4.5C10.828 4.5 11.5 5.172 11.5 6L11.5 12;M4 4.5L10 4.5C10.828 4.5 11.5 5.172 11.5 6L11.5 12;M5 2L12.5 2C13.328 2 14 2.672 14 3.5L14 11;M4.5 2.5L12 2.5C12.828 2.5 13.5 3.172 13.5 4L13.5 11.5;M4.5 2.5L12 2.5C12.828 2.5 13.5 3.172 13.5 4L13.5 11.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.462;0.515;0.638;1\" values=\"0 0;0 0;-.45 .45;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M7 4.5L10 4.5C10.828 4.5 11.5 5.172 11.5 6L11.5 12C11.5 12.828 10.828 13.5 10 13.5L4 13.5C3.172 13.5 2.5 12.828 2.5 12L2.5 6C2.5 5.172 3.172 4.5 4 4.5L7 4.5Z\"></path></g></svg>"},"credit-card-swipe":{"icon":"credit-card","duration":2.9,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.5 1.5L11.5 1.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"2.9s\" repeatCount=\"indefinite\" keyTimes=\"0;0.076;0.172;0.71;0.807;0.81;1\" values=\"0 2;0 2;1.05 2;1.05 2;.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.9s\" repeatCount=\"indefinite\" keyTimes=\"0;0.076;0.172;0.71;0.807;0.81;1\" values=\"0;0;0;0;-1;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.9s\" repeatCount=\"indefinite\" keyTimes=\"0;0.076;0.807\" values=\"hidden;visible;hidden\"/></path><path d=\"M4.5 14.5L11.5 14.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"2.9s\" repeatCount=\"indefinite\" keyTimes=\"0;0.076;0.172;0.71;0.807;0.81;1\" values=\"0 2;0 2;1.05 2;1.05 2;.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.9s\" repeatCount=\"indefinite\" keyTimes=\"0;0.076;0.172;0.71;0.807;0.81;1\" values=\"0;0;0;0;-1;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.9s\" repeatCount=\"indefinite\" keyTimes=\"0;0.076;0.807\" values=\"hidden;visible;hidden\"/></path><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.9s\" repeatCount=\"indefinite\" keyTimes=\"0;0.159;0.262;0.421;0.441;0.445;0.641;0.69;1\" values=\"0 0;0 0;-5 0;18 0;18 0;-17 0;.6 0;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M8 3.5L13 3.5C13.828 3.5 14.5 4.172 14.5 5L14.5 11C14.5 11.828 13.828 12.5 13 12.5L3 12.5C2.172 12.5 1.5 11.828 1.5 11L1.5 5C1.5 4.172 2.172 3.5 3 3.5L8 3.5Z\"><animate attributeName=\"d\" dur=\"2.9s\" repeatCount=\"indefinite\" keyTimes=\"0;0.259;0.336;0.414;0.441;0.445;0.543;0.641;0.666;0.69;1\" values=\"M8 3.5L13 3.5C13.828 3.5 14.5 4.172 14.5 5L14.5 11C14.5 11.828 13.828 12.5 13 12.5L3 12.5C2.172 12.5 1.5 11.828 1.5 11L1.5 5C1.5 4.172 2.172 3.5 3 3.5L8 3.5Z;M8 3.5L13 3.5C13.828 3.5 14.5 4.172 14.5 5L14.5 11C14.5 11.828 13.828 12.5 13 12.5L3 12.5C2.172 12.5 1.5 11.828 1.5 11L1.5 5C1.5 4.172 2.172 3.5 3 3.5L8 3.5Z;M8.375 3.5L13.375 3.5C14.203 3.5 14.819 4.172 14.75 5L14.25 11C14.181 11.828 13.453 12.5 12.625 12.5L2.625 12.5C1.797 12.5 1.181 11.828 1.25 11L1.75 5C1.819 4.172 2.547 3.5 3.375 3.5L8.375 3.5Z;M9.5 3.5L14.5 3.5C15.328 3.5 15.776 4.172 15.5 5L13.5 11C13.224 11.828 12.328 12.5 11.5 12.5L1.5 12.5C.672 12.5 .224 11.828 .5 11L2.5 5C2.776 4.172 3.672 3.5 4.5 3.5L9.5 3.5Z;M9.5 3.5L14.5 3.5C15.328 3.5 15.776 4.172 15.5 5L13.5 11C13.224 11.828 12.328 12.5 11.5 12.5L1.5 12.5C.672 12.5 .224 11.828 .5 11L2.5 5C2.776 4.172 3.672 3.5 4.5 3.5L9.5 3.5Z;M9 3.5L14 3.5C14.828 3.5 15.351 4.172 15.167 5L13.833 11C13.649 11.828 12.828 12.5 12 12.5L2 12.5C1.172 12.5 .649 11.828 .833 11L2.167 5C2.351 4.172 3.172 3.5 4 3.5L9 3.5Z;M7.95 3.5L12.95 3.5C13.778 3.5 14.457 4.172 14.467 5L14.533 11C14.543 11.828 13.878 12.5 13.05 12.5L3.05 12.5C2.222 12.5 1.543 11.828 1.533 11L1.467 5C1.457 4.172 2.122 3.5 2.95 3.5L7.95 3.5Z;M7.6 3.5L12.6 3.5C13.428 3.5 14.16 4.172 14.233 5L14.767 11C14.84 11.828 14.228 12.5 13.4 12.5L3.4 12.5C2.572 12.5 1.84 11.828 1.767 11L1.233 5C1.16 4.172 1.772 3.5 2.6 3.5L7.6 3.5Z;M7.8 3.5L12.8 3.5C13.628 3.5 14.33 4.172 14.367 5L14.633 11C14.67 11.828 14.028 12.5 13.2 12.5L3.2 12.5C2.372 12.5 1.67 11.828 1.633 11L1.367 5C1.33 4.172 1.972 3.5 2.8 3.5L7.8 3.5Z;M8 3.5L13 3.5C13.828 3.5 14.5 4.172 14.5 5L14.5 11C14.5 11.828 13.828 12.5 13 12.5L3 12.5C2.172 12.5 1.5 11.828 1.5 11L1.5 5C1.5 4.172 2.172 3.5 3 3.5L8 3.5Z;M8 3.5L13 3.5C13.828 3.5 14.5 4.172 14.5 5L14.5 11C14.5 11.828 13.828 12.5 13 12.5L3 12.5C2.172 12.5 1.5 11.828 1.5 11L1.5 5C1.5 4.172 2.172 3.5 3 3.5L8 3.5Z\"/></path><path d=\"M1.5 6.5L14.5 6.5\"><animate attributeName=\"d\" dur=\"2.9s\" repeatCount=\"indefinite\" keyTimes=\"0;0.259;0.336;0.414;0.441;0.445;0.543;0.641;0.666;0.69;1\" values=\"M1.5 6.5L14.5 6.5;M1.5 6.5L14.5 6.5;M1.625 6.5L14.625 6.5;M2 6.5L15 6.5;M2 6.5L15 6.5;M1.833 6.5L14.833 6.5;M1.483 6.5L14.483 6.5;M1.367 6.5L14.367 6.5;M1.433 6.5L14.433 6.5;M1.5 6.5L14.5 6.5;M1.5 6.5L14.5 6.5\"/></path><path d=\"M3.5 9.5L5.5 9.5\" pathLength=\"1\"><animate attributeName=\"d\" dur=\"2.9s\" repeatCount=\"indefinite\" keyTimes=\"0;0.259;0.336;0.414;0.441;0.445;0.543;0.641;0.666;0.69;1\" values=\"M3.5 9.5L5.5 9.5;M3.5 9.5L5.5 9.5;M3.375 9.5L5.375 9.5;M3 9.5L5 9.5;M3 9.5L5 9.5;M3.167 9.5L5.167 9.5;M3.517 9.5L5.517 9.5;M3.633 9.5L5.633 9.5;M3.567 9.5L5.567 9.5;M3.5 9.5L5.5 9.5;M3.5 9.5L5.5 9.5\"/><animate attributeName=\"stroke-dasharray\" dur=\"2.9s\" repeatCount=\"indefinite\" keyTimes=\"0;0.421;0.424;0.641;0.724;1\" values=\"1.05 2;1.05 2;0 2;0 2;1.05 2;1.05 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.9s\" repeatCount=\"indefinite\" keyTimes=\"0;0.421;0.424;0.641;0.724;1\" values=\"0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.9s\" repeatCount=\"indefinite\" keyTimes=\"0;0.424;0.641\" values=\"visible;hidden;visible\"/></path></g></svg>"},"download-absorb":{"icon":"download","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7.5 1.5V10.5\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.15;0.293;0.321;0.589;0.661;1\" values=\"M7.5 1.5V10.5;M7.5 1.5V10.5;M7.5 1.5V9.8;M7.5 13V13;M7.5 -13V-3;M7.5 2.1V11.1;M7.5 1.5V10.5;M7.5 1.5V10.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M3.5 6.5L7.5 10.5L11.5 6.5\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.15;0.293;0.321;0.589;0.661;1\" values=\"M3.5 6.5L7.5 10.5L11.5 6.5;M3.5 6.5L7.5 10.5L11.5 6.5;M3.5 5.8L7.5 9.8L11.5 5.8;M4.3 12L7.5 13L10.7 12;M3.5 -7L7.5 -3L11.5 -7;M3.5 7.1L7.5 11.1L11.5 7.1;M3.5 6.5L7.5 10.5L11.5 6.5;M3.5 6.5L7.5 10.5L11.5 6.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M1.5 9.5V13C1.5 13.28 1.72 13.5 2 13.5C5.5 13.5 9.5 13.5 13 13.5C13.28 13.5 13.5 13.28 13.5 13V9.5\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.279;0.329;0.414;0.486;1\" values=\"M1.5 9.5V13C1.5 13.28 1.72 13.5 2 13.5C5.5 13.5 9.5 13.5 13 13.5C13.28 13.5 13.5 13.28 13.5 13V9.5;M1.5 9.5V13C1.5 13.28 1.72 13.5 2 13.5C5.5 13.5 9.5 13.5 13 13.5C13.28 13.5 13.5 13.28 13.5 13V9.5;M1.85 9.5V13C1.85 13.28 1.72 13.5 2 13.5C5.5 15 9.5 15 13 13.5C13.28 13.5 13.15 13.28 13.15 13V9.5;M1.35 9.5V13C1.35 13.28 1.72 13.5 2 13.5C5.5 12.8 9.5 12.8 13 13.5C13.28 13.5 13.65 13.28 13.65 13V9.5;M1.5 9.5V13C1.5 13.28 1.72 13.5 2 13.5C5.5 13.5 9.5 13.5 13 13.5C13.28 13.5 13.5 13.28 13.5 13V9.5;M1.5 9.5V13C1.5 13.28 1.72 13.5 2 13.5C5.5 13.5 9.5 13.5 13 13.5C13.28 13.5 13.5 13.28 13.5 13V9.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"},"droplet-fall":{"icon":"droplet","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 1.5C6.5 3.5 3.5 6.5 3.5 10A4.5 4.5 0 0 0 12.5 10C12.5 6.5 9.5 3.5 8 1.5Z\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.286;0.289;0.536;0.686;0.743;1\" values=\"M8 1.5C6.5 3.5 3.5 6.5 3.5 10A4.5 4.5 0 0 0 12.5 10C12.5 6.5 9.5 3.5 8 1.5Z;M8 1.5C6.5 3.5 3.5 6.5 3.5 10A4.5 4.5 0 0 0 12.5 10C12.5 6.5 9.5 3.5 8 1.5Z;M8 19.5C6.5 21.5 3.5 24.5 3.5 28A4.5 4.5 0 0 0 12.5 28C12.5 24.5 9.5 21.5 8 19.5Z;M8 .9C7.955 .96 7.865 1.05 7.865 1.155A.135 .135 0 0 0 8.135 1.155C8.135 1.05 8.045 .96 8 .9Z;M8 1.5C7.25 2.5 5.75 4 5.75 5.75A2.25 2.25 0 0 0 10.25 5.75C10.25 4 8.75 2.5 8 1.5Z;M8 1.5C6.455 3.56 3.365 6.65 3.365 10.255A4.635 4.635 0 0 0 12.635 10.255C12.635 6.65 9.545 3.56 8 1.5Z;M8 1.5C6.5 3.5 3.5 6.5 3.5 10A4.5 4.5 0 0 0 12.5 10C12.5 6.5 9.5 3.5 8 1.5Z;M8 1.5C6.5 3.5 3.5 6.5 3.5 10A4.5 4.5 0 0 0 12.5 10C12.5 6.5 9.5 3.5 8 1.5Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.6 0 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.289;0.357\" values=\"visible;hidden;visible\"/></path><path d=\"M8 14.5H8\" visibility=\"hidden\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.257;0.429;1\" values=\"M8 14.5H8;M8 14.5H8;M2 14.5H14;M2 14.5H14\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.257;0.429\" values=\"hidden;visible;hidden\"/></path></svg>"},"external-link-out":{"icon":"external-link","duration":2.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 2.5L4 2.5C3.172 2.5 2.5 3.172 2.5 4L2.5 12C2.5 12.828 3.172 13.5 4 13.5L12 13.5C12.828 13.5 13.5 12.828 13.5 12L13.5 10.5\"></path><path d=\"M7.5 8.5L13.5 2.5\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.115;0.327;0.331;0.596;0.673;1\" values=\"M7.5 8.5L13.5 2.5;M7.5 8.5L13.5 2.5;M14.5 1.5L22.5 -6.5;M7.5 8.5L7.5 8.5;M7.5 8.5L14.1 1.9;M7.5 8.5L13.5 2.5;M7.5 8.5L13.5 2.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.331;0.365\" values=\"visible;hidden;visible\"/></path><path d=\"M8.5 2.5H13.5V7.5\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.115;0.327;0.331;0.596;0.673;1\" values=\"M8.5 2.5H13.5V7.5;M8.5 2.5H13.5V7.5;M17.5 -6.5H22.5V-1.5;M7.49 8.5H7.5V8.51;M9.1 1.9H14.1V6.9;M8.5 2.5H13.5V7.5;M8.5 2.5H13.5V7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.331;0.365\" values=\"visible;hidden;visible\"/></path></svg>"},"eye-blink":{"icon":"eye","duration":3.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><clipPath id=\"lid\"><path d=\"M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z\"><animate attributeName=\"d\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.489;0.522;0.539;0.611;0.683;0.706;0.767;1\" values=\"M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 8.8 5 9.7 8 9.7C11 9.7 13 8.8 14.5 8C13 8.8 11 9.7 8 9.7C5 9.7 3 8.8 1.5 8Z;M1.5 8C3 8.8 5 9.7 8 9.7C11 9.7 13 8.8 14.5 8C13 8.8 11 9.7 8 9.7C5 9.7 3 8.8 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 8.8 5 9.7 8 9.7C11 9.7 13 8.8 14.5 8C13 8.8 11 9.7 8 9.7C5 9.7 3 8.8 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;0 0 1 1\"/></path></clipPath><path d=\"M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z\"><animate attributeName=\"d\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.489;0.522;0.539;0.611;0.683;0.706;0.767;1\" values=\"M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 8.8 5 9.7 8 9.7C11 9.7 13 8.8 14.5 8C13 8.8 11 9.7 8 9.7C5 9.7 3 8.8 1.5 8Z;M1.5 8C3 8.8 5 9.7 8 9.7C11 9.7 13 8.8 14.5 8C13 8.8 11 9.7 8 9.7C5 9.7 3 8.8 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 8.8 5 9.7 8 9.7C11 9.7 13 8.8 14.5 8C13 8.8 11 9.7 8 9.7C5 9.7 3 8.8 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;0 0 1 1\"/></path><g clip-path=\"url(#lid)\"><circle cx=\"8\" cy=\"8\" r=\"2.5\"><animate attributeName=\"cx\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.083;0.139;0.272;0.344;0.478;0.55;1\" values=\"8;8;6;6;10;10;8;8\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></circle></g></svg>"},"eye-hide":{"icon":"eye","duration":4.2,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><clipPath id=\"w10aLid\"><path d=\"M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z\"><animate attributeName=\"d\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.06;0.1;0.133;0.238;0.271;0.319;0.714;0.755;0.788;0.886;0.919;0.967;1\" values=\"M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 8.694 5 9.338 8 9.7C11 9.338 13 8.694 14.5 8C13 8.694 11 9.338 8 9.7C5 9.338 3 8.694 1.5 8Z;M1.5 5.098C2.563 7.757 5.137 9.5 8 9.5C10.863 9.5 13.437 7.757 14.5 5.098C13.437 7.757 10.863 9.5 8 9.5C5.137 9.5 2.563 7.757 1.5 5.098Z;M1.5 5.098C2.563 7.757 5.137 9.5 8 9.5C10.863 9.5 13.437 7.757 14.5 5.098C13.437 7.757 10.863 9.5 8 9.5C5.137 9.5 2.563 7.757 1.5 5.098Z;M1.5 8C3 8.694 5 9.338 8 9.7C11 9.338 13 8.694 14.5 8C13 8.694 11 9.338 8 9.7C5 9.338 3 8.694 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 8.694 5 9.338 8 9.7C11 9.338 13 8.694 14.5 8C13 8.694 11 9.338 8 9.7C5 9.338 3 8.694 1.5 8Z;M1.5 5.098C2.563 7.757 5.137 9.5 8 9.5C10.863 9.5 13.437 7.757 14.5 5.098C13.437 7.757 10.863 9.5 8 9.5C5.137 9.5 2.563 7.757 1.5 5.098Z;M1.5 5.098C2.563 7.757 5.137 9.5 8 9.5C10.863 9.5 13.437 7.757 14.5 5.098C13.437 7.757 10.863 9.5 8 9.5C5.137 9.5 2.563 7.757 1.5 5.098Z;M1.5 8C3 8.694 5 9.338 8 9.7C11 9.338 13 8.694 14.5 8C13 8.694 11 9.338 8 9.7C5 9.338 3 8.694 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;0 0 1 1\"/></path></clipPath><g><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.321;0.719\" values=\"visible;hidden;visible\"/><path d=\"M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z\"><animate attributeName=\"d\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.06;0.1;0.133;0.238;0.271;0.319;0.714;0.755;0.788;0.886;0.919;0.967;1\" values=\"M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 8.694 5 9.338 8 9.7C11 9.338 13 8.694 14.5 8C13 8.694 11 9.338 8 9.7C5 9.338 3 8.694 1.5 8Z;M1.5 5.098C2.563 7.757 5.137 9.5 8 9.5C10.863 9.5 13.437 7.757 14.5 5.098C13.437 7.757 10.863 9.5 8 9.5C5.137 9.5 2.563 7.757 1.5 5.098Z;M1.5 5.098C2.563 7.757 5.137 9.5 8 9.5C10.863 9.5 13.437 7.757 14.5 5.098C13.437 7.757 10.863 9.5 8 9.5C5.137 9.5 2.563 7.757 1.5 5.098Z;M1.5 8C3 8.694 5 9.338 8 9.7C11 9.338 13 8.694 14.5 8C13 8.694 11 9.338 8 9.7C5 9.338 3 8.694 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 8.694 5 9.338 8 9.7C11 9.338 13 8.694 14.5 8C13 8.694 11 9.338 8 9.7C5 9.338 3 8.694 1.5 8Z;M1.5 5.098C2.563 7.757 5.137 9.5 8 9.5C10.863 9.5 13.437 7.757 14.5 5.098C13.437 7.757 10.863 9.5 8 9.5C5.137 9.5 2.563 7.757 1.5 5.098Z;M1.5 5.098C2.563 7.757 5.137 9.5 8 9.5C10.863 9.5 13.437 7.757 14.5 5.098C13.437 7.757 10.863 9.5 8 9.5C5.137 9.5 2.563 7.757 1.5 5.098Z;M1.5 8C3 8.694 5 9.338 8 9.7C11 9.338 13 8.694 14.5 8C13 8.694 11 9.338 8 9.7C5 9.338 3 8.694 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;0 0 1 1\"/></path><g clip-path=\"url(#w10aLid)\"><circle cx=\"8\" cy=\"8\" r=\"2.5\"/></g></g><path d=\"M6.5 9.337L6.5 11.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.124;0.125;0.157;0.238;0.26;0.26;0.779;0.78;0.812;0.886;0.907;0.908;1\" values=\"0 2;0 2;.3 2;1.05 2;1.05 2;.3 2;0 2;0 2;.3 2;1.05 2;1.05 2;.3 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.124;0.125;0.157;0.238;0.26;0.26;0.779;0.78;0.812;0.886;0.907;0.908;1\" values=\"0;0;0;0;0;0;0;0;0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.125;0.26;0.78;0.907\" values=\"hidden;visible;hidden;visible;hidden\"/></path><path d=\"M9.5 9.337L9.5 11.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.124;0.125;0.157;0.238;0.26;0.26;0.779;0.78;0.812;0.886;0.907;0.908;1\" values=\"0 2;0 2;.3 2;1.05 2;1.05 2;.3 2;0 2;0 2;.3 2;1.05 2;1.05 2;.3 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.124;0.125;0.157;0.238;0.26;0.26;0.779;0.78;0.812;0.886;0.907;0.908;1\" values=\"0;0;0;0;0;0;0;0;0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.125;0.26;0.78;0.907\" values=\"hidden;visible;hidden;visible;hidden\"/></path><path d=\"M2.5 10.5L4.461 8.539\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.124;0.125;0.157;0.238;0.26;0.26;0.779;0.78;0.812;0.886;0.907;0.908;1\" values=\".05 2;.05 2;.35 2;1.05 2;1.05 2;.35 2;.05 2;.05 2;.35 2;1.05 2;1.05 2;.35 2;.05 2;.05 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.124;0.125;0.157;0.238;0.26;0.26;0.779;0.78;0.812;0.886;0.907;0.908;1\" values=\"-1;-1;-.7;0;0;-.7;-1;-1;-.7;0;0;-.7;-1;-1\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.125;0.26;0.78;0.907\" values=\"hidden;visible;hidden;visible;hidden\"/></path><path d=\"M13.5 10.5L11.539 8.539\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.124;0.125;0.157;0.238;0.26;0.26;0.779;0.78;0.812;0.886;0.907;0.908;1\" values=\".05 2;.05 2;.35 2;1.05 2;1.05 2;.35 2;.05 2;.05 2;.35 2;1.05 2;1.05 2;.35 2;.05 2;.05 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.124;0.125;0.157;0.238;0.26;0.26;0.779;0.78;0.812;0.886;0.907;0.908;1\" values=\"-1;-1;-.7;0;0;-.7;-1;-1;-.7;0;0;-.7;-1;-1\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.125;0.26;0.78;0.907\" values=\"hidden;visible;hidden;visible;hidden\"/></path><g visibility=\"hidden\"><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.321;0.719\" values=\"hidden;visible;hidden\"/><path d=\"M11.448 11.448C10.467 12.106 9.332 12.5 8 12.5C5 12.5 3 10.5 1.5 8C2.334 6.61 3.323 5.375 4.552 4.552\"></path><path d=\"M4.552 4.552C5.533 3.894 6.668 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13.666 9.39 12.677 10.625 11.448 11.448\"><animate attributeName=\"stroke-dasharray\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.352;0.395;0.41;0.452;0.61;0.652;0.667;0.71;1\" values=\"16.804 99;16.804 99;15.312 99;14.284 99;12.691 99;12.691 99;14.284 99;15.312 99;16.804 99;16.804 99\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;.15 .75 .25 1;.15 .75 .25 1;0 0 1 1;0 0 1 1;.6 0 .25 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.352;0.395;0.41;0.452;0.61;0.652;0.667;0.71;1\" values=\"0;0;-1.492;-1.989;-1.989;-1.989;-1.989;-1.492;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;.15 .75 .25 1;.15 .75 .25 1;0 0 1 1;0 0 1 1;.6 0 .25 1;.6 0 .25 1;0 0 1 1\"/></path><path d=\"M9.768 9.768A2.5 2.5 0 0 1 6.232 6.232\"></path><path d=\"M6.232 6.232A2.5 2.5 0 0 1 9.768 9.768\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.32;0.321;0.364;0.398;0.399;0.629;0.63;0.662;0.719;0.72;1\" values=\"0 2;0 2;1.05 2;1.05 2;.15 2;0 2;0 2;.1 2;1.05 2;1.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.32;0.321;0.364;0.398;0.399;0.629;0.63;0.662;0.719;0.72;1\" values=\"0;0;0;0;-.9;0;0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.321;0.398;0.63;0.719\" values=\"hidden;visible;hidden;visible;hidden\"/></path></g><path d=\"M1.5 1.5L14.5 14.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.324;0.325;0.352;0.395;0.424;0.576;0.61;0.652;0.653;1\" values=\"0 2;0 2;.06 2;.235 2;.765 2;1.05 2;1.05 2;.765 2;.235 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.324;0.325;0.352;0.395;0.424;0.576;0.61;0.652;0.653;1\" values=\"0;0;0;0;0;0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"4.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.325;0.652\" values=\"hidden;visible;hidden\"/></path></svg>"},"eye-off-blink":{"icon":"eye","duration":4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><clipPath id=\"lidEdge\"><path d=\"M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z\"><animate attributeName=\"d\" dur=\"4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.15;0.205;0.28;0.355;0.65;0.705;0.78;0.855;1\" values=\"M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 8.694 5 9.338 8 9.7C11 9.338 13 8.694 14.5 8C13 8.694 11 9.338 8 9.7C5 9.338 3 8.694 1.5 8Z;M1.5 8C3 8.694 5 9.338 8 9.7C11 9.338 13 8.694 14.5 8C13 8.694 11 9.338 8 9.7C5 9.338 3 8.694 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 8.694 5 9.338 8 9.7C11 9.338 13 8.694 14.5 8C13 8.694 11 9.338 8 9.7C5 9.338 3 8.694 1.5 8Z;M1.5 8C3 8.694 5 9.338 8 9.7C11 9.338 13 8.694 14.5 8C13 8.694 11 9.338 8 9.7C5 9.338 3 8.694 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/></path></clipPath><g><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.28;0.78\" values=\"visible;hidden;visible\"/><path d=\"M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z\"><animate attributeName=\"d\" dur=\"4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.15;0.205;0.28;0.355;0.65;0.705;0.78;0.855;1\" values=\"M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 8.694 5 9.338 8 9.7C11 9.338 13 8.694 14.5 8C13 8.694 11 9.338 8 9.7C5 9.338 3 8.694 1.5 8Z;M1.5 8C3 8.694 5 9.338 8 9.7C11 9.338 13 8.694 14.5 8C13 8.694 11 9.338 8 9.7C5 9.338 3 8.694 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 8.694 5 9.338 8 9.7C11 9.338 13 8.694 14.5 8C13 8.694 11 9.338 8 9.7C5 9.338 3 8.694 1.5 8Z;M1.5 8C3 8.694 5 9.338 8 9.7C11 9.338 13 8.694 14.5 8C13 8.694 11 9.338 8 9.7C5 9.338 3 8.694 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z;M1.5 8C3 5.5 5 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13 10.5 11 12.5 8 12.5C5 12.5 3 10.5 1.5 8Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/></path><g clip-path=\"url(#lidEdge)\"><circle cx=\"8\" cy=\"8\" r=\"2.5\"/></g></g><g visibility=\"hidden\"><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.28;0.78\" values=\"hidden;visible;hidden\"/><path d=\"M4.552 4.552C5.533 3.894 6.668 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13.666 9.39 12.677 10.625 11.448 11.448\" stroke-dasharray=\"12.691 99\" stroke-dashoffset=\"-1.989\"><animate attributeName=\"d\" dur=\"4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.15;0.205;0.28;0.355;0.65;0.705;0.78;0.855;1\" values=\"M4.552 4.552C5.533 3.894 6.668 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13.666 9.39 12.677 10.625 11.448 11.448;M4.552 4.552C5.533 3.894 6.668 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13.666 9.39 12.677 10.625 11.448 11.448;M4.552 9.222C5.533 9.455 6.668 9.629 8 9.7C11 9.338 13 8.694 14.5 8C13.666 8.408 12.677 8.82 11.448 9.222;M4.552 9.222C5.533 9.455 6.668 9.629 8 9.7C11 9.338 13 8.694 14.5 8C13.666 8.408 12.677 8.82 11.448 9.222;M4.552 4.552C5.533 3.894 6.668 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13.666 9.39 12.677 10.625 11.448 11.448;M4.552 4.552C5.533 3.894 6.668 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13.666 9.39 12.677 10.625 11.448 11.448;M4.552 9.222C5.533 9.455 6.668 9.629 8 9.7C11 9.338 13 8.694 14.5 8C13.666 8.408 12.677 8.82 11.448 9.222;M4.552 9.222C5.533 9.455 6.668 9.629 8 9.7C11 9.338 13 8.694 14.5 8C13.666 8.408 12.677 8.82 11.448 9.222;M4.552 4.552C5.533 3.894 6.668 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13.666 9.39 12.677 10.625 11.448 11.448;M4.552 4.552C5.533 3.894 6.668 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13.666 9.39 12.677 10.625 11.448 11.448\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/></path><path d=\"M11.448 11.448C10.467 12.106 9.332 12.5 8 12.5C5 12.5 3 10.5 1.5 8C2.334 6.61 3.323 5.375 4.552 4.552\"><animate attributeName=\"d\" dur=\"4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.15;0.205;0.28;0.355;0.65;0.705;0.78;0.855;1\" values=\"M11.448 11.448C10.467 12.106 9.332 12.5 8 12.5C5 12.5 3 10.5 1.5 8C2.334 6.61 3.323 5.375 4.552 4.552;M11.448 11.448C10.467 12.106 9.332 12.5 8 12.5C5 12.5 3 10.5 1.5 8C2.334 6.61 3.323 5.375 4.552 4.552;M11.448 9.222C10.467 9.455 9.332 9.629 8 9.7C5 9.338 3 8.694 1.5 8C2.334 8.408 3.323 8.82 4.552 9.222;M11.448 9.222C10.467 9.455 9.332 9.629 8 9.7C5 9.338 3 8.694 1.5 8C2.334 8.408 3.323 8.82 4.552 9.222;M11.448 11.448C10.467 12.106 9.332 12.5 8 12.5C5 12.5 3 10.5 1.5 8C2.334 6.61 3.323 5.375 4.552 4.552;M11.448 11.448C10.467 12.106 9.332 12.5 8 12.5C5 12.5 3 10.5 1.5 8C2.334 6.61 3.323 5.375 4.552 4.552;M11.448 9.222C10.467 9.455 9.332 9.629 8 9.7C5 9.338 3 8.694 1.5 8C2.334 8.408 3.323 8.82 4.552 9.222;M11.448 9.222C10.467 9.455 9.332 9.629 8 9.7C5 9.338 3 8.694 1.5 8C2.334 8.408 3.323 8.82 4.552 9.222;M11.448 11.448C10.467 12.106 9.332 12.5 8 12.5C5 12.5 3 10.5 1.5 8C2.334 6.61 3.323 5.375 4.552 4.552;M11.448 11.448C10.467 12.106 9.332 12.5 8 12.5C5 12.5 3 10.5 1.5 8C2.334 6.61 3.323 5.375 4.552 4.552\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/></path><g clip-path=\"url(#lidEdge)\"><path d=\"M9.768 9.768A2.5 2.5 0 0 1 6.232 6.232\"></path></g></g><path d=\"M1.5 1.5L14.5 14.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.195;0.27;0.705;0.77;1\" values=\"0 2;0 2;1.05 2;1.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.195;0.27;0.705;0.77;1\" values=\"0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.195;0.77\" values=\"hidden;visible;hidden\"/></path></svg>"},"eye-off-strike":{"icon":"eye","duration":3.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M11.448 11.448C10.467 12.106 9.332 12.5 8 12.5C5 12.5 3 10.5 1.5 8C2.334 6.61 3.323 5.375 4.552 4.552\"></path><path d=\"M4.552 4.552C5.533 3.894 6.668 3.5 8 3.5C11 3.5 13 5.5 14.5 8C13.666 9.39 12.677 10.625 11.448 11.448\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2;0.25;0.267;0.317;0.65;0.7;0.717;0.767;1\" values=\"16.804 99;16.804 99;15.312 99;14.284 99;12.691 99;12.691 99;14.284 99;15.312 99;16.804 99;16.804 99\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;.15 .75 .25 1;.15 .75 .25 1;0 0 1 1;0 0 1 1;.6 0 .25 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2;0.25;0.267;0.317;0.65;0.7;0.717;0.767;1\" values=\"0;0;-1.492;-1.989;-1.989;-1.989;-1.989;-1.492;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;.15 .75 .25 1;.15 .75 .25 1;0 0 1 1;0 0 1 1;.6 0 .25 1;.6 0 .25 1;0 0 1 1\"/></path><path d=\"M9.768 9.768A2.5 2.5 0 0 1 6.232 6.232\"></path><path d=\"M6.232 6.232A2.5 2.5 0 0 1 9.768 9.768\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.214;0.256;0.256;0.672;0.711;1\" values=\"1.05 2;1.05 2;.05 2;0 2;0 2;1.05 2;1.05 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.214;0.256;0.256;0.672;0.711;1\" values=\"0;0;-1;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.256;0.672\" values=\"visible;hidden;visible\"/></path><path d=\"M1.5 1.5L14.5 14.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.2;0.25;0.283;0.611;0.65;0.7;0.733;1\" values=\"0 2;0 2;.235 2;.765 2;1.05 2;1.05 2;.765 2;.235 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.2;0.25;0.283;0.611;0.65;0.7;0.733;1\" values=\"0;0;0;0;0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.733\" values=\"hidden;visible;hidden\"/></path></svg>"},"file-corner":{"icon":"file","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 1.5L7.5 1.5C8.14 1.5 8.754 1.754 9.207 2.207L11.793 4.793C12.246 5.246 12.5 5.86 12.5 6.5L12.5 13C12.5 13.828 11.828 14.5 11 14.5L5 14.5C4.172 14.5 3.5 13.828 3.5 13L3.5 3C3.5 2.172 4.172 1.5 5 1.5L6 1.5Z\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2;0.307;0.479;0.579;1\" values=\"M6 1.5L7.5 1.5C8.14 1.5 8.754 1.754 9.207 2.207L11.793 4.793C12.246 5.246 12.5 5.86 12.5 6.5L12.5 13C12.5 13.828 11.828 14.5 11 14.5L5 14.5C4.172 14.5 3.5 13.828 3.5 13L3.5 3C3.5 2.172 4.172 1.5 5 1.5L6 1.5Z;M6 1.5L7.5 1.5C8.14 1.5 8.754 1.754 9.207 2.207L11.793 4.793C12.246 5.246 12.5 5.86 12.5 6.5L12.5 13C12.5 13.828 11.828 14.5 11 14.5L5 14.5C4.172 14.5 3.5 13.828 3.5 13L3.5 3C3.5 2.172 4.172 1.5 5 1.5L6 1.5Z;M6 1.5L7.5 1.5C8.5 1.5 9.5 1.5 10.5 1.5L11 1.5C11.828 1.5 12.5 2.172 12.5 3L12.5 13C12.5 13.828 11.828 14.5 11 14.5L5 14.5C4.172 14.5 3.5 13.828 3.5 13L3.5 3C3.5 2.172 4.172 1.5 5 1.5L6 1.5Z;M6 1.5L7.5 1.5C8.5 1.5 9.5 1.5 10.5 1.5L11 1.5C11.828 1.5 12.5 2.172 12.5 3L12.5 13C12.5 13.828 11.828 14.5 11 14.5L5 14.5C4.172 14.5 3.5 13.828 3.5 13L3.5 3C3.5 2.172 4.172 1.5 5 1.5L6 1.5Z;M6 1.5L7.5 1.5C8.14 1.5 8.754 1.754 9.207 2.207L11.793 4.793C12.246 5.246 12.5 5.86 12.5 6.5L12.5 13C12.5 13.828 11.828 14.5 11 14.5L5 14.5C4.172 14.5 3.5 13.828 3.5 13L3.5 3C3.5 2.172 4.172 1.5 5 1.5L6 1.5Z;M6 1.5L7.5 1.5C8.14 1.5 8.754 1.754 9.207 2.207L11.793 4.793C12.246 5.246 12.5 5.86 12.5 6.5L12.5 13C12.5 13.828 11.828 14.5 11 14.5L5 14.5C4.172 14.5 3.5 13.828 3.5 13L3.5 3C3.5 2.172 4.172 1.5 5 1.5L6 1.5Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1\"/></path><path d=\"M8.5 1.5L8.5 4C8.5 4.828 9.172 5.5 10 5.5L12.5 5.5\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.207;0.307;0.479;0.579;0.664;0.736;1\" values=\"M8.5 1.5L8.5 4C8.5 4.828 9.172 5.5 10 5.5L12.5 5.5;M8.5 1.5L8.5 4C8.5 4.828 9.172 5.5 10 5.5L12.5 5.5;M8.5 1.5L9.8 2.8C10.2 3.2 10.8 3.8 11.2 4.2L12.5 5.5;M8.5 1.5L11 1.5C11.828 1.5 12.5 2.172 12.5 3L12.5 5.5;M8.5 1.5L11 1.5C11.828 1.5 12.5 2.172 12.5 3L12.5 5.5;M8.5 1.5L9.8 2.8C10.2 3.2 10.8 3.8 11.2 4.2L12.5 5.5;M8.5 1.5L8.24 4.24C8.16 5.154 8.846 5.84 9.76 5.76L12.5 5.5;M8.5 1.5L8.5 4C8.5 4.828 9.172 5.5 10 5.5L12.5 5.5;M8.5 1.5L8.5 4C8.5 4.828 9.172 5.5 10 5.5L12.5 5.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"},"files-fan":{"icon":"files","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.121;0.286;0.429;0.529;1\" values=\"0 11.5 14.5;0 11.5 14.5;-4 11.5 14.5;-4 11.5 14.5;0 11.5 14.5;0 11.5 14.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1\"/><path d=\"M2.5 3.5L2.5 3.5L2.5 13C2.5 13.828 3.172 14.5 4 14.5L11.5 14.5\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.143;0.286;0.429;0.518;1\" values=\"M2.5 3.5L2.5 3.5L2.5 13C2.5 13.828 3.172 14.5 4 14.5L11.5 14.5;M2.5 3.5L2.5 3.5L2.5 13C2.5 13.828 3.172 14.5 4 14.5L11.5 14.5;M4.3 3.5L2.5 3.5L2.5 13C2.5 13.828 3.172 14.5 4 14.5L11.5 14.5;M4.3 3.5L2.5 3.5L2.5 13C2.5 13.828 3.172 14.5 4 14.5L11.5 14.5;M2.5 3.5L2.5 3.5L2.5 13C2.5 13.828 3.172 14.5 4 14.5L11.5 14.5;M2.5 3.5L2.5 3.5L2.5 13C2.5 13.828 3.172 14.5 4 14.5L11.5 14.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1\"/></path></g><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.279;0.429;0.543;0.582;0.621;1\" values=\"0 13.5 12.5;0 13.5 12.5;6 13.5 12.5;6 13.5 12.5;0 13.5 12.5;1 13.5 12.5;0 13.5 12.5;0 13.5 12.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1\"/><path d=\"M7 1.5L8.5 1.5C9.14 1.5 9.754 1.754 10.207 2.207L12.793 4.793C13.246 5.246 13.5 5.86 13.5 6.5L13.5 11C13.5 11.828 12.828 12.5 12 12.5L6 12.5C5.172 12.5 4.5 11.828 4.5 11L4.5 3C4.5 2.172 5.172 1.5 6 1.5L7 1.5Z\"></path><path d=\"M9.5 1.5L9.5 4C9.5 4.828 10.172 5.5 11 5.5L13.5 5.5\"></path></g></svg>"},"filter-drip":{"icon":"filter","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7.5 2.5L13 2.5C13.276 2.5 13.5 2.724 13.5 3L13.5 3C13.5 3.32 13.373 3.627 13.146 3.854L9.207 7.793C8.754 8.246 8.5 8.86 8.5 9.5L8.5 12.5C8.5 13.052 8.052 13.5 7.5 13.5L7.5 13.5C6.948 13.5 6.5 13.052 6.5 12.5L6.5 9.5C6.5 8.86 6.246 8.246 5.793 7.793L1.854 3.854C1.627 3.627 1.5 3.32 1.5 3L1.5 3C1.5 2.724 1.724 2.5 2 2.5L7.5 2.5Z\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.293;0.329;0.386;0.4;0.436;0.493;0.507;0.543;0.6;1\" values=\"M7.5 2.5L13 2.5C13.276 2.5 13.5 2.724 13.5 3L13.5 3C13.5 3.32 13.373 3.627 13.146 3.854L9.207 7.793C8.754 8.246 8.5 8.86 8.5 9.5L8.5 12.5C8.5 13.052 8.052 13.5 7.5 13.5L7.5 13.5C6.948 13.5 6.5 13.052 6.5 12.5L6.5 9.5C6.5 8.86 6.246 8.246 5.793 7.793L1.854 3.854C1.627 3.627 1.5 3.32 1.5 3L1.5 3C1.5 2.724 1.724 2.5 2 2.5L7.5 2.5Z;M7.5 2.5L13 2.5C13.276 2.5 13.5 2.724 13.5 3L13.5 3C13.5 3.32 13.373 3.627 13.146 3.854L9.207 7.793C8.754 8.246 8.5 8.86 8.5 9.5L8.5 12.5C8.5 13.052 8.052 13.5 7.5 13.5L7.5 13.5C6.948 13.5 6.5 13.052 6.5 12.5L6.5 9.5C6.5 8.86 6.246 8.246 5.793 7.793L1.854 3.854C1.627 3.627 1.5 3.32 1.5 3L1.5 3C1.5 2.724 1.724 2.5 2 2.5L7.5 2.5Z;M7.5 2.5L13 2.5C13.276 2.5 13.5 2.724 13.5 3L13.5 3C13.5 3.32 13.373 3.627 13.146 3.854L9.082 7.793C8.52 8.246 8.16 8.86 8 9.5L8 12.5C8 13.052 7.776 13.5 7.5 13.5L7.5 13.5C7.224 13.5 7 13.052 7 12.5L7 9.5C6.84 8.86 6.48 8.246 5.918 7.793L1.854 3.854C1.627 3.627 1.5 3.32 1.5 3L1.5 3C1.5 2.724 1.724 2.5 2 2.5L7.5 2.5Z;M7.5 2.5L13 2.5C13.276 2.5 13.5 2.724 13.5 3L13.5 3C13.5 3.32 13.373 3.627 13.146 3.854L9.207 7.793C8.754 8.246 8.5 8.86 8.5 9.5L8.5 12.5C8.5 13.052 8.052 13.5 7.5 13.5L7.5 13.5C6.948 13.5 6.5 13.052 6.5 12.5L6.5 9.5C6.5 8.86 6.246 8.246 5.793 7.793L1.854 3.854C1.627 3.627 1.5 3.32 1.5 3L1.5 3C1.5 2.724 1.724 2.5 2 2.5L7.5 2.5Z;M7.5 2.5L13 2.5C13.276 2.5 13.5 2.724 13.5 3L13.5 3C13.5 3.32 13.373 3.627 13.146 3.854L9.207 7.793C8.754 8.246 8.5 8.86 8.5 9.5L8.5 12.5C8.5 13.052 8.052 13.5 7.5 13.5L7.5 13.5C6.948 13.5 6.5 13.052 6.5 12.5L6.5 9.5C6.5 8.86 6.246 8.246 5.793 7.793L1.854 3.854C1.627 3.627 1.5 3.32 1.5 3L1.5 3C1.5 2.724 1.724 2.5 2 2.5L7.5 2.5Z;M7.5 2.5L13 2.5C13.276 2.5 13.5 2.724 13.5 3L13.5 3C13.5 3.32 13.373 3.627 13.146 3.854L9.082 7.793C8.52 8.246 8.16 8.86 8 9.5L8 12.5C8 13.052 7.776 13.5 7.5 13.5L7.5 13.5C7.224 13.5 7 13.052 7 12.5L7 9.5C6.84 8.86 6.48 8.246 5.918 7.793L1.854 3.854C1.627 3.627 1.5 3.32 1.5 3L1.5 3C1.5 2.724 1.724 2.5 2 2.5L7.5 2.5Z;M7.5 2.5L13 2.5C13.276 2.5 13.5 2.724 13.5 3L13.5 3C13.5 3.32 13.373 3.627 13.146 3.854L9.207 7.793C8.754 8.246 8.5 8.86 8.5 9.5L8.5 12.5C8.5 13.052 8.052 13.5 7.5 13.5L7.5 13.5C6.948 13.5 6.5 13.052 6.5 12.5L6.5 9.5C6.5 8.86 6.246 8.246 5.793 7.793L1.854 3.854C1.627 3.627 1.5 3.32 1.5 3L1.5 3C1.5 2.724 1.724 2.5 2 2.5L7.5 2.5Z;M7.5 2.5L13 2.5C13.276 2.5 13.5 2.724 13.5 3L13.5 3C13.5 3.32 13.373 3.627 13.146 3.854L9.207 7.793C8.754 8.246 8.5 8.86 8.5 9.5L8.5 12.5C8.5 13.052 8.052 13.5 7.5 13.5L7.5 13.5C6.948 13.5 6.5 13.052 6.5 12.5L6.5 9.5C6.5 8.86 6.246 8.246 5.793 7.793L1.854 3.854C1.627 3.627 1.5 3.32 1.5 3L1.5 3C1.5 2.724 1.724 2.5 2 2.5L7.5 2.5Z;M7.5 2.5L13 2.5C13.276 2.5 13.5 2.724 13.5 3L13.5 3C13.5 3.32 13.373 3.627 13.146 3.854L9.082 7.793C8.52 8.246 8.16 8.86 8 9.5L8 12.5C8 13.052 7.776 13.5 7.5 13.5L7.5 13.5C7.224 13.5 7 13.052 7 12.5L7 9.5C6.84 8.86 6.48 8.246 5.918 7.793L1.854 3.854C1.627 3.627 1.5 3.32 1.5 3L1.5 3C1.5 2.724 1.724 2.5 2 2.5L7.5 2.5Z;M7.5 2.5L13 2.5C13.276 2.5 13.5 2.724 13.5 3L13.5 3C13.5 3.32 13.373 3.627 13.146 3.854L9.207 7.793C8.754 8.246 8.5 8.86 8.5 9.5L8.5 12.5C8.5 13.052 8.052 13.5 7.5 13.5L7.5 13.5C6.948 13.5 6.5 13.052 6.5 12.5L6.5 9.5C6.5 8.86 6.246 8.246 5.793 7.793L1.854 3.854C1.627 3.627 1.5 3.32 1.5 3L1.5 3C1.5 2.724 1.724 2.5 2 2.5L7.5 2.5Z;M7.5 2.5L13 2.5C13.276 2.5 13.5 2.724 13.5 3L13.5 3C13.5 3.32 13.373 3.627 13.146 3.854L9.207 7.793C8.754 8.246 8.5 8.86 8.5 9.5L8.5 12.5C8.5 13.052 8.052 13.5 7.5 13.5L7.5 13.5C6.948 13.5 6.5 13.052 6.5 12.5L6.5 9.5C6.5 8.86 6.246 8.246 5.793 7.793L1.854 3.854C1.627 3.627 1.5 3.32 1.5 3L1.5 3C1.5 2.724 1.724 2.5 2 2.5L7.5 2.5Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;0 0 1 1\"/></path><circle visibility=\"hidden\" fill=\"currentColor\" stroke=\"none\" r=\".8\"><animateMotion path=\"M4.5 -1V4.5C4.5 5.5 7.5 6.5 7.5 9V16.5\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.071;0.179;0.293;0.4;0.464;1\" keyPoints=\"0;0;0.22;0.58;0.82;1;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;0 0 1 1\"/><animate attributeName=\"r\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.25;0.293;0.4;0.429;1\" values=\"0.8;0.8;0.5;0.5;0.7;0.7\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.071;0.464\" values=\"hidden;visible;hidden\"/></circle><circle visibility=\"hidden\" fill=\"currentColor\" stroke=\"none\" r=\".8\"><animateMotion path=\"M10.5 -1V4.5C10.5 5.5 7.5 6.5 7.5 9V16.5\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.179;0.286;0.4;0.507;0.571;1\" keyPoints=\"0;0;0.22;0.58;0.82;1;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;0 0 1 1\"/><animate attributeName=\"r\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.357;0.4;0.507;0.536;1\" values=\"0.8;0.8;0.5;0.5;0.7;0.7\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.179;0.571\" values=\"hidden;visible;hidden\"/></circle><circle visibility=\"hidden\" fill=\"currentColor\" stroke=\"none\" r=\".8\"><animateMotion path=\"M7.5 -1V16.5\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.286;0.393;0.507;0.614;0.679;1\" keyPoints=\"0;0;0.22;0.58;0.82;1;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;0 0 1 1\"/><animate attributeName=\"r\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.464;0.507;0.614;0.643;1\" values=\"0.8;0.8;0.5;0.5;0.7;0.7\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.286;0.679\" values=\"hidden;visible;hidden\"/></circle></svg>"},"flag-wave":{"icon":"flag","duration":3.4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 14.5V2.5C3.5 2 4 1.5 5 1.5C6 1.5 7 2 8 2.5C9 3 10 3.5 11 3.5C12 3.5 12.5 3 13.5 2.5L13.5 8.5C12.5 9 12 9.5 11 9.5C10 9.5 9 9 8 8.5C7 8 6 7.5 5 7.5C4 7.5 3.5 8 2.5 8.5\"><animate attributeName=\"d\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.059;0.094;0.13;0.165;0.201;0.237;0.272;0.308;0.343;0.379;0.414;0.45;0.485;0.521;0.556;0.592;0.627;0.663;0.699;0.734;0.77;0.805;0.841;0.876;0.912;1\" values=\"M2.5 14.5V2.5C3.5 2 4 1.5 5 1.5C6 1.5 7 2 8 2.5C9 3 10 3.5 11 3.5C12 3.5 12.5 3 13.5 2.5L13.5 8.5C12.5 9 12 9.5 11 9.5C10 9.5 9 9 8 8.5C7 8 6 7.5 5 7.5C4 7.5 3.5 8 2.5 8.5;M2.5 14.5V2.5C3.5 2 4 1.5 5 1.5C6 1.5 7 2 8 2.5C9 3 10 3.5 11 3.5C12 3.5 12.5 3 13.5 2.5L13.5 8.5C12.5 9 12 9.5 11 9.5C10 9.5 9 9 8 8.5C7 8 6 7.5 5 7.5C4 7.5 3.5 8 2.5 8.5;M2.5 14.5V2.5C3.333 2.533 4.167 1.77 5 1.484C6 1.14 7 1.806 8 2.4C9 2.995 10 3.573 11 3.545C11.833 3.521 12.667 3.095 13.5 2.6L13.5 8.6C12.667 9.095 11.833 9.521 11 9.545C10 9.573 9 8.995 8 8.4C7 7.806 6 7.14 5 7.484C4.167 7.77 3.333 8.533 2.5 8.5;M2.5 14.5V2.5C3.333 2.632 4.167 1.963 5 1.55C6 1.055 7 1.524 8 2.105C9 2.685 10 3.421 11 3.562C11.833 3.68 12.667 3.379 13.5 2.895L13.5 8.895C12.667 9.379 11.833 9.68 11 9.562C10 9.421 9 8.685 8 8.105C7 7.524 6 7.055 5 7.55C4.167 7.963 3.333 8.632 2.5 8.5;M2.5 14.5V2.5C3.333 2.774 4.167 2.391 5 1.843C6 1.185 7 1.232 8 1.679C9 2.125 10 2.99 11 3.391C11.833 3.725 12.667 3.693 13.5 3.321L13.5 9.321C12.667 9.693 11.833 9.725 11 9.391C10 8.99 9 8.125 8 7.679C7 7.232 6 7.185 5 7.843C4.167 8.391 3.333 8.774 2.5 8.5;M2.5 14.5V2.5C3.333 2.886 4.167 3.027 5 2.463C6 1.786 7 1.226 8 1.343C9 1.459 10 2.229 11 2.867C11.833 3.398 12.667 3.754 13.5 3.657L13.5 9.657C12.667 9.754 11.833 9.398 11 8.867C10 8.229 9 7.459 8 7.343C7 7.226 6 7.786 5 8.463C4.167 9.027 3.333 8.886 2.5 8.5;M2.5 14.5V2.5C3.333 2.846 4.167 3.586 5 3.268C6 2.886 7 1.819 8 1.461C9 1.103 10 1.39 11 2.028C11.833 2.56 12.667 3.241 13.5 3.539L13.5 9.539C12.667 9.241 11.833 8.56 11 8.028C10 7.39 9 7.103 8 7.461C7 7.819 6 8.886 5 9.268C4.167 9.586 3.333 8.846 2.5 8.5;M2.5 14.5V2.5C3.333 2.581 4.167 3.57 5 3.746C6 3.957 7 2.955 8 2.257C9 1.558 10 1.087 11 1.324C11.833 1.521 12.667 2.161 13.5 2.743L13.5 8.743C12.667 8.161 11.833 7.521 11 7.324C10 7.087 9 7.558 8 8.257C7 8.955 6 9.957 5 9.746C4.167 9.57 3.333 8.581 2.5 8.5;M2.5 14.5V2.5C3.333 2.215 4.167 2.715 5 3.318C6 4.041 7 3.898 8 3.355C9 2.813 10 1.845 11 1.439C11.833 1.1 12.667 1.193 13.5 1.645L13.5 7.645C12.667 7.193 11.833 7.1 11 7.439C10 7.845 9 8.813 8 9.355C7 9.898 6 10.041 5 9.318C4.167 8.715 3.333 8.215 2.5 8.5;M2.5 14.5V2.5C3.333 2.072 4.167 1.573 5 2.093C6 2.718 7 3.654 8 3.783C9 3.913 10 3.285 11 2.541C11.833 1.921 12.667 1.324 13.5 1.217L13.5 7.217C12.667 7.324 11.833 7.921 11 8.541C10 9.285 9 9.913 8 9.783C7 9.654 6 8.718 5 8.093C4.167 7.573 3.333 8.072 2.5 8.5;M2.5 14.5V2.5C3.333 2.362 4.167 1.304 5 1.197C6 1.069 7 2.197 8 2.915C9 3.633 10 4.022 11 3.685C11.833 3.404 12.667 2.683 13.5 2.085L13.5 8.085C12.667 8.683 11.833 9.404 11 9.685C10 10.022 9 9.633 8 8.915C7 8.197 6 7.069 5 7.197C4.167 7.304 3.333 8.362 2.5 8.5;M2.5 14.5V2.5C3.333 2.822 4.167 2.368 5 1.722C6 .946 7 1.005 8 1.533C9 2.062 10 3.082 11 3.553C11.833 3.946 12.667 3.907 13.5 3.467L13.5 9.467C12.667 9.907 11.833 9.946 11 9.553C10 9.082 9 8.062 8 7.533C7 7.005 6 6.946 5 7.722C4.167 8.368 3.333 8.822 2.5 8.5;M2.5 14.5V2.5C3.333 2.914 4.167 3.625 5 3.19C6 2.669 7 1.553 8 1.257C9 .961 10 1.418 11 2.163C11.833 2.784 12.667 3.496 13.5 3.743L13.5 9.743C12.667 9.496 11.833 8.784 11 8.163C10 7.418 9 6.961 8 7.257C7 7.553 6 8.669 5 9.19C4.167 9.625 3.333 8.914 2.5 8.5;M2.5 14.5V2.5C3.333 2.5 4.167 3.522 5 3.836C6 4.213 7 3.271 8 2.5C9 1.729 10 1.054 11 1.164C11.833 1.255 12.667 1.857 13.5 2.5L13.5 8.5C12.667 7.857 11.833 7.255 11 7.164C10 7.054 9 7.729 8 8.5C7 9.271 6 10.213 5 9.836C4.167 9.522 3.333 8.5 2.5 8.5;M2.5 14.5V2.5C3.333 2.086 4.167 2.161 5 2.837C6 3.648 7 4.039 8 3.743C9 3.447 10 2.47 11 1.81C11.833 1.259 12.667 1.01 13.5 1.257L13.5 7.257C12.667 7.01 11.833 7.259 11 7.81C10 8.47 9 9.447 8 9.743C7 10.039 6 9.648 5 8.837C4.167 8.161 3.333 8.086 2.5 8.5;M2.5 14.5V2.5C3.333 2.178 4.167 1.23 5 1.447C6 1.706 7 2.938 8 3.467C9 3.995 10 3.9 11 3.278C11.833 2.76 12.667 1.974 13.5 1.533L13.5 7.533C12.667 7.974 11.833 8.76 11 9.278C10 9.9 9 9.995 8 9.467C7 8.938 6 7.706 5 7.447C4.167 7.23 3.333 8.178 2.5 8.5;M2.5 14.5V2.5C3.333 2.638 4.167 1.793 5 1.315C6 .742 7 1.367 8 2.085C9 2.803 10 3.67 11 3.803C11.833 3.913 12.667 3.513 13.5 2.915L13.5 8.915C12.667 9.513 11.833 9.913 11 9.803C10 9.67 9 8.803 8 8.085C7 7.367 6 6.742 5 7.315C4.167 7.793 3.333 8.638 2.5 8.5;M2.5 14.5V2.5C3.333 2.928 4.167 3.084 5 2.459C6 1.708 7 1.087 8 1.217C9 1.346 10 2.199 11 2.907C11.833 3.496 12.667 3.891 13.5 3.783L13.5 9.783C12.667 9.891 11.833 9.496 11 8.907C10 8.199 9 7.346 8 7.217C7 7.087 6 7.708 5 8.459C4.167 9.084 3.333 8.928 2.5 8.5;M2.5 14.5V2.5C3.333 2.785 4.167 3.722 5 3.561C6 3.368 7 2.187 8 1.645C9 1.102 10 1.122 11 1.682C11.833 2.15 12.667 2.904 13.5 3.355L13.5 9.355C12.667 8.904 11.833 8.15 11 7.682C10 7.122 9 7.102 8 7.645C7 8.187 6 9.368 5 9.561C4.167 9.722 3.333 8.785 2.5 8.5;M2.5 14.5V2.5C3.333 2.419 4.167 3.283 5 3.676C6 4.148 7 3.442 8 2.743C9 2.045 10 1.292 11 1.254C11.833 1.223 12.667 1.674 13.5 2.257L13.5 8.257C12.667 7.674 11.833 7.223 11 7.254C10 7.292 9 8.045 8 8.743C7 9.442 6 10.148 5 9.676C4.167 9.283 3.333 8.419 2.5 8.5;M2.5 14.5V2.5C3.333 2.154 4.167 2.363 5 2.972C6 3.704 7 3.897 8 3.539C9 3.181 10 2.268 11 1.732C11.833 1.285 12.667 1.163 13.5 1.461L13.5 7.461C12.667 7.163 11.833 7.285 11 7.732C10 8.268 9 9.181 8 9.539C7 9.897 6 9.704 5 8.972C4.167 8.363 3.333 8.154 2.5 8.5;M2.5 14.5V2.5C3.333 2.114 4.167 1.664 5 2.133C6 2.696 7 3.541 8 3.657C9 3.774 10 3.208 11 2.537C11.833 1.978 12.667 1.44 13.5 1.343L13.5 7.343C12.667 7.44 11.833 7.978 11 8.537C10 9.208 9 9.774 8 9.657C7 9.541 6 8.696 5 8.133C4.167 7.664 3.333 8.114 2.5 8.5;M2.5 14.5V2.5C3.333 2.226 4.167 1.424 5 1.609C6 1.831 7 2.875 8 3.321C9 3.768 10 3.685 11 3.157C11.833 2.717 12.667 2.051 13.5 1.679L13.5 7.679C12.667 8.051 11.833 8.717 11 9.157C10 9.685 9 9.768 8 9.321C7 8.875 6 7.831 5 7.609C4.167 7.424 3.333 8.226 2.5 8.5;M2.5 14.5V2.5C3.333 2.368 4.167 1.498 5 1.438C6 1.366 7 2.315 8 2.895C9 3.476 10 3.756 11 3.45C11.833 3.195 12.667 2.589 13.5 2.105L13.5 8.105C12.667 8.589 11.833 9.195 11 9.45C10 9.756 9 9.476 8 8.895C7 8.315 6 7.366 5 7.438C4.167 7.498 3.333 8.368 2.5 8.5;M2.5 14.5V2.5C3.333 2.467 4.167 1.653 5 1.455C6 1.218 7 2.005 8 2.6C9 3.194 10 3.657 11 3.516C11.833 3.399 12.667 2.896 13.5 2.4L13.5 8.4C12.667 8.896 11.833 9.399 11 9.516C10 9.657 9 9.194 8 8.6C7 8.005 6 7.218 5 7.455C4.167 7.653 3.333 8.467 2.5 8.5;M2.5 14.5V2.5C3.5 2 4 1.5 5 1.5C6 1.5 7 2 8 2.5C9 3 10 3.5 11 3.5C12 3.5 12.5 3 13.5 2.5L13.5 8.5C12.5 9 12 9.5 11 9.5C10 9.5 9 9 8 8.5C7 8 6 7.5 5 7.5C4 7.5 3.5 8 2.5 8.5;M2.5 14.5V2.5C3.5 2 4 1.5 5 1.5C6 1.5 7 2 8 2.5C9 3 10 3.5 11 3.5C12 3.5 12.5 3 13.5 2.5L13.5 8.5C12.5 9 12 9.5 11 9.5C10 9.5 9 9 8 8.5C7 8 6 7.5 5 7.5C4 7.5 3.5 8 2.5 8.5\"/></path></svg>"},"folder-git-root":{"icon":"folder-git","duration":2.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 2.5L4.5 2.5C5.14 2.5 5.754 2.754 6.207 3.207L6.793 3.793C7.246 4.246 7.86 4.5 8.5 4.5L13 4.5C13.828 4.5 14.5 5.172 14.5 6L14.5 12C14.5 12.828 13.828 13.5 13 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 4C1.5 3.172 2.172 2.5 3 2.5L3.5 2.5Z\"></path><circle cx=\"8.5\" cy=\"8.5\" r=\"2\"><animate attributeName=\"r\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.096;0.192;0.469;0.546;0.608;0.654;1\" values=\"2;2;0.02;0.02;2.4;1.85;2;2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"cy\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.096;0.192;0.469;0.546;0.608;0.654;1\" values=\"8.5;8.5;10.48;10.48;8.1;8.65;8.5;8.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.192;0.469\" values=\"visible;hidden;visible\"/></circle><path d=\"M8.5 10.5L8.5 13.5\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.177;0.292;0.365;0.469;1\" values=\"M8.5 10.5L8.5 13.5;M8.5 10.5L8.5 13.5;M8.5 13.5L8.5 13.5;M8.5 13.5L8.5 13.5;M8.5 10.5L8.5 13.5;M8.5 10.5L8.5 13.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.292;0.365\" values=\"visible;hidden;visible\"/></path></svg>"},"folder-open-swing":{"icon":"folder-open","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 8L1.5 4C1.5 3.172 2.172 2.5 3 2.5L4.5 2.5C5.14 2.5 5.754 2.754 6.207 3.207L6.793 3.793C7.246 4.246 7.86 4.5 8.5 4.5L12 4.5C12.276 4.5 12.5 4.724 12.5 5L12.5 7C12.5 7.276 12.724 7.5 13 7.5L13.5 7.5C13.959 7.5 14.258 7.983 14.053 8.394L11.915 12.671C11.661 13.179 11.141 13.5 10.573 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 8Z\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.167;0.333;0.473;0.627;0.713;1\" values=\"M1.5 8L1.5 4C1.5 3.172 2.172 2.5 3 2.5L4.5 2.5C5.14 2.5 5.754 2.754 6.207 3.207L6.793 3.793C7.246 4.246 7.86 4.5 8.5 4.5L12 4.5C12.276 4.5 12.5 4.724 12.5 5L12.5 7C12.5 7.276 12.724 7.5 13 7.5L13.5 7.5C13.959 7.5 14.258 7.983 14.053 8.394L11.915 12.671C11.661 13.179 11.141 13.5 10.573 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 8Z;M1.5 8L1.5 4C1.5 3.172 2.172 2.5 3 2.5L4.5 2.5C5.14 2.5 5.754 2.754 6.207 3.207L6.793 3.793C7.246 4.246 7.86 4.5 8.5 4.5L12 4.5C12.276 4.5 12.5 4.724 12.5 5L12.5 7C12.5 7.276 12.724 7.5 13 7.5L13.5 7.5C13.959 7.5 14.258 7.983 14.053 8.394L11.915 12.671C11.661 13.179 11.141 13.5 10.573 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 8Z;M1.5 8L1.5 4C1.5 3.172 2.172 2.5 3 2.5L4.5 2.5C5.14 2.5 5.754 2.754 6.207 3.207L6.793 3.793C7.246 4.246 7.86 4.5 8.5 4.5L11.9 4.5C12.121 4.5 12.3 4.679 12.3 4.9L12.3 7C12.3 7.284 12.546 7.52 12.85 7.5L13.4 7.45C13.905 7.39 14.234 7.841 14.008 8.233L11.657 12.738C11.377 13.214 10.872 13.5 10.33 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 8Z;M1.5 8L1.5 4C1.5 3.172 2.172 2.5 3 2.5L4.5 2.5C5.14 2.5 5.754 2.754 6.207 3.207L6.793 3.793C7.246 4.246 7.86 4.5 8.5 4.5L13 4.5C13.828 4.5 14.5 5.172 14.5 6L14.5 7C14.5 7.2 14.5 7.3 14.5 7.5L14.5 8C14.5 8.6 14.5 9.4 14.5 10L14.5 12C14.5 12.828 13.828 13.5 13 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 8Z;M1.5 8L1.5 4C1.5 3.172 2.172 2.5 3 2.5L4.5 2.5C5.14 2.5 5.754 2.754 6.207 3.207L6.793 3.793C7.246 4.246 7.86 4.5 8.5 4.5L13 4.5C13.828 4.5 14.5 5.172 14.5 6L14.5 7C14.5 7.2 14.5 7.3 14.5 7.5L14.5 8C14.5 8.6 14.5 9.4 14.5 10L14.5 12C14.5 12.828 13.828 13.5 13 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 8Z;M1.5 8L1.5 4C1.5 3.172 2.172 2.5 3 2.5L4.5 2.5C5.14 2.5 5.754 2.754 6.207 3.207L6.793 3.793C7.246 4.246 7.86 4.5 8.5 4.5L11.86 4.5C12.059 4.5 12.22 4.661 12.22 4.86L12.22 7C12.22 7.287 12.475 7.528 12.79 7.5L13.36 7.43C13.883 7.346 14.224 7.785 13.99 8.169L11.553 12.765C11.264 13.228 10.765 13.5 10.233 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 8Z;M1.5 8L1.5 4C1.5 3.172 2.172 2.5 3 2.5L4.5 2.5C5.14 2.5 5.754 2.754 6.207 3.207L6.793 3.793C7.246 4.246 7.86 4.5 8.5 4.5L12 4.5C12.276 4.5 12.5 4.724 12.5 5L12.5 7C12.5 7.276 12.724 7.5 13 7.5L13.5 7.5C13.959 7.5 14.258 7.983 14.053 8.394L11.915 12.671C11.661 13.179 11.141 13.5 10.573 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 8Z;M1.5 8L1.5 4C1.5 3.172 2.172 2.5 3 2.5L4.5 2.5C5.14 2.5 5.754 2.754 6.207 3.207L6.793 3.793C7.246 4.246 7.86 4.5 8.5 4.5L12 4.5C12.276 4.5 12.5 4.724 12.5 5L12.5 7C12.5 7.276 12.724 7.5 13 7.5L13.5 7.5C13.959 7.5 14.258 7.983 14.053 8.394L11.915 12.671C11.661 13.179 11.141 13.5 10.573 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 8Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .25 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M13.5 7.5L5.427 7.5C4.859 7.5 4.339 7.821 4.085 8.329L1.5 13.5\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.167;0.333;0.473;0.627;0.713;1\" values=\"M13.5 7.5L5.427 7.5C4.859 7.5 4.339 7.821 4.085 8.329L1.5 13.5;M13.5 7.5L5.427 7.5C4.859 7.5 4.339 7.821 4.085 8.329L1.5 13.5;M13.55 7.8L5.65 7.8C5.085 7.8 4.573 8.113 4.344 8.602L1.5 13.5;M13 4.5L3.2 4.5C2.6 4.5 2 4.9 1.5 5.6L1.5 13.5;M13 4.5L3.2 4.5C2.6 4.5 2 4.9 1.5 5.6L1.5 13.5;M13.57 7.92L5.739 7.92C5.175 7.92 4.666 8.23 4.447 8.711L1.5 13.5;M13.5 7.5L5.427 7.5C4.859 7.5 4.339 7.821 4.085 8.329L1.5 13.5;M13.5 7.5L5.427 7.5C4.859 7.5 4.339 7.821 4.085 8.329L1.5 13.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .25 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"},"folders-deal":{"icon":"folders","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 4.5L1.5 12C1.5 12.828 2.172 13.5 3 13.5L12.5 13.5\"><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.179;0.514\" values=\"visible;hidden;visible\"/></path><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.257;0.286;0.329;0.429;0.579;0.636;1\" values=\"0 0;0 0;-2 2;-2 2.3;-2 2;-2 2;.25 -.25;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M5.5 2.5L6.5 2.5C7.14 2.5 7.754 2.754 8.207 3.207L8.793 3.793C9.246 4.246 9.86 4.5 10.5 4.5L13 4.5C13.828 4.5 14.5 5.172 14.5 6L14.5 10C14.5 10.828 13.828 11.5 13 11.5L5 11.5C4.172 11.5 3.5 10.828 3.5 10L3.5 4C3.5 3.172 4.172 2.5 5 2.5L5.5 2.5Z\"></path></g></svg>"},"git-branch-sprout":{"icon":"git-branch","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"3.5\" cy=\"3.5\" r=\"2\"><animate attributeName=\"r\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.271;0.321;0.379;0.429;1\" values=\"2;2;1.6;2.1;2;2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></circle><circle cx=\"3.5\" cy=\"12.5\" r=\"2\"><animate attributeName=\"r\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.529;0.571;0.65;0.707;1\" values=\"2;2;2.55;1.85;2;2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/></circle><circle cx=\"11.5\" cy=\"3.5\" r=\"2\"><animate attributeName=\"r\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.15;0.607;0.679;0.736;0.786;1\" values=\"2;2;0.02;0.02;2.3;1.85;2;2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"cy\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.15;0.607;0.679;0.736;0.786;1\" values=\"3.5;3.5;5.48;5.48;3.2;3.65;3.5;3.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.15;0.607\" values=\"visible;hidden;visible\"/></circle><path d=\"M3.5 5.5L3.5 10.5\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.271;0.321;0.379;0.429;0.529;0.571;0.65;0.707;1\" values=\"M3.5 5.5L3.5 10.5;M3.5 5.5L3.5 10.5;M3.5 5.1L3.5 10.5;M3.5 5.6L3.5 10.5;M3.5 5.5L3.5 10.5;M3.5 5.5L3.5 10.5;M3.5 5.5L3.5 9.95;M3.5 5.5L3.5 10.65;M3.5 5.5L3.5 10.5;M3.5 5.5L3.5 10.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M3.5 8.5L8.5 8.5C10.157 8.5 11.5 7.157 11.5 5.5\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.136;0.257;0.429;0.614;1\" values=\"1.05 2;1.05 2;0 2;0 2;1.05 2;1.05 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.136;0.257;0.429;0.614;1\" values=\"0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.257;0.429\" values=\"visible;hidden;visible\"/></path><circle r=\"1\" fill=\"currentColor\" stroke=\"none\" visibility=\"hidden\"><animateMotion path=\"M3.5 5.5L3.5 10.5\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.329;0.429;0.536;1\" keyPoints=\"0;0;0.6;1;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.329;0.536\" values=\"hidden;visible;hidden\"/></circle></svg>"},"git-pull-request-knock":{"icon":"git-pull-request","duration":3.4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"3.5\" cy=\"3.5\" r=\"2\"><animate attributeName=\"cx\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.365;0.382;0.424;0.441;0.459;0.5;1\" values=\"3.5;3.5;3.1;3.5;3.5;3.1;3.5;3.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"r\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.5;0.529;0.571;1\" values=\"2;2;1.6;2;2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;0 0 1 1\"/></circle><circle cx=\"3.5\" cy=\"12.5\" r=\"2\"><animate attributeName=\"r\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.635;0.671;0.735;0.776;1\" values=\"2;2;2.6;1.85;2;2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/></circle><circle cx=\"11.5\" cy=\"12.5\" r=\"2\"><animate attributeName=\"r\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.074;0.118;0.162;0.212;1\" values=\"2;2;1.6;2.15;2;2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></circle><path d=\"M3.5 5.5L3.5 10.5\"><animate attributeName=\"d\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.5;0.529;0.571;0.635;0.671;0.735;0.776;1\" values=\"M3.5 5.5L3.5 10.5;M3.5 5.5L3.5 10.5;M3.5 5.1L3.5 10.5;M3.5 5.5L3.5 10.5;M3.5 5.5L3.5 10.5;M3.5 5.5L3.5 9.9;M3.5 5.5L3.5 10.65;M3.5 5.5L3.5 10.5;M3.5 5.5L3.5 10.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M11.5 10.5L11.5 4.5C11.5 3.948 11.052 3.5 10.5 3.5L7.5 3.5\"><animate attributeName=\"d\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.074;0.118;0.162;0.212;0.3;0.329;0.365;0.406;0.441;0.5;1\" values=\"M11.5 10.5L11.5 4.5C11.5 3.948 11.052 3.5 10.5 3.5L7.5 3.5;M11.5 10.5L11.5 4.5C11.5 3.948 11.052 3.5 10.5 3.5L7.5 3.5;M11.5 10.9L11.5 4.5C11.5 3.948 11.052 3.5 10.5 3.5L7.5 3.5;M11.5 10.35L11.5 4.5C11.5 3.948 11.052 3.5 10.5 3.5L7.5 3.5;M11.5 10.5L11.5 4.5C11.5 3.948 11.052 3.5 10.5 3.5L7.5 3.5;M11.5 10.5L11.5 4.5C11.5 3.948 11.052 3.5 10.5 3.5L7.5 3.5;M11.5 10.5L11.5 4.5C11.5 3.948 11.052 3.5 10.5 3.5L8.2 3.5;M11.5 10.5L11.5 4.5C11.5 3.948 11.052 3.5 10.5 3.5L6.5 3.5;M11.5 10.5L11.5 4.5C11.5 3.948 11.052 3.5 10.5 3.5L8.2 3.5;M11.5 10.5L11.5 4.5C11.5 3.948 11.052 3.5 10.5 3.5L6.5 3.5;M11.5 10.5L11.5 4.5C11.5 3.948 11.052 3.5 10.5 3.5L7.5 3.5;M11.5 10.5L11.5 4.5C11.5 3.948 11.052 3.5 10.5 3.5L7.5 3.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;.6 0 .9 .4;.15 .75 .25 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1\"/></path><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3;0.329;0.365;0.406;0.441;0.5;1\" values=\"0 0;0 0;.7 0;-1 0;.7 0;-1 0;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;.15 .75 .25 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1\"/><path d=\"M9.5 1.5L7.5 3.5L9.5 5.5\"></path></g><circle r=\"1\" fill=\"currentColor\" stroke=\"none\" visibility=\"hidden\"><animateMotion path=\"M11.5 10.5L11.5 4.5C11.5 3.948 11.052 3.5 10.5 3.5L8 3.5\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.141;0.306;1\" keyPoints=\"0;0;1;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.141;0.306\" values=\"hidden;visible;hidden\"/></circle><circle r=\"1\" fill=\"currentColor\" stroke=\"none\" visibility=\"hidden\"><animateMotion path=\"M3.5 5.5L3.5 10.5\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.529;0.641;1\" keyPoints=\"0;0;1;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.529;0.641\" values=\"hidden;visible;hidden\"/></circle></svg>"},"globe-spin":{"icon":"globe","duration":3.4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 7.5C1.5 4.186 4.186 1.5 7.5 1.5C10.814 1.5 13.5 4.186 13.5 7.5C13.5 10.814 10.814 13.5 7.5 13.5C4.186 13.5 1.5 10.814 1.5 7.5Z\"></path><path d=\"M1.5 7.5L13.5 7.5\"></path><path d=\"M7.5 1.5C3.5 4.5 3.5 10.5 7.5 13.5\"><animate attributeName=\"d\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.088;0.209;0.264;0.308;0.347;0.384;0.418;0.422;0.452;0.485;0.518;0.552;0.587;0.623;0.663;0.707;0.71;0.761;0.882;1\" values=\"M7.5 1.5C3.5 4.5 3.5 10.5 7.5 13.5;M7.5 1.5C3.5 4.5 3.5 10.5 7.5 13.5;M7.5 1.5C5.5 6 5.5 9 7.5 13.5;M7.5 1.5C7.5 7.5 7.5 7.5 7.5 13.5;M7.5 1.5C9.5 6 9.5 9 7.5 13.5;M7.5 1.5C11.5 4.5 11.5 10.5 7.5 13.5;M7.5 1.5C13.5 3 13.5 12 7.5 13.5;M7.5 1.5C15.5 1.5 15.5 13.5 7.5 13.5;M7.5 1.5C-.5 1.5 -.5 13.5 7.5 13.5;M7.5 1.5C1.5 3 1.5 12 7.5 13.5;M7.5 1.5C3.5 4.5 3.5 10.5 7.5 13.5;M7.5 1.5C5.5 6 5.5 9 7.5 13.5;M7.5 1.5C7.5 7.5 7.5 7.5 7.5 13.5;M7.5 1.5C9.5 6 9.5 9 7.5 13.5;M7.5 1.5C11.5 4.5 11.5 10.5 7.5 13.5;M7.5 1.5C13.5 3 13.5 12 7.5 13.5;M7.5 1.5C15.5 1.5 15.5 13.5 7.5 13.5;M7.5 1.5C-.5 1.5 -.5 13.5 7.5 13.5;M7.5 1.5C1.5 3 1.5 12 7.5 13.5;M7.5 1.5C3.5 4.5 3.5 10.5 7.5 13.5;M7.5 1.5C3.5 4.5 3.5 10.5 7.5 13.5\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.418;0.422;0.707;0.71\" values=\"visible;hidden;visible;hidden;visible\"/></path><path d=\"M7.5 1.5C11.5 4.5 11.5 10.5 7.5 13.5\"><animate attributeName=\"d\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.088;0.209;0.264;0.267;0.308;0.347;0.384;0.418;0.452;0.485;0.518;0.552;0.556;0.587;0.623;0.663;0.707;0.761;0.882;1\" values=\"M7.5 1.5C11.5 4.5 11.5 10.5 7.5 13.5;M7.5 1.5C11.5 4.5 11.5 10.5 7.5 13.5;M7.5 1.5C13.5 3 13.5 12 7.5 13.5;M7.5 1.5C15.5 1.5 15.5 13.5 7.5 13.5;M7.5 1.5C-.5 1.5 -.5 13.5 7.5 13.5;M7.5 1.5C1.5 3 1.5 12 7.5 13.5;M7.5 1.5C3.5 4.5 3.5 10.5 7.5 13.5;M7.5 1.5C5.5 6 5.5 9 7.5 13.5;M7.5 1.5C7.5 7.5 7.5 7.5 7.5 13.5;M7.5 1.5C9.5 6 9.5 9 7.5 13.5;M7.5 1.5C11.5 4.5 11.5 10.5 7.5 13.5;M7.5 1.5C13.5 3 13.5 12 7.5 13.5;M7.5 1.5C15.5 1.5 15.5 13.5 7.5 13.5;M7.5 1.5C-.5 1.5 -.5 13.5 7.5 13.5;M7.5 1.5C1.5 3 1.5 12 7.5 13.5;M7.5 1.5C3.5 4.5 3.5 10.5 7.5 13.5;M7.5 1.5C5.5 6 5.5 9 7.5 13.5;M7.5 1.5C7.5 7.5 7.5 7.5 7.5 13.5;M7.5 1.5C9.5 6 9.5 9 7.5 13.5;M7.5 1.5C11.5 4.5 11.5 10.5 7.5 13.5;M7.5 1.5C11.5 4.5 11.5 10.5 7.5 13.5\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.264;0.267;0.552;0.556\" values=\"visible;hidden;visible;hidden;visible\"/></path></svg>"},"hexagon-write":{"icon":"hexagon","duration":2.9,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10.5 3L13.224 4.362C13.393 4.446 13.5 4.62 13.5 4.809L13.5 11.191C13.5 11.38 13.393 11.554 13.224 11.638L8.394 14.053C7.831 14.334 7.169 14.334 6.606 14.053L1.776 11.638C1.607 11.554 1.5 11.38 1.5 11.191L1.5 4.809C1.5 4.62 1.607 4.446 1.776 4.362L6.606 1.947C7.169 1.666 7.831 1.666 8.394 1.947L10.5 3Z\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"2.9s\" repeatCount=\"indefinite\" keyTimes=\"0;0.086;0.241;0.242;0.293;0.781;1\" values=\"1.05 2;1.05 2;.05 2;0 2;0 2;1.05 2;1.05 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.9s\" repeatCount=\"indefinite\" keyTimes=\"0;0.086;0.241;0.242;0.293;0.781;1\" values=\"0;0;-1;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.9s\" repeatCount=\"indefinite\" keyTimes=\"0;0.241;0.293\" values=\"visible;hidden;visible\"/></path></svg>"},"history-rewind":{"icon":"history","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 7.5L1.5 7.5C1.5 10.814 4.186 13.5 7.5 13.5C10.814 13.5 13.5 10.814 13.5 7.5C13.5 4.186 10.814 1.5 7.5 1.5C5.926 1.5 4.444 2.241 3.5 3.5\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.083;0.283;0.287;0.667;1\" values=\"1.05 2;1.05 2;.05 2;0 2;1.05 2;1.05 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.083;0.283;0.287;0.667;1\" values=\"0;0;-1;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.283;0.287\" values=\"visible;hidden;visible\"/></path><path d=\"M3.5 1.5L3.5 3.5L5.5 3.5\"></path><path d=\"M7.5 4.5V7.5\"><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.083;0.733;1\" values=\"0 7.5 7.5;0 7.5 7.5;-720 7.5 7.5;-720 7.5 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path><path d=\"M7.5 7.5H9.5\"><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.083;0.733;1\" values=\"0 7.5 7.5;0 7.5 7.5;-360 7.5 7.5;-360 7.5 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path></svg>"},"home-write":{"icon":"home","duration":2.9,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 10L2.5 7.5C2.5 6.86 2.754 6.246 3.207 5.793L6.439 2.561C7.025 1.975 7.975 1.975 8.561 2.561L11.793 5.793C12.246 6.246 12.5 6.86 12.5 7.5L12.5 12C12.5 12.828 11.828 13.5 11 13.5L10 13.5C9.724 13.5 9.5 13.276 9.5 13L9.5 10C9.5 9.724 9.276 9.5 9 9.5L6 9.5C5.724 9.5 5.5 9.724 5.5 10L5.5 13C5.5 13.276 5.276 13.5 5 13.5L4 13.5C3.172 13.5 2.5 12.828 2.5 12L2.5 10Z\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"2.9s\" repeatCount=\"indefinite\" keyTimes=\"0;0.086;0.241;0.242;0.293;0.788;1\" values=\"1.05 2;1.05 2;.05 2;0 2;0 2;1.05 2;1.05 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.9s\" repeatCount=\"indefinite\" keyTimes=\"0;0.086;0.241;0.242;0.293;0.788;1\" values=\"0;0;-1;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.9s\" repeatCount=\"indefinite\" keyTimes=\"0;0.241;0.293\" values=\"visible;hidden;visible\"/></path></svg>"},"image-off-strike":{"icon":"image","duration":3.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12.999 12.5L3 12.5C2.172 12.5 1.5 11.828 1.5 11L1.5 5C1.5 4.172 2.172 3.5 3 3.5L8 3.5L13 3.5C13.828 3.5 14.5 4.172 14.5 5L14.5 11C14.5 11.828 13.828 12.5 13 12.5L12.999 12.5\" stroke-dasharray=\"21.693 200\" stroke-dashoffset=\"0\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.201;0.208;0.214;0.221;0.228;0.235;0.241;0.248;0.255;0.262;0.268;0.274;0.281;0.288;0.295;0.301;0.308;0.315;0.321;0.328;0.641;0.648;0.655;0.661;0.668;0.675;0.682;0.688;0.695;0.702;0.708;0.715;0.721;0.728;0.735;0.742;0.748;0.755;0.762;0.768;1\" values=\"21.693 200;21.693 200;21.478 200;21.354 200;21.288 200;21.249 200;21.226 200;21.211 200;21.202 200;21.196 200;21.194 200;20.994 200;20.863 200;20.794 200;20.753 200;20.729 200;20.713 200;20.704 200;20.698 200;20.695 200;20.694 200;20.694 200;20.7 200;20.721 200;20.772 200;20.883 200;21.027 200;21.112 200;21.156 200;21.179 200;21.19 200;21.197 200;21.217 200;21.264 200;21.368 200;21.515 200;21.606 200;21.653 200;21.678 200;21.69 200;21.693 200;21.693 200\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.262;0.328;0.641;0.708;1\" values=\"0;0;-.499;-.499;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path><path d=\"M12.999 12.5L3 12.5C2.172 12.5 1.5 11.828 1.5 11L1.5 5C1.5 4.172 2.172 3.5 3 3.5L8 3.5L13 3.5C13.828 3.5 14.5 4.172 14.5 5L14.5 11C14.5 11.828 13.828 12.5 13 12.5L12.999 12.5\" stroke-dasharray=\"19.746 200\" stroke-dashoffset=\"-21.693\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.201;0.208;0.214;0.221;0.228;0.235;0.241;0.248;0.255;0.262;0.268;0.274;0.281;0.288;0.295;0.301;0.308;0.315;0.321;0.328;0.641;0.648;0.655;0.661;0.668;0.675;0.682;0.688;0.695;0.702;0.708;0.715;0.721;0.728;0.735;0.742;0.748;0.755;0.762;0.768;1\" values=\"19.746 200;19.746 200;18.67 200;18.052 200;17.72 200;17.527 200;17.409 200;17.335 200;17.289 200;17.263 200;17.249 200;16.528 200;16.089 200;15.854 200;15.719 200;15.636 200;15.584 200;15.552 200;15.533 200;15.524 200;15.521 200;15.521 200;15.539 200;15.61 200;15.78 200;16.153 200;16.638 200;16.922 200;17.071 200;17.15 200;17.187 200;17.268 200;17.365 200;17.6 200;18.121 200;18.858 200;19.309 200;19.545 200;19.669 200;19.729 200;19.746 200;19.746 200\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.201;0.268;0.702;0.768;1\" values=\"-21.693;-21.693;-24.193;-24.193;-21.693;-21.693\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path><path d=\"M1.5 10.5L4.439 7.561C5.025 6.975 5.975 6.975 6.561 7.561L11.5 12.5\"></path><path fill=\"currentColor\" stroke=\"none\" d=\"M10 6C10 5.448 10.448 5 11 5C11.552 5 12 5.448 12 6C12 6.552 11.552 7 11 7C10.448 7 10 6.552 10 6Z\"></path><path d=\"M1.5 1.5L14.5 14.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.292;0.611;0.736;1\" values=\"0 2;0 2;1.05 2;1.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.292;0.611;0.736;1\" values=\"0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.736\" values=\"hidden;visible;hidden\"/></path></svg>"},"image-sunrise":{"icon":"image","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 3.5L13 3.5C13.828 3.5 14.5 4.172 14.5 5L14.5 11C14.5 11.828 13.828 12.5 13 12.5L3 12.5C2.172 12.5 1.5 11.828 1.5 11L1.5 5C1.5 4.172 2.172 3.5 3 3.5L8 3.5Z\"></path><path d=\"M1.5 10.5L4.439 7.561C5.025 6.975 5.975 6.975 6.561 7.561L11.5 12.5\"></path><clipPath id=\"imgSky\"><path d=\"M5.5 3.5H14.5V12.5H12.2L6.5 6.8Z\"/></clipPath><g clip-path=\"url(#imgSky)\"><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.083;0.247;0.333;0.62;0.673;1\" values=\"0 0;0 0;-1.7 0;-1.7 0;.3 0;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1\"/><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.083;0.247;0.333;0.593;0.673;1\" values=\"0 0;0 0;0 6.8;0 6.8;0 -.8;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M10 6C10 5.448 10.448 5 11 5C11.552 5 12 5.448 12 6C12 6.552 11.552 7 11 7C10.448 7 10 6.552 10 6Z\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.567;0.62;0.707;1\" values=\"M10 6C10 5.448 10.448 5 11 5C11.552 5 12 5.448 12 6C12 6.552 11.552 7 11 7C10.448 7 10 6.552 10 6Z;M10 6C10 5.448 10.448 5 11 5C11.552 5 12 5.448 12 6C12 6.552 11.552 7 11 7C10.448 7 10 6.552 10 6Z;M9.5 6C9.5 5.172 10.172 4.5 11 4.5C11.828 4.5 12.5 5.172 12.5 6C12.5 6.828 11.828 7.5 11 7.5C10.172 7.5 9.5 6.828 9.5 6Z;M10 6C10 5.448 10.448 5 11 5C11.552 5 12 5.448 12 6C12 6.552 11.552 7 11 7C10.448 7 10 6.552 10 6Z;M10 6C10 5.448 10.448 5 11 5C11.552 5 12 5.448 12 6C12 6.552 11.552 7 11 7C10.448 7 10 6.552 10 6Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></g></g></g></svg>"},"inbox-take":{"icon":"inbox","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><clipPath id=\"w9gInC\"><path d=\"M-2 -2H18V8H10.5V10H5.5V8H-2Z\"/></clipPath><mask id=\"w9gInM\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"20\" height=\"20\"><rect x=\"-2\" y=\"-2\" width=\"20\" height=\"20\" fill=\"#fff\" stroke=\"none\"/><g visibility=\"hidden\"><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.643\" values=\"hidden;visible;hidden\"/><g clip-path=\"url(#w9gInC)\"><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.257;0.3;0.343;0.5;0.643;1\" values=\"0 -5;0 -5;0 6.6;0 5.9;0 6.6;0 6.6;0 11.5;0 11.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><path d=\"M8 0L9 0C9.276 0 9.5 .224 9.5 .5L9.5 3.5C9.5 3.776 9.276 4 9 4L7 4C6.724 4 6.5 3.776 6.5 3.5L6.5 .5C6.5 .224 6.724 0 7 0L8 0Z\" fill=\"#000\" stroke=\"#000\" stroke-width=\"3\"/></g></g></g></mask><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.257;0.286;0.357;1\" values=\"0 0;0 0;0 .5;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><g mask=\"url(#w9gInM)\"><path d=\"M8 2.5L12 2.5C12.828 2.5 13.5 3.172 13.5 4L13.5 12C13.5 12.828 12.828 13.5 12 13.5L4 13.5C3.172 13.5 2.5 12.828 2.5 12L2.5 4C2.5 3.172 3.172 2.5 4 2.5L8 2.5Z\"></path></g><path d=\"M2.5 8.5L4.5 8.5C5.052 8.5 5.5 8.948 5.5 9.5C5.5 10.052 5.948 10.5 6.5 10.5L9.5 10.5C10.052 10.5 10.5 10.052 10.5 9.5C10.5 8.948 10.948 8.5 11.5 8.5L13.5 8.5\"></path></g><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.257;0.286;0.357;1\" values=\"0 0;0 0;0 .5;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><g clip-path=\"url(#w9gInC)\"><g visibility=\"hidden\"><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.257;0.3;0.343;0.5;0.643;1\" values=\"0 -5;0 -5;0 6.6;0 5.9;0 6.6;0 6.6;0 11.5;0 11.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.643\" values=\"hidden;visible;hidden\"/><path d=\"M8 0L9 0C9.276 0 9.5 .224 9.5 .5L9.5 3.5C9.5 3.776 9.276 4 9 4L7 4C6.724 4 6.5 3.776 6.5 3.5L6.5 .5C6.5 .224 6.724 0 7 0L8 0Z\"></path></g></g></g></svg>"},"info-drop":{"icon":"info","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"7.5\" cy=\"7.5\" r=\"6\"/><path d=\"M7.5 6.5L7.5 10.5\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.213;0.287;0.373;0.473;0.5;0.54;0.58;1\" values=\"M7.5 6.5L7.5 10.5;M7.5 6.5L7.5 10.5;M7.5 6.9L7.5 10.5;M7.5 6.5L7.5 10.5;M7.5 6.5L7.5 10.5;M7.5 7.4L7.5 10.5;M7.5 5.9L7.5 10.5;M7.5 6.65L7.5 10.5;M7.5 6.5L7.5 10.5;M7.5 6.5L7.5 10.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .25 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/></path><ellipse fill=\"currentColor\" stroke=\"none\" cx=\"7.5\" cy=\"4.5\" rx=\"0.75\" ry=\"0.75\"><animate attributeName=\"cy\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.207;0.473;0.5;0.567;0.633;0.673;0.713;1\" values=\"4.5;4.5;6.5;7.4;5.6;3.2;4.8;4.38;4.5;4.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.15 .75 .25 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"rx\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.16;0.207;0.473;0.5;0.567;1\" values=\"0.75;0.75;0.5;0.5;0.6;0.75;0.75\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"ry\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.16;0.207;0.473;0.5;0.567;1\" values=\"0.75;0.75;0.5;0.5;0.92;0.75;0.75\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.207;0.473\" values=\"visible;hidden;visible\"/></ellipse></svg>"},"key-turn":{"icon":"key","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.071;0.15;0.75;0.836;1\" values=\"0 0;0 0;-.9 .9;-.9 .9;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><path d=\"M3 14.5L3.793 14.5C4.246 14.5 4.68 14.32 5 14L5 14C5.32 13.68 5.5 13.246 5.5 12.793L5.5 11.5L7.5 11.5L7.5 9.5L10.5 9.5C12.828 9.5 14.664 7.52 14.489 5.198C14.313 2.877 12.2 1.195 9.899 1.545C7.597 1.896 6.08 4.129 6.602 6.398L2.207 10.793C1.754 11.246 1.5 11.86 1.5 12.5L1.5 14.5L3 14.5Z\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.179;0.35;0.379;0.414;0.557;0.721;0.764;1\" values=\"M3 14.5L3.793 14.5C4.246 14.5 4.68 14.32 5 14L5 14C5.32 13.68 5.5 13.246 5.5 12.793L5.5 11.5L7.5 11.5L7.5 9.5L10.5 9.5C12.828 9.5 14.664 7.52 14.489 5.198C14.313 2.877 12.2 1.195 9.899 1.545C7.597 1.896 6.08 4.129 6.602 6.398L2.207 10.793C1.754 11.246 1.5 11.86 1.5 12.5L1.5 14.5L3 14.5Z;M3 14.5L3.793 14.5C4.246 14.5 4.68 14.32 5 14L5 14C5.32 13.68 5.5 13.246 5.5 12.793L5.5 11.5L7.5 11.5L7.5 9.5L10.5 9.5C12.828 9.5 14.664 7.52 14.489 5.198C14.313 2.877 12.2 1.195 9.899 1.545C7.597 1.896 6.08 4.129 6.602 6.398L2.207 10.793C1.754 11.246 1.5 11.86 1.5 12.5L1.5 14.5L3 14.5Z;M2.325 13.825L2.761 13.468C3.01 13.264 3.33 12.97 3.65 12.65L3.65 12.65C3.97 12.33 4.264 12.01 4.468 11.761L5.05 11.05L6.15 10.15L7.05 9.05L8.7 7.7C9.98 6.652 11.881 4.737 12.83 3.539C13.778 2.341 13.372 2.367 11.949 3.595C10.525 4.824 8.686 6.735 7.952 7.748L3.557 12.143C3.104 12.596 2.688 13.048 2.4 13.4L1.5 14.5L2.325 13.825Z;M2.43 13.93L2.922 13.629C3.203 13.457 3.54 13.18 3.86 12.86L3.86 12.86C4.18 12.54 4.457 12.203 4.629 11.922L5.12 11.12L6.36 10.36L7.12 9.12L8.98 7.98C10.423 7.095 12.314 5.17 13.088 3.797C13.861 2.425 13.19 2.185 11.63 3.276C10.07 4.369 8.281 6.33 7.742 7.538L3.347 11.933C2.894 12.386 2.503 12.863 2.26 13.26L1.5 14.5L2.43 13.93Z;M2.325 13.825L2.761 13.468C3.01 13.264 3.33 12.97 3.65 12.65L3.65 12.65C3.97 12.33 4.264 12.01 4.468 11.761L5.05 11.05L6.15 10.15L7.05 9.05L8.7 7.7C9.98 6.652 11.881 4.737 12.83 3.539C13.778 2.341 13.372 2.367 11.949 3.595C10.525 4.824 8.686 6.735 7.952 7.748L3.557 12.143C3.104 12.596 2.688 13.048 2.4 13.4L1.5 14.5L2.325 13.825Z;M2.325 13.825L2.761 13.468C3.01 13.264 3.33 12.97 3.65 12.65L3.65 12.65C3.97 12.33 4.264 12.01 4.468 11.761L5.05 11.05L6.15 10.15L7.05 9.05L8.7 7.7C9.98 6.652 11.881 4.737 12.83 3.539C13.778 2.341 13.372 2.367 11.949 3.595C10.525 4.824 8.686 6.735 7.952 7.748L3.557 12.143C3.104 12.596 2.688 13.048 2.4 13.4L1.5 14.5L2.325 13.825Z;M3.045 14.545L3.862 14.569C4.328 14.582 4.77 14.41 5.09 14.09L5.09 14.09C5.41 13.77 5.582 13.328 5.569 12.862L5.53 11.53L7.59 11.59L7.53 9.53L10.62 9.62C13.018 9.69 14.85 7.706 14.6 5.309C14.349 2.913 12.122 1.117 9.762 1.408C7.402 1.701 5.906 3.955 6.512 6.308L2.117 10.703C1.664 11.156 1.421 11.781 1.44 12.44L1.5 14.5L3.045 14.545Z;M3 14.5L3.793 14.5C4.246 14.5 4.68 14.32 5 14L5 14C5.32 13.68 5.5 13.246 5.5 12.793L5.5 11.5L7.5 11.5L7.5 9.5L10.5 9.5C12.828 9.5 14.664 7.52 14.489 5.198C14.313 2.877 12.2 1.195 9.899 1.545C7.597 1.896 6.08 4.129 6.602 6.398L2.207 10.793C1.754 11.246 1.5 11.86 1.5 12.5L1.5 14.5L3 14.5Z;M3 14.5L3.793 14.5C4.246 14.5 4.68 14.32 5 14L5 14C5.32 13.68 5.5 13.246 5.5 12.793L5.5 11.5L7.5 11.5L7.5 9.5L10.5 9.5C12.828 9.5 14.664 7.52 14.489 5.198C14.313 2.877 12.2 1.195 9.899 1.545C7.597 1.896 6.08 4.129 6.602 6.398L2.207 10.793C1.754 11.246 1.5 11.86 1.5 12.5L1.5 14.5L3 14.5Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path fill=\"currentColor\" stroke=\"none\" d=\"M9.5 5.5C9.5 4.948 9.948 4.5 10.5 4.5C11.052 4.5 11.5 4.948 11.5 5.5C11.5 6.052 11.052 6.5 10.5 6.5C9.948 6.5 9.5 6.052 9.5 5.5Z\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.179;0.35;0.379;0.414;0.557;0.721;0.764;1\" values=\"M9.5 5.5C9.5 4.948 9.948 4.5 10.5 4.5C11.052 4.5 11.5 4.948 11.5 5.5C11.5 6.052 11.052 6.5 10.5 6.5C9.948 6.5 9.5 6.052 9.5 5.5Z;M9.5 5.5C9.5 4.948 9.948 4.5 10.5 4.5C11.052 4.5 11.5 4.948 11.5 5.5C11.5 6.052 11.052 6.5 10.5 6.5C9.948 6.5 9.5 6.052 9.5 5.5Z;M9.95 5.95C10.198 5.646 10.646 5.198 10.95 4.95C11.254 4.702 11.298 4.746 11.05 5.05C10.802 5.354 10.354 5.802 10.05 6.05C9.746 6.298 9.702 6.254 9.95 5.95Z;M9.88 5.88C10.09 5.538 10.538 5.09 10.88 4.88C11.222 4.67 11.33 4.778 11.12 5.12C10.91 5.462 10.462 5.91 10.12 6.12C9.778 6.33 9.67 6.222 9.88 5.88Z;M9.95 5.95C10.198 5.646 10.646 5.198 10.95 4.95C11.254 4.702 11.298 4.746 11.05 5.05C10.802 5.354 10.354 5.802 10.05 6.05C9.746 6.298 9.702 6.254 9.95 5.95Z;M9.95 5.95C10.198 5.646 10.646 5.198 10.95 4.95C11.254 4.702 11.298 4.746 11.05 5.05C10.802 5.354 10.354 5.802 10.05 6.05C9.746 6.298 9.702 6.254 9.95 5.95Z;M9.47 5.47C9.453 4.901 9.901 4.453 10.47 4.47C11.039 4.487 11.513 4.961 11.53 5.53C11.547 6.099 11.099 6.547 10.53 6.53C9.961 6.513 9.487 6.039 9.47 5.47Z;M9.5 5.5C9.5 4.948 9.948 4.5 10.5 4.5C11.052 4.5 11.5 4.948 11.5 5.5C11.5 6.052 11.052 6.5 10.5 6.5C9.948 6.5 9.5 6.052 9.5 5.5Z;M9.5 5.5C9.5 4.948 9.948 4.5 10.5 4.5C11.052 4.5 11.5 4.948 11.5 5.5C11.5 6.052 11.052 6.5 10.5 6.5C9.948 6.5 9.5 6.052 9.5 5.5Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1\"/></path></g></svg>"},"layout-arrange":{"icon":"layout","duration":2.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><clipPath id=\"w10aLay\"><rect x=\"1\" y=\"2\" width=\"14\" height=\"12\" rx=\"2\"/></clipPath><path d=\"M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 12C14.5 12.828 13.828 13.5 13 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z\"></path><g clip-path=\"url(#w10aLay)\"><path d=\"M1.5 6.5L14.5 6.5\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.212;0.3;0.385;0.485;0.538;1\" values=\"M1.5 6.5L14.5 6.5;M1.5 6.5L14.5 6.5;M1.5 2.5L14.5 2.5;M1.5 2.5L14.5 2.5;M1.5 7.1L14.5 7.1;M1.5 6.5L14.5 6.5;M1.5 6.5L14.5 6.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M5.5 6.5L5.5 13.5\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.123;0.212;0.531;0.631;0.685;1\" values=\"M5.5 6.5L5.5 13.5;M5.5 6.5L5.5 13.5;M1.5 6.5L1.5 13.5;M1.5 6.5L1.5 13.5;M6.3 6.5L6.3 13.5;M5.5 6.5L5.5 13.5;M5.5 6.5L5.5 13.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></g></svg>"},"link-connect":{"icon":"link","duration":2.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.192;0.327;0.442;0.531;0.6;1\" values=\"0 4 7.5;0 4 7.5;-14 4 7.5;-14 4 7.5;3 4 7.5;0 4 7.5;0 4 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1\"/><path d=\"M5.5 4.5L4.5 4.5C2.843 4.5 1.5 5.843 1.5 7.5C1.5 9.157 2.843 10.5 4.5 10.5L5.5 10.5\"></path></g><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.192;0.327;0.442;0.531;0.6;1\" values=\"0 12 7.5;0 12 7.5;14 12 7.5;14 12 7.5;-3 12 7.5;0 12 7.5;0 12 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1\"/><path d=\"M10.5 4.5L11.5 4.5C13.157 4.5 14.5 5.843 14.5 7.5C14.5 9.157 13.157 10.5 11.5 10.5L10.5 10.5\"></path></g><path d=\"M5.5 7.5H10.5\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.108;0.215;0.485;0.562;0.631;1\" values=\"M5.5 7.5H10.5;M5.5 7.5H10.5;M8 7.5H8;M8 7.5H8;M4.9 7.5H11.1;M5.5 7.5H10.5;M5.5 7.5H10.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.215;0.485\" values=\"visible;hidden;visible\"/></path></svg>"},"link-off-strike":{"icon":"link","duration":3.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 4.5L4.5 4.5C2.843 4.5 1.5 5.843 1.5 7.5C1.5 9.157 2.843 10.5 4.5 10.5L5.5 10.5\" stroke-dasharray=\"11.461 200\" stroke-dashoffset=\"0\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.209;0.215;0.222;0.228;0.235;0.242;0.249;0.255;0.262;0.269;0.275;0.694;0.701;0.708;0.714;0.721;0.728;0.734;0.741;0.748;0.754;0.761;1\" values=\"11.461 200;11.461 200;11.034 200;10.787 200;10.653 200;10.576 200;10.528 200;10.498 200;10.479 200;10.468 200;10.463 200;10.461 200;10.461 200;10.472 200;10.513 200;10.612 200;10.827 200;11.117 200;11.291 200;11.382 200;11.431 200;11.454 200;11.461 200;11.461 200\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.209;0.275;0.694;0.761;1\" values=\"0;0;-1;-1;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path><path d=\"M10.5 4.5L11.5 4.5C13.157 4.5 14.5 5.843 14.5 7.5C14.5 9.157 13.157 10.5 11.5 10.5L10.5 10.5\" stroke-dasharray=\"11.461 200\" stroke-dashoffset=\"0\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.239;0.246;0.253;0.26;0.266;0.273;0.28;0.286;0.293;0.3;0.306;0.313;0.656;0.663;0.67;0.676;0.683;0.69;0.696;0.703;0.71;0.716;0.723;1\" values=\"11.461 200;11.461 200;11.409 200;10.391 200;9.804 200;9.487 200;9.303 200;9.19 200;9.118 200;9.074 200;9.047 200;9.034 200;9.03 200;9.03 200;9.056 200;9.154 200;9.388 200;9.9 200;10.59 200;11.005 200;11.223 200;11.34 200;11.395 200;11.461 200;11.461 200\"/></path><path d=\"M5.5 7.5L10.5 7.5\" stroke-dasharray=\"5.05 200\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.228;0.234;0.241;0.248;0.254;0.261;0.268;0.274;0.281;0.288;0.294;0.675;0.682;0.688;0.695;0.702;0.708;0.715;0.722;0.728;0.735;0.742;1\" values=\"5.05 200;5.05 200;2.864 200;1.629 200;.962 200;.574 200;.336 200;.185 200;.092 200;.036 200;.008 200;0 200;0 200;.054 200;.262 200;.754 200;1.832 200;3.281 200;4.15 200;4.607 200;4.85 200;4.967 200;5.05 200;5.05 200\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.228;0.294;0.675;0.742;1\" values=\"0;0;-2.5;-2.5;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.294;0.675\" values=\"visible;hidden;visible\"/></path><path d=\"M1.5 1.5L14.5 14.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.292;0.611;0.736;1\" values=\"0 2;0 2;1.05 2;1.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.292;0.611;0.736;1\" values=\"0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.736\" values=\"hidden;visible;hidden\"/></path></svg>"},"lock-open-close":{"icon":"lock","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.64;0.68;0.767;1\" values=\"0 0;0 0;0 .7;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M8 7.5L11 7.5C11.828 7.5 12.5 8.172 12.5 9L12.5 12C12.5 12.828 11.828 13.5 11 13.5L5 13.5C4.172 13.5 3.5 12.828 3.5 12L3.5 9C3.5 8.172 4.172 7.5 5 7.5L8 7.5Z\"></path><path fill=\"currentColor\" stroke=\"none\" d=\"M8 9L8 9C8.552 9 9 9.448 9 10L9 11C9 11.552 8.552 12 8 12L8 12C7.448 12 7 11.552 7 11L7 10C7 9.448 7.448 9 8 9L8 9Z\"><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.14;0.187;1\" values=\"0 0;0 0;0 .5;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></g><path d=\"M5.5 7.5V5A2.5 2.5 0 0 1 10.5 5V7.5\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.24;0.3;0.533;0.64;1\" values=\"M5.5 7.5V5A2.5 2.5 0 0 1 10.5 5V7.5;M5.5 7.5V5A2.5 2.5 0 0 1 10.5 5V7.5;M5.5 7.5V3.4A2.5 2.5 0 0 1 10.5 3.4V5;M5.5 7.5V4A2.5 2.5 0 0 1 10.5 4V5;M5.5 7.5V4A2.5 2.5 0 0 1 10.5 4V5;M5.5 7.5V5A2.5 2.5 0 0 1 10.5 5V7.5;M5.5 7.5V5A2.5 2.5 0 0 1 10.5 5V7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;0 0 1 1\"/></path></svg>"},"maximize-spring":{"icon":"maximize","duration":2.2,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.114;0.273;0.327;0.464;0.573;1\" values=\"0 0;0 0;2.4 2.4;2.4 2.4;-.7 -.7;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M2.5 5.5L2.5 4C2.5 3.172 3.172 2.5 4 2.5L5.5 2.5\"></path></g><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.114;0.273;0.327;0.464;0.573;1\" values=\"0 0;0 0;-2.4 2.4;-2.4 2.4;.7 -.7;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M10.5 2.5L12 2.5C12.828 2.5 13.5 3.172 13.5 4L13.5 5.5\"></path></g><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.114;0.273;0.327;0.464;0.573;1\" values=\"0 0;0 0;-2.4 -2.4;-2.4 -2.4;.7 .7;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M13.5 10.5L13.5 12C13.5 12.828 12.828 13.5 12 13.5L10.5 13.5\"></path></g><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.114;0.273;0.327;0.464;0.573;1\" values=\"0 0;0 0;2.4 -2.4;2.4 -2.4;-.7 .7;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M5.5 13.5L4 13.5C3.172 13.5 2.5 12.828 2.5 12L2.5 10.5\"></path></g></svg>"},"menu-x":{"icon":"menu","duration":3.4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 3.5L13.5 3.5\"><animate attributeName=\"d\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.206;0.426;0.647;0.868;1\" values=\"M2.5 3.5L13.5 3.5;M2.5 3.5L13.5 3.5;M3.5 3.5L11.5 11.5;M3.5 3.5L11.5 11.5;M2.5 3.5L13.5 3.5;M2.5 3.5L13.5 3.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path><path d=\"M2.5 11.5L13.5 11.5\"><animate attributeName=\"d\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.206;0.426;0.647;0.868;1\" values=\"M2.5 11.5L13.5 11.5;M2.5 11.5L13.5 11.5;M3.5 11.5L11.5 3.5;M3.5 11.5L11.5 3.5;M2.5 11.5L13.5 11.5;M2.5 11.5L13.5 11.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path><path d=\"M2.5 7.5L13.5 7.5\"><animate attributeName=\"d\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.206;0.327;0.746;0.868;1\" values=\"M2.5 7.5L13.5 7.5;M2.5 7.5L13.5 7.5;M12.5 7.5L12.5 7.5;M12.5 7.5L12.5 7.5;M2.5 7.5L13.5 7.5;M2.5 7.5L13.5 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.327;0.746\" values=\"visible;hidden;visible\"/></path></svg>"},"message-dots-hop":{"icon":"message-dots","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 10C14.5 10.828 13.828 11.5 13 11.5L5.5 11.5C4.86 11.5 4.246 11.754 3.793 12.207L1.5 14.5L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.132;0.182;0.239;0.364;0.414;0.471;0.596;0.646;0.704;1\" values=\"M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 10C14.5 10.828 13.828 11.5 13 11.5L5.5 11.5C4.86 11.5 4.246 11.754 3.793 12.207L1.5 14.5L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z;M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 10C14.5 10.828 13.828 11.5 13 11.5L5.5 11.5C4.86 11.5 4.246 11.754 3.793 12.207L1.5 14.5L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z;M8 1.65L13 1.65C13.828 1.65 14.5 2.322 14.5 4L14.5 10C14.5 10.828 13.828 11.5 13 11.5L5.5 11.5C4.86 11.5 4.246 11.754 3.793 12.207L1.5 14.5L1.5 4C1.5 2.322 2.172 1.65 3 1.65L8 1.65Z;M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 10C14.5 10.828 13.828 11.5 13 11.5L5.5 11.5C4.86 11.5 4.246 11.754 3.793 12.207L1.5 14.5L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z;M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 10C14.5 10.828 13.828 11.5 13 11.5L5.5 11.5C4.86 11.5 4.246 11.754 3.793 12.207L1.5 14.5L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z;M8 1.65L13 1.65C13.828 1.65 14.5 2.322 14.5 4L14.5 10C14.5 10.828 13.828 11.5 13 11.5L5.5 11.5C4.86 11.5 4.246 11.754 3.793 12.207L1.5 14.5L1.5 4C1.5 2.322 2.172 1.65 3 1.65L8 1.65Z;M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 10C14.5 10.828 13.828 11.5 13 11.5L5.5 11.5C4.86 11.5 4.246 11.754 3.793 12.207L1.5 14.5L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z;M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 10C14.5 10.828 13.828 11.5 13 11.5L5.5 11.5C4.86 11.5 4.246 11.754 3.793 12.207L1.5 14.5L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z;M8 1.65L13 1.65C13.828 1.65 14.5 2.322 14.5 4L14.5 10C14.5 10.828 13.828 11.5 13 11.5L5.5 11.5C4.86 11.5 4.246 11.754 3.793 12.207L1.5 14.5L1.5 4C1.5 2.322 2.172 1.65 3 1.65L8 1.65Z;M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 10C14.5 10.828 13.828 11.5 13 11.5L5.5 11.5C4.86 11.5 4.246 11.754 3.793 12.207L1.5 14.5L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z;M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 10C14.5 10.828 13.828 11.5 13 11.5L5.5 11.5C4.86 11.5 4.246 11.754 3.793 12.207L1.5 14.5L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><circle fill=\"currentColor\" stroke=\"none\" cx=\"4\" cy=\"7\" r=\"1\"><animate attributeName=\"cx\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.257;0.339;0.489;0.571;0.721;1\" values=\"4;4;12;12;8;8;4;4\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"cy\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.182;0.257;1\" values=\"7;7;4;7;7\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1\"/></circle><circle fill=\"currentColor\" stroke=\"none\" cx=\"8\" cy=\"7\" r=\"1\"><animate attributeName=\"cx\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.257;0.339;0.489;0.571;0.721;1\" values=\"8;8;4;4;12;12;8;8\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"cy\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.339;0.414;0.489;1\" values=\"7;7;4;7;7\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1\"/></circle><circle fill=\"currentColor\" stroke=\"none\" cx=\"12\" cy=\"7\" r=\"1\"><animate attributeName=\"cx\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.257;0.339;0.489;0.571;0.721;1\" values=\"12;12;8;8;4;4;12;12\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"cy\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.571;0.646;0.721;1\" values=\"7;7;4;7;7\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1\"/></circle></svg>"},"message-typing":{"icon":"message","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 10C14.5 10.828 13.828 11.5 13 11.5L5.5 11.5C4.86 11.5 4.246 11.754 3.793 12.207L1.5 14.5L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z\"></path><circle visibility=\"hidden\" fill=\"currentColor\" stroke=\"none\" cx=\"5\" cy=\"7\" r=\".9\"><animate attributeName=\"cy\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.179;0.236;0.293;0.429;0.486;0.543;1\" values=\"7;7;5.6;7;7;5.6;7;7\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.732\" values=\"hidden;visible;hidden\"/><animate attributeName=\"r\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.143;0.679;0.732;1\" values=\"0;0;0.9;0.9;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1\"/></circle><circle visibility=\"hidden\" fill=\"currentColor\" stroke=\"none\" cx=\"8\" cy=\"7\" r=\".9\"><animate attributeName=\"cy\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.221;0.279;0.336;0.471;0.529;0.586;1\" values=\"7;7;5.6;7;7;5.6;7;7\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.132;0.741\" values=\"hidden;visible;hidden\"/><animate attributeName=\"r\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.132;0.186;0.679;0.741;1\" values=\"0;0;0.9;0.9;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1\"/></circle><circle visibility=\"hidden\" fill=\"currentColor\" stroke=\"none\" cx=\"11\" cy=\"7\" r=\".9\"><animate attributeName=\"cy\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.264;0.321;0.379;0.514;0.571;0.629;1\" values=\"7;7;5.6;7;7;5.6;7;7\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.175;0.749\" values=\"hidden;visible;hidden\"/><animate attributeName=\"r\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.175;0.229;0.679;0.749;1\" values=\"0;0;0.9;0.9;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1\"/></circle></svg>"},"messages-reply":{"icon":"messages","duration":3.2,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.538;0.594;0.688;1\" values=\"0 0;0 0;-.5 -.5;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M5.5 1.5L8 1.5C8.828 1.5 9.5 2.172 9.5 3L9.5 7C9.5 7.828 8.828 8.5 8 8.5L5.5 8.5C4.86 8.5 4.246 8.754 3.793 9.207L1.5 11.5L1.5 3C1.5 2.172 2.172 1.5 3 1.5L5.5 1.5Z\"><animate attributeName=\"d\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.141;0.244;0.297;0.4;0.453;0.494;1\" values=\"M5.5 1.5L8 1.5C8.828 1.5 9.5 2.172 9.5 3L9.5 7C9.5 7.828 8.828 8.5 8 8.5L5.5 8.5C4.86 8.5 4.246 8.754 3.793 9.207L1.5 11.5L1.5 3C1.5 2.172 2.172 1.5 3 1.5L5.5 1.5Z;M5.5 1.5L8 1.5C8.828 1.5 9.5 2.172 9.5 3L9.5 7C9.5 7.828 8.828 8.5 8 8.5L5.5 8.5C4.86 8.5 4.246 8.754 3.793 9.207L1.5 11.5L1.5 3C1.5 2.172 2.172 1.5 3 1.5L5.5 1.5Z;M1.66 11.1L1.76 11.1C1.793 11.1 1.82 11.127 1.82 11.16L1.82 11.32C1.82 11.353 1.793 11.38 1.76 11.38L1.66 11.38C1.634 11.38 1.61 11.39 1.592 11.408L1.5 11.5L1.5 11.16C1.5 11.127 1.527 11.1 1.56 11.1L1.66 11.1Z;M1.66 11.1L1.76 11.1C1.793 11.1 1.82 11.127 1.82 11.16L1.82 11.32C1.82 11.353 1.793 11.38 1.76 11.38L1.66 11.38C1.634 11.38 1.61 11.39 1.592 11.408L1.5 11.5L1.5 11.16C1.5 11.127 1.527 11.1 1.56 11.1L1.66 11.1Z;M5.82 .7L8.52 .7C9.414 .7 10.14 1.426 10.14 2.32L10.14 6.64C10.14 7.534 9.414 8.26 8.52 8.26L5.82 8.26C5.129 8.26 4.466 8.534 3.976 9.024L1.5 11.5L1.5 2.32C1.5 1.426 2.226 .7 3.12 .7L5.82 .7Z;M5.42 1.7L7.87 1.7C8.681 1.7 9.34 2.359 9.34 3.17L9.34 7.09C9.34 7.901 8.681 8.56 7.87 8.56L5.42 8.56C4.793 8.56 4.191 8.809 3.747 9.253L1.5 11.5L1.5 3.17C1.5 2.359 2.159 1.7 2.97 1.7L5.42 1.7Z;M5.5 1.5L8 1.5C8.828 1.5 9.5 2.172 9.5 3L9.5 7C9.5 7.828 8.828 8.5 8 8.5L5.5 8.5C4.86 8.5 4.246 8.754 3.793 9.207L1.5 11.5L1.5 3C1.5 2.172 2.172 1.5 3 1.5L5.5 1.5Z;M5.5 1.5L8 1.5C8.828 1.5 9.5 2.172 9.5 3L9.5 7C9.5 7.828 8.828 8.5 8 8.5L5.5 8.5C4.86 8.5 4.246 8.754 3.793 9.207L1.5 11.5L1.5 3C1.5 2.172 2.172 1.5 3 1.5L5.5 1.5Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.244;0.297\" values=\"visible;hidden;visible\"/></path></g><path d=\"M6.5 10.5L6.5 10.75C6.5 11.164 6.836 11.5 7.25 11.5L10.879 11.5C11.277 11.5 11.658 11.658 11.939 11.939L14.5 14.5L14.5 6C14.5 5.172 13.828 4.5 13 4.5L11.5 4.5\"><animate attributeName=\"stroke-dasharray\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.078;0.187;0.469;0.65;1\" values=\"22.222 99;22.222 99;0 99;0 99;22.222 99;22.222 99\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.078;0.187;0.469;0.65;1\" values=\"0;0;-9.86;-9.86;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.187;0.469\" values=\"visible;hidden;visible\"/></path></svg>"},"mic-level":{"icon":"mic","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><clipPath id=\"micCapsule\"><rect x=\"6\" y=\"2\" width=\"3\" height=\"7\" rx=\"1.5\"/></clipPath><path d=\"M5.5 3.5C5.5 2.395 6.395 1.5 7.5 1.5C8.605 1.5 9.5 2.395 9.5 3.5L9.5 7.5C9.5 8.605 8.605 9.5 7.5 9.5C6.395 9.5 5.5 8.605 5.5 7.5L5.5 3.5Z\"></path><g clip-path=\"url(#micCapsule)\"><path fill=\"currentColor\" stroke=\"none\" d=\"M6 9.5L9 9.5L9 9.5L6 9.5L6 9.5Z\" visibility=\"hidden\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.283;0.35;0.433;0.5;0.583;0.717;1\" values=\"M6 9.5L9 9.5L9 9.5L6 9.5L6 9.5Z;M6 9.5L9 9.5L9 9.5L6 9.5L6 9.5Z;M6 9.5L9 9.5L9 5L6 5L6 9.5Z;M6 9.5L9 9.5L9 6.5L6 6.5L6 9.5Z;M6 9.5L9 9.5L9 3.2L6 3.2L6 9.5Z;M6 9.5L9 9.5L9 5L6 5L6 9.5Z;M6 9.5L9 9.5L9 2L6 2L6 9.5Z;M6 9.5L9 9.5L9 9.5L6 9.5L6 9.5Z;M6 9.5L9 9.5L9 9.5L6 9.5L6 9.5Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;.37 0 .63 1;.6 0 .25 1;.37 0 .63 1;.6 0 .25 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.717\" values=\"hidden;visible;hidden\"/></path></g><path d=\"M2.5 6.5L2.5 7.5C2.5 10.261 4.739 12.5 7.5 12.5C10.261 12.5 12.5 10.261 12.5 7.5L12.5 6.5\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.207;0.333;0.517;1\" values=\"1.05 2;1.05 2;0 2;0 2;1.05 2;1.05 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.207;0.333;0.517;1\" values=\"0;0;-.5;-.5;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.207;0.333\" values=\"visible;hidden;visible\"/></path><path d=\"M7.5 12.5L7.5 14.5\"></path></svg>"},"mic-off-strike":{"icon":"mic","duration":3.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5.003L5.5 3.5C5.5 2.395 6.395 1.5 7.5 1.5C8.605 1.5 9.5 2.395 9.5 3.5L9.5 7.5C9.5 8.605 8.605 9.5 7.5 9.5C6.395 9.5 5.5 8.605 5.5 7.5L5.5 5.003\" stroke-dasharray=\"12.992 200\" stroke-dashoffset=\"0\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.212;0.219;0.227;0.235;0.242;0.249;0.257;0.264;0.271;0.279;0.286;0.294;0.301;0.668;0.676;0.683;0.691;0.698;0.706;0.713;0.72;0.728;0.735;0.742;0.75;0.758;1\" values=\"12.992 200;12.992 200;11.817 200;11.197 200;10.882 200;9.692 200;9.04 200;8.697 200;8.503 200;8.391 200;8.329 200;8.296 200;8.279 200;8.274 200;8.274 200;8.306 200;8.432 200;8.756 200;9.456 200;10.153 200;10.767 200;11.632 200;12.368 200;12.722 200;12.893 200;12.971 200;12.992 200;12.992 200\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.212;0.279;0.691;0.757;1\" values=\"0;0;-2.503;-2.503;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path><path d=\"M5.5 5.003L5.5 3.5C5.5 2.395 6.395 1.5 7.5 1.5C8.605 1.5 9.5 2.395 9.5 3.5L9.5 7.5C9.5 8.605 8.605 9.5 7.5 9.5C6.395 9.5 5.5 8.605 5.5 7.5L5.5 5.003\" stroke-dasharray=\"7.606 200\" stroke-dashoffset=\"-12.992\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.212;0.219;0.227;0.235;0.242;0.249;0.257;0.264;0.271;0.279;0.286;0.294;0.301;0.668;0.676;0.683;0.691;0.698;0.706;0.713;0.72;0.728;0.735;0.742;0.75;0.758;1\" values=\"7.606 200;7.606 200;7.323 200;7.2 200;7.137 200;6.874 200;6.73 200;6.654 200;6.611 200;6.587 200;6.573 200;6.565 200;6.562 200;6.561 200;6.561 200;6.568 200;6.596 200;6.669 200;6.826 200;6.979 200;7.109 200;7.284 200;7.432 200;7.502 200;7.536 200;7.552 200;7.606 200;7.606 200\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.235;0.301;0.668;0.735;1\" values=\"-12.992;-12.992;-13.491;-13.491;-12.992;-12.992\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path><path d=\"M2.5 6.5L2.5 7.5C2.5 10.261 4.739 12.5 7.5 12.5C10.261 12.5 12.5 10.261 12.5 7.5L12.5 6.5\" stroke-dasharray=\"13.121 200\" stroke-dashoffset=\"0\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.241;0.248;0.255;0.262;0.268;0.275;0.282;0.288;0.295;0.302;0.308;0.315;0.655;0.661;0.668;0.675;0.681;0.688;0.695;0.701;0.708;0.715;0.721;1\" values=\"13.121 200;13.121 200;13.12 200;12.907 200;12.783 200;12.717 200;12.678 200;12.654 200;12.639 200;12.63 200;12.625 200;12.622 200;12.621 200;12.621 200;12.626 200;12.647 200;12.696 200;12.804 200;12.948 200;13.036 200;13.081 200;13.106 200;13.117 200;13.121 200;13.121 200\"/></path><path d=\"M2.5 6.5L2.5 7.5C2.5 10.261 4.739 12.5 7.5 12.5C10.261 12.5 12.5 10.261 12.5 7.5L12.5 6.5\" stroke-dasharray=\"4.619 200\" stroke-dashoffset=\"-13.121\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.241;0.248;0.255;0.262;0.268;0.275;0.282;0.288;0.295;0.302;0.308;0.315;0.655;0.661;0.668;0.675;0.681;0.688;0.695;0.701;0.708;0.715;0.721;1\" values=\"4.619 200;4.619 200;4.618 200;3.943 200;3.553 200;3.343 200;3.221 200;3.145 200;3.098 200;3.069 200;3.051 200;3.042 200;3.04 200;3.04 200;3.057 200;3.122 200;3.277 200;3.617 200;4.075 200;4.35 200;4.495 200;4.572 200;4.609 200;4.619 200;4.619 200\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.248;0.315;0.655;0.721;1\" values=\"-13.121;-13.121;-14.7;-14.7;-13.121;-13.121\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path><path d=\"M7.5 12.5L7.5 14.5\"></path><path d=\"M1.5 1.5L14.5 14.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.292;0.611;0.736;1\" values=\"0 2;0 2;1.05 2;1.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.292;0.611;0.736;1\" values=\"0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.736\" values=\"hidden;visible;hidden\"/></path></svg>"},"minimize-fold":{"icon":"minimize","duration":2.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 5.5L4 5.5C4.828 5.5 5.5 4.828 5.5 4L5.5 2.5\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.115;0.127;0.138;0.149;0.16;0.171;0.183;0.194;0.205;0.216;0.227;0.238;0.462;0.473;0.485;0.496;0.508;0.519;0.531;0.542;0.554;0.565;0.577;0.588;0.6;0.612;0.623;0.635;0.646;0.658;0.669;0.681;0.692;0.704;0.715;1\" values=\"M2.5 5.5L4 5.5C4.828 5.5 5.5 4.828 5.5 4L5.5 2.5;M2.5 5.5L4 5.5C4.828 5.5 5.5 4.828 5.5 4L5.5 2.5;M2.5 5.5L3.974 5.487C4.802 5.48 5.48 4.802 5.487 3.974L5.5 2.5;M2.5 5.5L3.877 5.44C4.704 5.404 5.404 4.704 5.44 3.877L5.5 2.5;M2.5 5.5L3.666 5.348C4.487 5.24 5.24 4.487 5.348 3.666L5.5 2.5;M2.5 5.5L3.284 5.211C4.061 4.924 4.924 4.061 5.211 3.284L5.5 2.5;M2.5 5.5L2.912 5.029C3.458 4.406 4.406 3.458 5.029 2.912L5.5 2.5;M2.5 5.5L2.776 4.675C3.04 3.89 3.89 3.04 4.675 2.776L5.5 2.5;M2.5 5.5L2.669 4.374C2.791 3.555 3.555 2.791 4.374 2.669L5.5 2.5;M2.5 5.5L2.587 4.183C2.642 3.357 3.357 2.642 4.183 2.587L5.5 2.5;M2.5 5.5L2.535 4.072C2.556 3.244 3.244 2.556 4.072 2.535L5.5 2.5;M2.5 5.5L2.508 4.016C2.513 3.188 3.188 2.513 4.016 2.508L5.5 2.5;M2.5 5.5L2.5 4C2.5 3.172 3.172 2.5 4 2.5L5.5 2.5;M2.5 5.5L2.5 4C2.5 3.172 3.172 2.5 4 2.5L5.5 2.5;M2.5 5.5L2.505 4.01C2.508 3.182 3.182 2.508 4.01 2.505L5.5 2.5;M2.5 5.5L2.52 4.04C2.531 3.212 3.212 2.531 4.04 2.52L5.5 2.5;M2.5 5.5L2.546 4.095C2.573 3.267 3.267 2.573 4.095 2.546L5.5 2.5;M2.5 5.5L2.584 4.176C2.636 3.349 3.349 2.636 4.176 2.584L5.5 2.5;M2.5 5.5L2.633 4.287C2.722 3.463 3.463 2.722 4.287 2.633L5.5 2.5;M2.5 5.5L2.69 4.429C2.835 3.614 3.614 2.835 4.429 2.69L5.5 2.5;M2.5 5.5L2.753 4.604C2.978 3.807 3.807 2.978 4.604 2.753L5.5 2.5;M2.5 5.5L2.816 4.801C3.157 4.046 4.046 3.157 4.801 2.816L5.5 2.5;M2.5 5.5L2.889 4.991C3.391 4.333 4.333 3.391 4.991 2.889L5.5 2.5;M2.5 5.5L3.053 5.133C3.743 4.675 4.675 3.743 5.133 3.053L5.5 2.5;M2.5 5.5L3.586 5.316C4.402 5.177 5.177 4.402 5.316 3.586L5.5 2.5;M2.5 5.5L4.426 5.734C5.248 5.834 5.834 5.248 5.734 4.426L5.5 2.5;M2.5 5.5L4.359 5.694C5.182 5.781 5.781 5.182 5.694 4.359L5.5 2.5;M2.5 5.5L4.228 5.62C5.054 5.678 5.678 5.054 5.62 4.228L5.5 2.5;M2.5 5.5L4.076 5.539C4.904 5.559 5.559 4.904 5.539 4.076L5.5 2.5;M2.5 5.5L3.95 5.475C4.778 5.461 5.461 4.778 5.475 3.95L5.5 2.5;M2.5 5.5L3.886 5.445C4.713 5.411 5.411 4.713 5.445 3.886L5.5 2.5;M2.5 5.5L3.887 5.445C4.714 5.412 5.412 4.714 5.445 3.887L5.5 2.5;M2.5 5.5L3.914 5.458C4.742 5.434 5.434 4.742 5.458 3.914L5.5 2.5;M2.5 5.5L3.954 5.477C4.782 5.464 5.464 4.782 5.477 3.954L5.5 2.5;M2.5 5.5L3.987 5.494C4.815 5.49 5.49 4.815 5.494 3.987L5.5 2.5;M2.5 5.5L4 5.5C4.828 5.5 5.5 4.828 5.5 4L5.5 2.5;M2.5 5.5L4 5.5C4.828 5.5 5.5 4.828 5.5 4L5.5 2.5\"/></path><path d=\"M10.5 2.5L10.5 4C10.5 4.828 11.172 5.5 12 5.5L13.5 5.5\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.115;0.127;0.138;0.149;0.16;0.171;0.183;0.194;0.205;0.216;0.227;0.238;0.462;0.473;0.485;0.496;0.508;0.519;0.531;0.542;0.554;0.565;0.577;0.588;0.6;0.612;0.623;0.635;0.646;0.658;0.669;0.681;0.692;0.704;0.715;1\" values=\"M10.5 2.5L10.5 4C10.5 4.828 11.172 5.5 12 5.5L13.5 5.5;M10.5 2.5L10.5 4C10.5 4.828 11.172 5.5 12 5.5L13.5 5.5;M10.5 2.5L10.513 3.974C10.52 4.802 11.198 5.48 12.026 5.487L13.5 5.5;M10.5 2.5L10.56 3.877C10.596 4.704 11.296 5.404 12.123 5.44L13.5 5.5;M10.5 2.5L10.652 3.666C10.76 4.487 11.513 5.24 12.334 5.348L13.5 5.5;M10.5 2.5L10.789 3.284C11.076 4.061 11.939 4.924 12.716 5.211L13.5 5.5;M10.5 2.5L10.971 2.912C11.594 3.458 12.542 4.406 13.088 5.029L13.5 5.5;M10.5 2.5L11.325 2.776C12.11 3.04 12.96 3.89 13.224 4.675L13.5 5.5;M10.5 2.5L11.626 2.669C12.445 2.791 13.209 3.555 13.331 4.374L13.5 5.5;M10.5 2.5L11.817 2.587C12.643 2.642 13.358 3.357 13.413 4.183L13.5 5.5;M10.5 2.5L11.928 2.535C12.756 2.556 13.444 3.244 13.465 4.072L13.5 5.5;M10.5 2.5L11.984 2.508C12.812 2.513 13.487 3.188 13.492 4.016L13.5 5.5;M10.5 2.5L12 2.5C12.828 2.5 13.5 3.172 13.5 4L13.5 5.5;M10.5 2.5L12 2.5C12.828 2.5 13.5 3.172 13.5 4L13.5 5.5;M10.5 2.5L11.99 2.505C12.818 2.508 13.492 3.182 13.495 4.01L13.5 5.5;M10.5 2.5L11.96 2.52C12.788 2.531 13.469 3.212 13.48 4.04L13.5 5.5;M10.5 2.5L11.905 2.546C12.733 2.573 13.427 3.267 13.454 4.095L13.5 5.5;M10.5 2.5L11.824 2.584C12.651 2.636 13.364 3.349 13.416 4.176L13.5 5.5;M10.5 2.5L11.713 2.633C12.537 2.722 13.278 3.463 13.367 4.287L13.5 5.5;M10.5 2.5L11.571 2.69C12.386 2.835 13.165 3.614 13.31 4.429L13.5 5.5;M10.5 2.5L11.396 2.753C12.193 2.978 13.022 3.807 13.247 4.604L13.5 5.5;M10.5 2.5L11.199 2.816C11.954 3.157 12.843 4.046 13.184 4.801L13.5 5.5;M10.5 2.5L11.009 2.889C11.667 3.391 12.609 4.333 13.111 4.991L13.5 5.5;M10.5 2.5L10.867 3.053C11.325 3.743 12.257 4.675 12.947 5.133L13.5 5.5;M10.5 2.5L10.684 3.586C10.823 4.402 11.598 5.177 12.414 5.316L13.5 5.5;M10.5 2.5L10.266 4.426C10.166 5.248 10.752 5.834 11.574 5.734L13.5 5.5;M10.5 2.5L10.306 4.359C10.219 5.182 10.818 5.781 11.641 5.694L13.5 5.5;M10.5 2.5L10.38 4.228C10.322 5.054 10.946 5.678 11.772 5.62L13.5 5.5;M10.5 2.5L10.461 4.076C10.441 4.904 11.096 5.559 11.924 5.539L13.5 5.5;M10.5 2.5L10.525 3.95C10.539 4.778 11.222 5.461 12.05 5.475L13.5 5.5;M10.5 2.5L10.555 3.886C10.589 4.713 11.287 5.411 12.114 5.445L13.5 5.5;M10.5 2.5L10.555 3.887C10.588 4.714 11.286 5.412 12.113 5.445L13.5 5.5;M10.5 2.5L10.542 3.914C10.566 4.742 11.258 5.434 12.086 5.458L13.5 5.5;M10.5 2.5L10.523 3.954C10.536 4.782 11.218 5.464 12.046 5.477L13.5 5.5;M10.5 2.5L10.506 3.987C10.51 4.815 11.185 5.49 12.013 5.494L13.5 5.5;M10.5 2.5L10.5 4C10.5 4.828 11.172 5.5 12 5.5L13.5 5.5;M10.5 2.5L10.5 4C10.5 4.828 11.172 5.5 12 5.5L13.5 5.5\"/></path><path d=\"M13.5 10.5L12 10.5C11.172 10.5 10.5 11.172 10.5 12L10.5 13.5\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.115;0.127;0.138;0.149;0.16;0.171;0.183;0.194;0.205;0.216;0.227;0.238;0.462;0.473;0.485;0.496;0.508;0.519;0.531;0.542;0.554;0.565;0.577;0.588;0.6;0.612;0.623;0.635;0.646;0.658;0.669;0.681;0.692;0.704;0.715;1\" values=\"M13.5 10.5L12 10.5C11.172 10.5 10.5 11.172 10.5 12L10.5 13.5;M13.5 10.5L12 10.5C11.172 10.5 10.5 11.172 10.5 12L10.5 13.5;M13.5 10.5L12.026 10.513C11.198 10.52 10.52 11.198 10.513 12.026L10.5 13.5;M13.5 10.5L12.123 10.56C11.296 10.596 10.596 11.296 10.56 12.123L10.5 13.5;M13.5 10.5L12.334 10.652C11.513 10.76 10.76 11.513 10.652 12.334L10.5 13.5;M13.5 10.5L12.716 10.789C11.939 11.076 11.076 11.939 10.789 12.716L10.5 13.5;M13.5 10.5L13.088 10.971C12.542 11.594 11.594 12.542 10.971 13.088L10.5 13.5;M13.5 10.5L13.224 11.325C12.96 12.11 12.11 12.96 11.325 13.224L10.5 13.5;M13.5 10.5L13.331 11.626C13.209 12.445 12.445 13.209 11.626 13.331L10.5 13.5;M13.5 10.5L13.413 11.817C13.358 12.643 12.643 13.358 11.817 13.413L10.5 13.5;M13.5 10.5L13.465 11.928C13.444 12.756 12.756 13.444 11.928 13.465L10.5 13.5;M13.5 10.5L13.492 11.984C13.487 12.812 12.812 13.487 11.984 13.492L10.5 13.5;M13.5 10.5L13.5 12C13.5 12.828 12.828 13.5 12 13.5L10.5 13.5;M13.5 10.5L13.5 12C13.5 12.828 12.828 13.5 12 13.5L10.5 13.5;M13.5 10.5L13.495 11.99C13.492 12.818 12.818 13.492 11.99 13.495L10.5 13.5;M13.5 10.5L13.48 11.96C13.469 12.788 12.788 13.469 11.96 13.48L10.5 13.5;M13.5 10.5L13.454 11.905C13.427 12.733 12.733 13.427 11.905 13.454L10.5 13.5;M13.5 10.5L13.416 11.824C13.364 12.651 12.651 13.364 11.824 13.416L10.5 13.5;M13.5 10.5L13.367 11.713C13.278 12.537 12.537 13.278 11.713 13.367L10.5 13.5;M13.5 10.5L13.31 11.571C13.165 12.386 12.386 13.165 11.571 13.31L10.5 13.5;M13.5 10.5L13.247 11.396C13.022 12.193 12.193 13.022 11.396 13.247L10.5 13.5;M13.5 10.5L13.184 11.199C12.843 11.954 11.954 12.843 11.199 13.184L10.5 13.5;M13.5 10.5L13.111 11.009C12.609 11.667 11.667 12.609 11.009 13.111L10.5 13.5;M13.5 10.5L12.947 10.867C12.257 11.325 11.325 12.257 10.867 12.947L10.5 13.5;M13.5 10.5L12.414 10.684C11.598 10.823 10.823 11.598 10.684 12.414L10.5 13.5;M13.5 10.5L11.574 10.266C10.752 10.166 10.166 10.752 10.266 11.574L10.5 13.5;M13.5 10.5L11.641 10.306C10.818 10.219 10.219 10.818 10.306 11.641L10.5 13.5;M13.5 10.5L11.772 10.38C10.946 10.322 10.322 10.946 10.38 11.772L10.5 13.5;M13.5 10.5L11.924 10.461C11.096 10.441 10.441 11.096 10.461 11.924L10.5 13.5;M13.5 10.5L12.05 10.525C11.222 10.539 10.539 11.222 10.525 12.05L10.5 13.5;M13.5 10.5L12.114 10.555C11.287 10.589 10.589 11.287 10.555 12.114L10.5 13.5;M13.5 10.5L12.113 10.555C11.286 10.588 10.588 11.286 10.555 12.113L10.5 13.5;M13.5 10.5L12.086 10.542C11.258 10.566 10.566 11.258 10.542 12.086L10.5 13.5;M13.5 10.5L12.046 10.523C11.218 10.536 10.536 11.218 10.523 12.046L10.5 13.5;M13.5 10.5L12.013 10.506C11.185 10.51 10.51 11.185 10.506 12.013L10.5 13.5;M13.5 10.5L12 10.5C11.172 10.5 10.5 11.172 10.5 12L10.5 13.5;M13.5 10.5L12 10.5C11.172 10.5 10.5 11.172 10.5 12L10.5 13.5\"/></path><path d=\"M5.5 13.5L5.5 12C5.5 11.172 4.828 10.5 4 10.5L2.5 10.5\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.115;0.127;0.138;0.149;0.16;0.171;0.183;0.194;0.205;0.216;0.227;0.238;0.462;0.473;0.485;0.496;0.508;0.519;0.531;0.542;0.554;0.565;0.577;0.588;0.6;0.612;0.623;0.635;0.646;0.658;0.669;0.681;0.692;0.704;0.715;1\" values=\"M5.5 13.5L5.5 12C5.5 11.172 4.828 10.5 4 10.5L2.5 10.5;M5.5 13.5L5.5 12C5.5 11.172 4.828 10.5 4 10.5L2.5 10.5;M5.5 13.5L5.487 12.026C5.48 11.198 4.802 10.52 3.974 10.513L2.5 10.5;M5.5 13.5L5.44 12.123C5.404 11.296 4.704 10.596 3.877 10.56L2.5 10.5;M5.5 13.5L5.348 12.334C5.24 11.513 4.487 10.76 3.666 10.652L2.5 10.5;M5.5 13.5L5.211 12.716C4.924 11.939 4.061 11.076 3.284 10.789L2.5 10.5;M5.5 13.5L5.029 13.088C4.406 12.542 3.458 11.594 2.912 10.971L2.5 10.5;M5.5 13.5L4.675 13.224C3.89 12.96 3.04 12.11 2.776 11.325L2.5 10.5;M5.5 13.5L4.374 13.331C3.555 13.209 2.791 12.445 2.669 11.626L2.5 10.5;M5.5 13.5L4.183 13.413C3.357 13.358 2.642 12.643 2.587 11.817L2.5 10.5;M5.5 13.5L4.072 13.465C3.244 13.444 2.556 12.756 2.535 11.928L2.5 10.5;M5.5 13.5L4.016 13.492C3.188 13.487 2.513 12.812 2.508 11.984L2.5 10.5;M5.5 13.5L4 13.5C3.172 13.5 2.5 12.828 2.5 12L2.5 10.5;M5.5 13.5L4 13.5C3.172 13.5 2.5 12.828 2.5 12L2.5 10.5;M5.5 13.5L4.01 13.495C3.182 13.492 2.508 12.818 2.505 11.99L2.5 10.5;M5.5 13.5L4.04 13.48C3.212 13.469 2.531 12.788 2.52 11.96L2.5 10.5;M5.5 13.5L4.095 13.454C3.267 13.427 2.573 12.733 2.546 11.905L2.5 10.5;M5.5 13.5L4.176 13.416C3.349 13.364 2.636 12.651 2.584 11.824L2.5 10.5;M5.5 13.5L4.287 13.367C3.463 13.278 2.722 12.537 2.633 11.713L2.5 10.5;M5.5 13.5L4.429 13.31C3.614 13.165 2.835 12.386 2.69 11.571L2.5 10.5;M5.5 13.5L4.604 13.247C3.807 13.022 2.978 12.193 2.753 11.396L2.5 10.5;M5.5 13.5L4.801 13.184C4.046 12.843 3.157 11.954 2.816 11.199L2.5 10.5;M5.5 13.5L4.991 13.111C4.333 12.609 3.391 11.667 2.889 11.009L2.5 10.5;M5.5 13.5L5.133 12.947C4.675 12.257 3.743 11.325 3.053 10.867L2.5 10.5;M5.5 13.5L5.316 12.414C5.177 11.598 4.402 10.823 3.586 10.684L2.5 10.5;M5.5 13.5L5.734 11.574C5.834 10.752 5.248 10.166 4.426 10.266L2.5 10.5;M5.5 13.5L5.694 11.641C5.781 10.818 5.182 10.219 4.359 10.306L2.5 10.5;M5.5 13.5L5.62 11.772C5.678 10.946 5.054 10.322 4.228 10.38L2.5 10.5;M5.5 13.5L5.539 11.924C5.559 11.096 4.904 10.441 4.076 10.461L2.5 10.5;M5.5 13.5L5.475 12.05C5.461 11.222 4.778 10.539 3.95 10.525L2.5 10.5;M5.5 13.5L5.445 12.114C5.411 11.287 4.713 10.589 3.886 10.555L2.5 10.5;M5.5 13.5L5.445 12.113C5.412 11.286 4.714 10.588 3.887 10.555L2.5 10.5;M5.5 13.5L5.458 12.086C5.434 11.258 4.742 10.566 3.914 10.542L2.5 10.5;M5.5 13.5L5.477 12.046C5.464 11.218 4.782 10.536 3.954 10.523L2.5 10.5;M5.5 13.5L5.494 12.013C5.49 11.185 4.815 10.51 3.987 10.506L2.5 10.5;M5.5 13.5L5.5 12C5.5 11.172 4.828 10.5 4 10.5L2.5 10.5;M5.5 13.5L5.5 12C5.5 11.172 4.828 10.5 4 10.5L2.5 10.5\"/></path></svg>"},"more-horizontal-wave":{"icon":"more-horizontal","duration":2.4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse fill=\"currentColor\" stroke=\"none\" cx=\"2.5\" cy=\"7.5\" rx=\"1.5\" ry=\"1.5\"><animate attributeName=\"cy\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.125;0.167;0.258;0.35;0.4;0.458;0.517;0.567;1\" values=\"7.5;7.5;7.8;3.8;7.8;7.6;5.9;7.6;7.5;7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.6 0 .9 .4;.37 0 .63 1;.15 .75 .25 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"rx\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.125;0.167;0.25;0.317;0.35;0.408;0.508;0.517;0.567;1\" values=\"1.5;1.5;1.75;1.35;1.35;1.8;1.5;1.5;1.65;1.5;1.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"ry\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.125;0.167;0.25;0.317;0.35;0.408;0.508;0.517;0.567;1\" values=\"1.5;1.5;1.2;1.7;1.7;1.15;1.5;1.5;1.3;1.5;1.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1\"/></ellipse><ellipse fill=\"currentColor\" stroke=\"none\" cx=\"7.5\" cy=\"7.5\" rx=\"1.5\" ry=\"1.5\"><animate attributeName=\"cy\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.192;0.233;0.325;0.417;0.467;0.525;0.583;0.633;1\" values=\"7.5;7.5;7.8;3.8;7.8;7.6;5.9;7.6;7.5;7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.6 0 .9 .4;.37 0 .63 1;.15 .75 .25 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"rx\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.192;0.233;0.317;0.383;0.417;0.475;0.575;0.583;0.633;1\" values=\"1.5;1.5;1.75;1.35;1.35;1.8;1.5;1.5;1.65;1.5;1.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"ry\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.192;0.233;0.317;0.383;0.417;0.475;0.575;0.583;0.633;1\" values=\"1.5;1.5;1.2;1.7;1.7;1.15;1.5;1.5;1.3;1.5;1.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1\"/></ellipse><ellipse fill=\"currentColor\" stroke=\"none\" cx=\"12.5\" cy=\"7.5\" rx=\"1.5\" ry=\"1.5\"><animate attributeName=\"cy\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.258;0.3;0.392;0.483;0.533;0.592;0.65;0.7;1\" values=\"7.5;7.5;7.8;3.8;7.8;7.6;5.9;7.6;7.5;7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.6 0 .9 .4;.37 0 .63 1;.15 .75 .25 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"rx\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.258;0.3;0.383;0.45;0.483;0.542;0.642;0.65;0.7;1\" values=\"1.5;1.5;1.75;1.35;1.35;1.8;1.5;1.5;1.65;1.5;1.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"ry\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.258;0.3;0.383;0.45;0.483;0.542;0.642;0.65;0.7;1\" values=\"1.5;1.5;1.2;1.7;1.7;1.15;1.5;1.5;1.3;1.5;1.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1\"/></ellipse></svg>"},"more-vertical-menu":{"icon":"more-vertical","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect fill=\"currentColor\" stroke=\"none\" x=\"6\" y=\"1\" width=\"3\" height=\"3\" rx=\"1.5\"><animate attributeName=\"x\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.15;0.257;0.314;0.643;0.721;0.771;0.821;1\" values=\"6;6;6.3;1.6;2;2;7;5.7;6;6\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"width\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.15;0.257;0.314;0.643;0.721;0.771;0.821;1\" values=\"3;3;2.4;11.8;11;11;1;3.6;3;3\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"y\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.15;0.257;0.314;0.643;0.721;0.771;0.821;1\" values=\"1;1;1.3;2;2;2;2;.7;1;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"height\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.15;0.257;0.314;0.643;0.721;0.771;0.821;1\" values=\"3;3;2.4;1;1;1;1;3.6;3;3\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"rx\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.15;0.257;0.314;0.643;0.721;0.771;0.821;1\" values=\"1.5;1.5;1.2;.5;.5;.5;.5;1.8;1.5;1.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></rect><rect fill=\"currentColor\" stroke=\"none\" x=\"6\" y=\"6\" width=\"3\" height=\"3\" rx=\"1.5\"><animate attributeName=\"x\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.139;0.182;0.289;0.346;0.611;0.689;0.739;0.789;1\" values=\"6;6;6.3;1.6;2;2;7;5.7;6;6\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"width\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.139;0.182;0.289;0.346;0.611;0.689;0.739;0.789;1\" values=\"3;3;2.4;8.8;8;8;1;3.6;3;3\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"y\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.139;0.182;0.289;0.346;0.611;0.689;0.739;0.789;1\" values=\"6;6;6.3;7;7;7;7;5.7;6;6\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"height\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.139;0.182;0.289;0.346;0.611;0.689;0.739;0.789;1\" values=\"3;3;2.4;1;1;1;1;3.6;3;3\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"rx\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.139;0.182;0.289;0.346;0.611;0.689;0.739;0.789;1\" values=\"1.5;1.5;1.2;.5;.5;.5;.5;1.8;1.5;1.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></rect><rect fill=\"currentColor\" stroke=\"none\" x=\"6\" y=\"11\" width=\"3\" height=\"3\" rx=\"1.5\"><animate attributeName=\"x\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.171;0.214;0.321;0.379;0.579;0.657;0.707;0.757;1\" values=\"6;6;6.3;1.6;2;2;7;5.7;6;6\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"width\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.171;0.214;0.321;0.379;0.579;0.657;0.707;0.757;1\" values=\"3;3;2.4;10.3;9.5;9.5;1;3.6;3;3\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"y\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.171;0.214;0.321;0.379;0.579;0.657;0.707;0.757;1\" values=\"11;11;11.3;12;12;12;12;10.7;11;11\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"height\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.171;0.214;0.321;0.379;0.579;0.657;0.707;0.757;1\" values=\"3;3;2.4;1;1;1;1;3.6;3;3\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"rx\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.171;0.214;0.321;0.379;0.579;0.657;0.707;0.757;1\" values=\"1.5;1.5;1.2;.5;.5;.5;.5;1.8;1.5;1.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></rect></svg>"},"package-open":{"icon":"package","duration":3.2,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.094;0.281;0.531;0.75;1\" values=\"0 0;0 0;0 .8;0 .8;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M10.5 3L12.671 4.085C13.179 4.339 13.5 4.859 13.5 5.427L13.5 10.573C13.5 11.141 13.179 11.661 12.671 11.915L8.394 14.053C7.831 14.334 7.169 14.334 6.606 14.053L2.329 11.915C1.821 11.661 1.5 11.141 1.5 10.573L1.5 5.427C1.5 4.859 1.821 4.339 2.329 4.085L6.606 1.947C7.169 1.666 7.831 1.666 8.394 1.947L10.5 3Z\"></path><path d=\"M1.5 4.5L6.606 7.053C7.169 7.334 7.831 7.334 8.394 7.053L13.5 4.5\"></path><path d=\"M7.5 7.5L7.5 14.5\"></path><path d=\"M6.606 1.947L4.5 3L10.5 6L12.671 4.915\"><animate attributeName=\"d\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.172;0.188;0.203;0.219;0.234;0.25;0.266;0.281;0.297;0.313;0.531;0.546;0.56;0.574;0.588;0.603;0.617;0.631;1\" values=\"M6.606 1.947L4.5 3L10.5 6L12.671 4.915;M6.606 1.947L4.5 3L10.5 6L12.671 4.915;M6.686 1.929L4.502 2.898L10.502 5.898L12.671 4.841;M6.899 1.879L4.531 2.614L10.531 5.614L12.671 4.643;M7.209 1.807L4.629 2.182L10.629 5.182L12.671 4.356;M7.5 1.74L4.829 1.651L10.829 4.651L12.671 4.085;M7.5 1.74L5.133 1.087L11.133 4.087L12.671 4.085;M7.5 1.74L5.498 .564L11.498 3.564L12.671 4.085;M7.5 1.74L5.857 .146L11.857 3.146L12.671 4.085;M7.5 1.74L6.127 -.126L12.127 2.874L12.671 4.085;M7.5 1.74L6.232 -.222L12.232 2.778L12.671 4.085;M7.5 1.74L6.232 -.222L12.232 2.778L12.671 4.085;M7.5 1.74L6.17 -.165L12.17 2.835L12.671 4.085;M7.5 1.74L5.986 .012L11.986 3.012L12.671 4.085;M7.5 1.74L5.697 .323L11.697 3.323L12.671 4.085;M7.5 1.74L5.334 .784L11.334 3.784L12.671 4.085;M7.5 1.74L4.951 1.403L10.951 4.403L12.671 4.085;M7.223 1.804L4.635 2.162L10.635 5.162L12.671 4.342;M6.606 1.947L4.5 3L10.5 6L12.671 4.915;M6.606 1.947L4.5 3L10.5 6L12.671 4.915\"/></path><path d=\"M2.329 4.085L4.5 3L10.5 6L8.394 7.053\"><animate attributeName=\"d\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.094;0.109;0.125;0.141;0.156;0.172;0.187;0.203;0.219;0.234;0.25;0.609;0.625;0.641;0.656;0.672;0.688;0.703;0.719;0.734;0.75;0.76;0.771;0.781;0.792;0.802;0.813;1\" values=\"M2.329 4.085L4.5 3L10.5 6L8.394 7.053;M2.329 4.085L4.5 3L10.5 6L8.394 7.053;M2.329 4.183L4.496 2.869L10.496 5.869L8.289 7.077;M2.329 4.448L4.446 2.535L10.446 5.535L8.004 7.143;M2.329 4.838L4.268 2.113L10.268 5.113L7.583 7.241;M2.329 4.915L3.897 1.738L9.897 4.738L7.5 7.26;M2.329 4.915L3.326 1.524L9.326 4.524L7.5 7.26;M2.329 4.915L2.622 1.528L8.622 4.528L7.5 7.26;M2.329 4.915L1.901 1.723L7.901 4.723L7.5 7.26;M2.329 4.915L1.287 2.013L7.287 5.013L7.5 7.26;M2.329 4.915L.873 2.271L6.873 5.271L7.5 7.26;M2.329 4.915L.724 2.377L6.724 5.377L7.5 7.26;M2.329 4.915L.724 2.377L6.724 5.377L7.5 7.26;M2.329 4.915L.789 2.329L6.789 5.329L7.5 7.26;M2.329 4.915L.989 2.194L6.989 5.194L7.5 7.26;M2.329 4.915L1.326 1.992L7.326 4.992L7.5 7.26;M2.329 4.915L1.8 1.763L7.8 4.763L7.5 7.26;M2.329 4.915L2.397 1.57L8.397 4.57L7.5 7.26;M2.329 4.915L3.075 1.5L9.075 4.5L7.5 7.26;M2.329 4.915L3.748 1.654L9.748 4.654L7.5 7.26;M2.329 4.817L4.281 2.134L10.281 5.134L7.606 7.235;M2.329 4.085L4.5 3L10.5 6L8.394 7.053;M2.329 4.214L4.493 2.827L10.493 5.827L8.255 7.085;M2.329 4.292L4.482 2.727L10.482 5.727L8.171 7.105;M2.329 4.317L4.478 2.694L10.478 5.694L8.144 7.111;M2.329 4.292L4.482 2.727L10.482 5.727L8.171 7.105;M2.329 4.214L4.493 2.827L10.493 5.827L8.255 7.085;M2.329 4.085L4.5 3L10.5 6L8.394 7.053;M2.329 4.085L4.5 3L10.5 6L8.394 7.053\"/></path></g></svg>"},"paperclip-write":{"icon":"paperclip","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 7.5L7.5 2.5C10 0 14 4 11.5 6.5L4.5 13.5C3 15 1 13 2.5 11.5L8.5 5.5\"><animate attributeName=\"stroke-dasharray\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.083;0.267;0.27;0.307;0.393;0.52;0.587;0.673;0.733;1\" values=\"41.261 99;41.261 99;0 99;0 99;0 99;7.073 99;15.765 99;25.668 99;30.432 99;41.261 99;41.261 99\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;.37 0 .63 1;0 0 1 1;0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.083;0.267;0.27;0.307;0.393;0.52;0.587;0.673;0.733;1\" values=\"0;0;-41.261;0;0;0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;.37 0 .63 1;0 0 1 1;0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.267;0.307\" values=\"visible;hidden;visible\"/><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.72;0.76;0.833;1\" values=\"M2.5 7.5L7.5 2.5C10 0 14 4 11.5 6.5L4.5 13.5C3 15 1 13 2.5 11.5L8.5 5.5;M2.5 7.5L7.5 2.5C10 0 14 4 11.5 6.5L4.5 13.5C3 15 1 13 2.5 11.5L8.5 5.5;M2.5 7.5L7.5 2.5C10 0 14 4 11.5 6.5L4.5 13.5C3 15 1 13 2.5 11.5L9.2 4.8;M2.5 7.5L7.5 2.5C10 0 14 4 11.5 6.5L4.5 13.5C3 15 1 13 2.5 11.5L8.5 5.5;M2.5 7.5L7.5 2.5C10 0 14 4 11.5 6.5L4.5 13.5C3 15 1 13 2.5 11.5L8.5 5.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"},"pause-circle-halt":{"icon":"pause-circle","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.56;1\" values=\"0 7.5 7.5;0 7.5 7.5;720 7.5 7.5;720 7.5 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><path d=\"M1.5 7.5C1.5 4.186 4.186 1.5 7.5 1.5C10.814 1.5 13.5 4.186 13.5 7.5C13.5 10.814 10.814 13.5 7.5 13.5C4.186 13.5 1.5 10.814 1.5 7.5Z\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.167;0.487;0.56;1\" values=\"1 0;1 0;.78 .22;.78 .22;1 0;1 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/></path></g><path d=\"M5.5 4.5L5.5 10.5\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.167;0.24;0.327;0.427;0.527;0.56;0.613;1\" values=\"M5.5 4.5L5.5 10.5;M5.5 4.5L5.5 10.5;M5.5 6.5L5.5 8.5;M5.5 3.5L5.5 11.5;M5.5 5.9L5.5 9.1;M5.5 3.9L5.5 11.1;M5.5 4.5L5.5 10.5;M5.5 4L5.5 11;M5.5 4.5L5.5 10.5;M5.5 4.5L5.5 10.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M9.5 4.5L9.5 10.5\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.167;0.24;0.327;0.427;0.527;0.56;0.613;1\" values=\"M9.5 4.5L9.5 10.5;M9.5 4.5L9.5 10.5;M9.5 3.5L9.5 11.5;M9.5 6.5L9.5 8.5;M9.5 3.9L9.5 11.1;M9.5 5.9L9.5 9.1;M9.5 4.5L9.5 10.5;M9.5 4L9.5 11;M9.5 4.5L9.5 10.5;M9.5 4.5L9.5 10.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"},"pencil-write":{"icon":"pencil","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 13.5C4 12 5 15 6.5 13.5C8 12 9 15 10.5 13.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.5;0.667;0.833;0.837;1\" values=\"0 2;0 2;1.05 2;1.05 2;.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.5;0.667;0.833;0.837;1\" values=\"0;0;0;0;-1;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.833\" values=\"hidden;visible;hidden\"/></path><g><animateMotion path=\"M0 0C1.5 -1.5 2.5 1.5 4 0C5.5 -1.5 6.5 1.5 8 0\" dur=\"3s\" repeatCount=\"indefinite\" keyPoints=\"0;0;1;1;0;0\" keyTimes=\"0;0.1;0.5;0.55;0.75;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><path d=\"M3.5 11.5L4.053 10.394C4.349 9.802 4.739 9.261 5.207 8.793L10.5 3.5C11.052 2.948 11.948 2.948 12.5 3.5L12.5 3.5C13.052 4.052 13.052 4.948 12.5 5.5L7.207 10.793C6.739 11.261 6.198 11.651 5.606 11.947L2.5 13.5L3.5 11.5Z\"></path><path d=\"M4.5 9.5L6.5 11.5\"></path></g></svg>"},"pin-stick":{"icon":"pin","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 13.5L1.5 13.5\" visibility=\"hidden\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.346;0.379;0.479;1\" values=\"M1.5 13.5L1.5 13.5;M1.5 13.5L1.5 13.5;M.5 12.5L2.5 14.5;M1.5 13.5L1.5 13.5;M1.5 13.5L1.5 13.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.346;0.479\" values=\"hidden;visible;hidden\"/></path><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.221;0.3;0.35;0.407;0.471;0.536;0.6;1\" values=\"0 1.5 13.5;0 1.5 13.5;-5 1.5 13.5;-5 1.5 13.5;0 1.5 13.5;6 1.5 13.5;-3.5 1.5 13.5;1.8 1.5 13.5;0 1.5 13.5;0 1.5 13.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.221;0.3;0.35;0.443;1\" values=\"0 0;0 0;1.6 -1.6;1.6 -1.6;-.7 .7;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1\"/><path d=\"M4.5 10.5L7.5 13.5L7.5 11.5C7.5 10.86 7.754 10.246 8.207 9.793L10.146 7.854C10.342 7.658 10.658 7.658 10.854 7.854L11 8C11.276 8.276 11.724 8.276 12 8L12.5 7.5C13.052 6.948 13.052 6.052 12.5 5.5L9.5 2.5C8.948 1.948 8.052 1.948 7.5 2.5L7 3C6.724 3.276 6.724 3.724 7 4L7.146 4.146C7.342 4.342 7.342 4.658 7.146 4.854L5.207 6.793C4.754 7.246 4.14 7.5 3.5 7.5L1.5 7.5L4.5 10.5Z\"></path></g><path d=\"M1.5 13.5L4.5 10.5\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.221;0.3;0.35;0.443;1\" values=\"M1.5 13.5L4.5 10.5;M1.5 13.5L4.5 10.5;M3.1 11.9L6.1 8.9;M3.1 11.9L6.1 8.9;M1.5 13.5L3.8 11.2;M1.5 13.5L4.5 10.5;M1.5 13.5L4.5 10.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1\"/></path></g></svg>"},"play-pause":{"icon":"play","duration":3.4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 4.5L8.5 4.5L3.5 1.5L3.5 13.5L8.5 10.5L8.5 10.5\"><animate attributeName=\"d\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.206;0.426;0.647;0.868;1\" values=\"M8.5 4.5L8.5 4.5L3.5 1.5L3.5 13.5L8.5 10.5L8.5 10.5;M8.5 4.5L8.5 4.5L3.5 1.5L3.5 13.5L8.5 10.5L8.5 10.5;M5.5 7.5L5.5 2.5L2.5 2.5L2.5 12.5L5.5 12.5L5.5 7.5;M5.5 7.5L5.5 2.5L2.5 2.5L2.5 12.5L5.5 12.5L5.5 7.5;M8.5 4.5L8.5 4.5L3.5 1.5L3.5 13.5L8.5 10.5L8.5 10.5;M8.5 4.5L8.5 4.5L3.5 1.5L3.5 13.5L8.5 10.5L8.5 10.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path><path d=\"M8.5 4.5L8.5 4.5L13.5 7.5L13.5 7.5L8.5 10.5L8.5 10.5\"><animate attributeName=\"d\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.206;0.426;0.647;0.868;1\" values=\"M8.5 4.5L8.5 4.5L13.5 7.5L13.5 7.5L8.5 10.5L8.5 10.5;M8.5 4.5L8.5 4.5L13.5 7.5L13.5 7.5L8.5 10.5L8.5 10.5;M9.5 7.5L9.5 2.5L12.5 2.5L12.5 12.5L9.5 12.5L9.5 7.5;M9.5 7.5L9.5 2.5L12.5 2.5L12.5 12.5L9.5 12.5L9.5 7.5;M8.5 4.5L8.5 4.5L13.5 7.5L13.5 7.5L8.5 10.5L8.5 10.5;M8.5 4.5L8.5 4.5L13.5 7.5L13.5 7.5L8.5 10.5L8.5 10.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path></svg>"},"redo-forward":{"icon":"redo","duration":2.4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9.5 12.5L6 12.5C4.067 12.5 2.5 10.933 2.5 9C2.5 7.067 4.067 5.5 6 5.5L12.5 5.5L13.3 5.5\" stroke-dasharray=\"21.007 99\"><animate attributeName=\"stroke-dasharray\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.104;0.25;0.254;0.3;0.321;0.342;0.363;0.383;0.404;0.425;0.446;0.467;0.488;0.508;0.529;0.55;0.571;0.592;0.613;0.632;0.633;0.654;0.675;0.75;1\" values=\"20.997 99;20.997 99;0 99;0 99;0 99;.194 99;.748 99;1.615 99;2.751 99;4.111 99;5.651 99;7.326 99;9.09 99;10.899 99;12.708 99;14.472 99;16.146 99;17.686 99;19.046 99;20.183 99;20.997 99;21.05 99;21.603 99;21.797 99;20.997 99;20.997 99\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.104;0.25;0.254;0.3;0.321;0.342;0.363;0.383;0.404;0.425;0.446;0.467;0.488;0.508;0.529;0.55;0.571;0.592;0.613;0.632;0.633;0.654;0.675;0.75;1\" values=\"0;0;-20.997;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.25;0.3\" values=\"visible;hidden;visible\"/></path><g><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.25;0.313\" values=\"visible;hidden;visible\"/><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3;0.632;0.633;0.654;0.675;0.75;1\" values=\"0 0;0 0;0 0;.052 0;.606 0;.8 0;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><g transform=\"translate(12.5 5.5)\"><g><animateMotion path=\"M-3 7L-6.5 7C-8.433 7 -10 5.433 -10 3.5C-10 1.567 -8.433 0 -6.5 0L0 0\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.25;0.254;0.3;0.321;0.342;0.363;0.383;0.404;0.425;0.446;0.467;0.488;0.508;0.529;0.55;0.571;0.592;0.613;0.632;0.633;0.654;0.675;1\" keyPoints=\"1;1;0;0;0.009256;0.0356;0.076896;0.131009;0.195801;0.269137;0.348882;0.432898;0.51905;0.605203;0.689219;0.768963;0.8423;0.907092;0.961204;1;1;1;1;1\" calcMode=\"linear\" rotate=\"auto\"/><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;1\" values=\"0;0\"/><path d=\"M-3 -3L0 0L-3 3\"><animate attributeName=\"d\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.175;0.25;0.3;0.387;0.575;0.675;1\" values=\"M-3 -3L0 0L-3 3;M-3 -3L0 0L-3 3;M-.01 -.01L0 0L-.01 .01;M-.01 -.01L0 0L-.01 .01;M-1.6 -1.6L0 0L-1.6 1.6;M-2.2 -2.2L0 0L-2.2 2.2;M-3 -3L0 0L-3 3;M-3 -3L0 0L-3 3\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/></path></g></g></g></g></g></svg>"},"refresh-chase":{"icon":"refresh","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path pathLength=\"1\" d=\"M13.48 8.5A5.5 5.5 0 1 1 8 2.5C9.5 2.5 10.5 2.5 11.5 3.5L13.5 5.5\"><animate attributeName=\"stroke-dasharray\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.243;0.246;0.625;1\" values=\"1.05 2;1.05 2;.05 2;0 2;1.05 2;1.05 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.243;0.246;0.625;1\" values=\"0;0;-1;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.243;0.246\" values=\"visible;hidden;visible\"/></path><g transform=\"translate(13.5 5.5)\"><g><animateMotion path=\"M-.02 3A5.5 5.5 0 1 1 -5.5 -3C-4 -3 -3 -3 -2 -2L0 0\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.243;0.246;0.625;1\" keyPoints=\"1;1;0;1;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;.6 0 .25 1;0 0 1 1\" rotate=\"auto\"/><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;1\" values=\"-45;-45\"/><path d=\"M0 -4V0H-4\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.15;0.243;0.286;0.625;0.714;1\" values=\"M0 -4V0H-4;M0 -4V0H-4;M0 -.01V0H-.01;M0 -.01V0H-.01;M0 -4.5V0H-4.5;M0 -4V0H-4;M0 -4V0H-4\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></g></g></g></svg>"},"reply-cast":{"icon":"reply","duration":2.4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12.5 12.5L12.5 9.5C12.5 7.291 10.709 5.5 8.5 5.5L2.5 5.5L1.7 5.5\" stroke-dasharray=\"15.294 99\"><animate attributeName=\"stroke-dasharray\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.104;0.25;0.254;0.3;0.321;0.342;0.363;0.383;0.404;0.425;0.446;0.467;0.488;0.508;0.529;0.55;0.571;0.592;0.613;0.624;0.633;0.654;0.675;0.75;1\" values=\"15.284 99;15.284 99;0 99;0 99;0 99;.143 99;.552 99;1.191 99;2.03 99;3.034 99;4.17 99;5.405 99;6.707 99;8.042 99;9.377 99;10.679 99;11.914 99;13.05 99;14.054 99;14.893 99;15.284 99;15.532 99;15.941 99;16.084 99;15.284 99;15.284 99\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.104;0.25;0.254;0.3;0.321;0.342;0.363;0.383;0.404;0.425;0.446;0.467;0.488;0.508;0.529;0.55;0.571;0.592;0.613;0.624;0.633;0.654;0.675;0.75;1\" values=\"0;0;-15.284;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.25;0.3\" values=\"visible;hidden;visible\"/></path><g><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.25;0.313\" values=\"visible;hidden;visible\"/><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3;0.624;0.633;0.654;0.675;0.75;1\" values=\"0 0;0 0;0 0;-.248 0;-.657 0;-.8 0;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><g transform=\"translate(2.5 5.5)\"><g><animateMotion path=\"M10 7L10 4C10 1.791 8.209 0 6 0L0 0\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.25;0.254;0.3;0.321;0.342;0.363;0.383;0.404;0.425;0.446;0.467;0.488;0.508;0.529;0.55;0.571;0.592;0.613;0.624;0.633;0.654;0.675;1\" keyPoints=\"1;1;0;0;0.009383;0.036089;0.077951;0.132806;0.198487;0.272829;0.353668;0.438837;0.526171;0.613505;0.698674;0.779513;0.853855;0.919536;0.974391;1;1;1;1;1\" calcMode=\"linear\" rotate=\"auto\"/><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;1\" values=\"-180;-180\"/><path d=\"M3 -3L0 0L3 3\"><animate attributeName=\"d\" dur=\"2.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.175;0.25;0.3;0.404;0.557;0.675;1\" values=\"M3 -3L0 0L3 3;M3 -3L0 0L3 3;M.01 -.01L0 0L.01 .01;M.01 -.01L0 0L.01 .01;M1.6 -1.6L0 0L1.6 1.6;M2.2 -2.2L0 0L2.2 2.2;M3 -3L0 0L3 3;M3 -3L0 0L3 3\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/></path></g></g></g></g></g></svg>"},"search-scan":{"icon":"search","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.233;0.367;0.5;0.633;0.767;0.867;1\" values=\"0 0;0 0;-1 -1;1 -1;1 1;-1 1;-.6 -.6;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><circle cx=\"6.5\" cy=\"6.5\" r=\"5\"/><path d=\"M10.04 10.04L14.5 14.5\"></path><path d=\"M3.5 6.5A3 3 0 0 1 6.5 3.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.267;0.4;0.6;0.603;1\" values=\"0 2;0 2;1.05 2;.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.267;0.4;0.6;0.603;1\" values=\"0;0;0;-1;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.267;0.6\" values=\"hidden;visible;hidden\"/></path></g></svg>"},"send-fly":{"icon":"send","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.071;0.179;0.329;0.332;0.571;0.657;1\" values=\"0 0;0 0;-1.3 1.3;15 -15;-15 15;.7 -.7;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M11.5 8.5L9.5 14.5L7.816 9.449C7.617 8.851 7.149 8.383 6.551 8.184L1.5 6.5L13.5 2.5L11.5 8.5Z\"></path><path d=\"M7.5 8.5L9.5 6.5\"></path></g><path d=\"M1 13L8 6\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.236;0.286;0.357;0.358;1\" values=\"0 2;0 2;1.05 2;.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.236;0.286;0.357;0.358;1\" values=\"0;0;0;-1;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.236;0.357\" values=\"hidden;visible;hidden\"/></path><path d=\"M4.5 15L10 9.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.257;0.307;0.379;0.379;1\" values=\"0 2;0 2;1.05 2;.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.257;0.307;0.379;0.379;1\" values=\"0;0;0;-1;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.257;0.379\" values=\"hidden;visible;hidden\"/></path></svg>"},"settings-ratchet":{"icon":"settings","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.133;0.2;0.253;0.34;0.407;0.46;0.547;0.613;0.667;1\" values=\"0 7.5 7.5;0 7.5 7.5;-5 7.5 7.5;66 7.5 7.5;60 7.5 7.5;55 7.5 7.5;126 7.5 7.5;120 7.5 7.5;115 7.5 7.5;186 7.5 7.5;180 7.5 7.5;180 7.5 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M7.5 1.5L8 1.5C8.276 1.5 8.5 1.724 8.5 2L8.5 3.5C9.248 3.636 9.942 3.983 10.5 4.5L12 3.5C12.456 4.098 12.795 4.777 13 5.5L11.5 6.5C11.669 7.156 11.669 7.844 11.5 8.5L13 9.5C12.795 10.223 12.456 10.902 12 11.5L10.5 10.5C9.942 11.017 9.248 11.364 8.5 11.5L8.5 13C8.5 13.276 8.276 13.5 8 13.5L7 13.5C6.724 13.5 6.5 13.276 6.5 13L6.5 11.5C5.752 11.364 5.058 11.017 4.5 10.5L3 11.5C2.544 10.902 2.205 10.223 2 9.5L3.5 8.5C3.331 7.844 3.331 7.156 3.5 6.5L2 5.5C2.205 4.777 2.544 4.098 3 3.5L4.5 4.5C5.058 3.983 5.752 3.636 6.5 3.5L6.5 2C6.5 1.724 6.724 1.5 7 1.5L7.5 1.5Z\"></path></g><circle cx=\"7.5\" cy=\"7.5\" r=\"2\"><animate attributeName=\"r\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.133;0.18;0.253;0.34;0.387;0.46;0.547;0.593;0.667;1\" values=\"2;2;1.65;2;2;1.65;2;2;1.65;2;2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1\"/></circle></svg>"},"shield-raise":{"icon":"shield","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7.5 1.5C9 3 10.5 3.5 12.5 3.5V8.5C12.5 11.5 10 13.5 7.5 14.5\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.25;0.254;0.304;0.607;1\" values=\"1.05 2;1.05 2;.05 2;0 2;0 2;1.05 2;1.05 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.25;0.254;0.304;0.607;1\" values=\"0;0;-1;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.25;0.304\" values=\"visible;hidden;visible\"/></path><path d=\"M7.5 1.5C6 3 4.5 3.5 2.5 3.5L2.5 8.5C2.5 11.5 5 13.5 7.5 14.5\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.25;0.254;0.304;0.607;1\" values=\"1.05 2;1.05 2;.05 2;0 2;0 2;1.05 2;1.05 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.25;0.254;0.304;0.607;1\" values=\"0;0;-1;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.25;0.304\" values=\"visible;hidden;visible\"/></path></svg>"},"sidebar-collapse-slide":{"icon":"sidebar-collapse","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2.5L12 2.5C12.828 2.5 13.5 3.172 13.5 4L13.5 12C13.5 12.828 12.828 13.5 12 13.5L4 13.5C3.172 13.5 2.5 12.828 2.5 12L2.5 4C2.5 3.172 3.172 2.5 4 2.5L8 2.5Z\"></path><path d=\"M6.5 2.5L6.5 13.5\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.253;0.5;0.673;0.74;1\" values=\"M6.5 2.5L6.5 13.5;M6.5 2.5L6.5 13.5;M2.5 4L2.5 12;M2.5 4L2.5 12;M7.1 2.5L7.1 13.5;M6.5 2.5L6.5 13.5;M6.5 2.5L6.5 13.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M10.5 5.5L8.5 7.5L10.5 9.5\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.253;0.3;0.4;0.5;0.673;0.713;0.82;1\" values=\"M10.5 5.5L8.5 7.5L10.5 9.5;M10.5 5.5L8.5 7.5L10.5 9.5;M6.9 5.5L4.9 7.5L6.9 9.5;M6.9 5.5L4.9 7.5L6.9 9.5;M6 5.5L8 7.5L6 9.5;M6 5.5L8 7.5L6 9.5;M9.2 5.5L11.2 7.5L9.2 9.5;M9.2 5.5L11.2 7.5L9.2 9.5;M10.5 5.5L8.5 7.5L10.5 9.5;M10.5 5.5L8.5 7.5L10.5 9.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path></svg>"},"sidebar-expand-open":{"icon":"sidebar-expand","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2.5L12 2.5C12.828 2.5 13.5 3.172 13.5 4L13.5 12C13.5 12.828 12.828 13.5 12 13.5L4 13.5C3.172 13.5 2.5 12.828 2.5 12L2.5 4C2.5 3.172 3.172 2.5 4 2.5L8 2.5Z\"></path><path d=\"M6.5 2.5L6.5 13.5\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.22;0.34;0.527;0.593;1\" values=\"M6.5 2.5L6.5 13.5;M6.5 2.5L6.5 13.5;M2.5 4L2.5 12;M2.5 4L2.5 12;M7.2 2.5L7.2 13.5;M6.5 2.5L6.5 13.5;M6.5 2.5L6.5 13.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M9.5 5.5L11.5 7.5L9.5 9.5\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.22;0.28;0.333;0.413;0.5;0.567;0.62;1\" values=\"M9.5 5.5L11.5 7.5L9.5 9.5;M9.5 5.5L11.5 7.5L9.5 9.5;M7.4 5.5L9.4 7.5L7.4 9.5;M7.4 5.5L9.4 7.5L7.4 9.5;M6.6 5.5L8.6 7.5L6.6 9.5;M10.2 5.5L12.2 7.5L10.2 9.5;M10.2 5.5L12.2 7.5L10.2 9.5;M9.3 5.5L11.3 7.5L9.3 9.5;M9.5 5.5L11.5 7.5L9.5 9.5;M9.5 5.5L11.5 7.5L9.5 9.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.37 0 .63 1;.15 .75 .25 1;0 0 1 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M4 5.5L5 5.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.433;0.5;0.75;0.803;0.804;1\" values=\"0 2;0 2;1.05 2;1.05 2;.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.433;0.5;0.75;0.803;0.804;1\" values=\"0;0;0;0;-1;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.433;0.803\" values=\"hidden;visible;hidden\"/></path><path d=\"M4 7.5L5 7.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.467;0.533;0.777;0.83;0.83;1\" values=\"0 2;0 2;1.05 2;1.05 2;.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.467;0.533;0.777;0.83;0.83;1\" values=\"0;0;0;0;-1;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.467;0.83\" values=\"hidden;visible;hidden\"/></path><path d=\"M4 9.5L5 9.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.5;0.567;0.803;0.857;0.857;1\" values=\"0 2;0 2;1.05 2;1.05 2;.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.5;0.567;0.803;0.857;0.857;1\" values=\"0;0;0;0;-1;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.5;0.857\" values=\"hidden;visible;hidden\"/></path></svg>"},"sidebar-right-collapse-close":{"icon":"sidebar-right-collapse","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2.5L12 2.5C12.828 2.5 13.5 3.172 13.5 4L13.5 12C13.5 12.828 12.828 13.5 12 13.5L4 13.5C3.172 13.5 2.5 12.828 2.5 12L2.5 4C2.5 3.172 3.172 2.5 4 2.5L8 2.5Z\"></path><clipPath id=\"w7dSbc\"><rect y=\"0\" width=\"16\" height=\"16\" x=\"10\"><animate attributeName=\"x\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.283;0.45;0.683;0.827;0.88;1\" values=\"10;10;14;14;9.7;10;10\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1\"/></rect></clipPath><g clip-path=\"url(#w7dSbc)\"><path d=\"M11 5.5L12 5.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.083;0.15;0.45;0.453;1\" values=\"0 2;0 2;1.05 2;1.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.083;0.15;0.45;0.453;1\" values=\"0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.083;0.453\" values=\"hidden;visible;hidden\"/></path><path d=\"M11 7.5L12 7.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.11;0.177;0.45;0.453;1\" values=\"0 2;0 2;1.05 2;1.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.11;0.177;0.45;0.453;1\" values=\"0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.11;0.453\" values=\"hidden;visible;hidden\"/></path><path d=\"M11 9.5L12 9.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.137;0.203;0.45;0.453;1\" values=\"0 2;0 2;1.05 2;1.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.137;0.203;0.45;0.453;1\" values=\"0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.137;0.453\" values=\"hidden;visible;hidden\"/></path></g><path d=\"M9.5 2.5L9.5 13.5\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.283;0.45;0.683;0.827;0.88;1\" values=\"M9.5 2.5L9.5 13.5;M9.5 2.5L9.5 13.5;M13.5 4L13.5 12;M13.5 4L13.5 12;M9.2 2.5L9.2 13.5;M9.5 2.5L9.5 13.5;M9.5 2.5L9.5 13.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1\"/></path><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.193;0.233;0.28;0.483;0.683;0.833;0.887;1\" values=\"0 0;0 0;.6 0;0 0;2 0;2 0;-.2 0;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M5.5 5.5L7.5 7.5L5.5 9.5\"></path></g></svg>"},"sidebar-right-expand-open":{"icon":"sidebar-right-expand","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2.5L12 2.5C12.828 2.5 13.5 3.172 13.5 4L13.5 12C13.5 12.828 12.828 13.5 12 13.5L4 13.5C3.172 13.5 2.5 12.828 2.5 12L2.5 4C2.5 3.172 3.172 2.5 4 2.5L8 2.5Z\"></path><clipPath id=\"w7dSbe\"><rect x=\"2.5\" y=\"2.5\" width=\"10.6\" height=\"11\"/></clipPath><g clip-path=\"url(#w7dSbe)\"><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.093;0.2;0.34;0.5;0.56;1\" values=\"0 0;0 0;4 0;4 0;-.6 0;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M11 5.5L12 5.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.297;0.3;0.733;0.793;1\" values=\"0 2;0 2;1.05 2;1.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;0 0 1 1;.6 0 .9 .4;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.297;0.3;0.733;0.793;1\" values=\"0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;0 0 1 1;.6 0 .9 .4;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.297;0.793\" values=\"hidden;visible;hidden\"/></path><path d=\"M11 7.5L12 7.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.297;0.3;0.76;0.82;1\" values=\"0 2;0 2;1.05 2;1.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;0 0 1 1;.6 0 .9 .4;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.297;0.3;0.76;0.82;1\" values=\"0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;0 0 1 1;.6 0 .9 .4;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.297;0.82\" values=\"hidden;visible;hidden\"/></path><path d=\"M11 9.5L12 9.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.297;0.3;0.787;0.847;1\" values=\"0 2;0 2;1.05 2;1.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;0 0 1 1;.6 0 .9 .4;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.297;0.3;0.787;0.847;1\" values=\"0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;0 0 1 1;0 0 1 1;.6 0 .9 .4;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.297;0.847\" values=\"hidden;visible;hidden\"/></path></g></g><path d=\"M9.5 2.5L9.5 13.5\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.093;0.2;0.34;0.5;0.56;1\" values=\"M9.5 2.5L9.5 13.5;M9.5 2.5L9.5 13.5;M13.5 4L13.5 12;M13.5 4L13.5 12;M8.9 2.5L8.9 13.5;M9.5 2.5L9.5 13.5;M9.5 2.5L9.5 13.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.283;0.333;0.38;0.473;1\" values=\"0 0;0 0;.6 0;-.9 0;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M6.5 5.5L4.5 7.5L6.5 9.5\"></path></g></svg>"},"sort-swap":{"icon":"sort","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.5 12.5L4.5 2.5\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.15;0.268;0.271;0.471;0.536;1\" values=\"M4.5 12.5L4.5 2.5;M4.5 12.5L4.5 2.5;M4.5 12.5L4.5 3.2;M4.5 -1L4.5 -8;M4.5 28L4.5 19;M4.5 12.5L4.5 1.9;M4.5 12.5L4.5 2.5;M4.5 12.5L4.5 2.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M1.5 5.5L4.5 2.5L7.5 5.5\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.15;0.268;0.271;0.471;0.536;1\" values=\"M1.5 5.5L4.5 2.5L7.5 5.5;M1.5 5.5L4.5 2.5L7.5 5.5;M1.5 6.2L4.5 3.2L7.5 6.2;M1.5 -5L4.5 -8L7.5 -5;M1.5 22L4.5 19L7.5 22;M1.5 4.9L4.5 1.9L7.5 4.9;M1.5 5.5L4.5 2.5L7.5 5.5;M1.5 5.5L4.5 2.5L7.5 5.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M10.5 2.5L10.5 12.5\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.25;0.311;0.429;0.432;0.632;0.696;1\" values=\"M10.5 2.5L10.5 12.5;M10.5 2.5L10.5 12.5;M10.5 2.5L10.5 11.8;M10.5 16L10.5 23;M10.5 -13L10.5 -4;M10.5 2.5L10.5 13.1;M10.5 2.5L10.5 12.5;M10.5 2.5L10.5 12.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M7.5 9.5L10.5 12.5L13.5 9.5\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.25;0.311;0.429;0.432;0.632;0.696;1\" values=\"M7.5 9.5L10.5 12.5L13.5 9.5;M7.5 9.5L10.5 12.5L13.5 9.5;M7.5 8.8L10.5 11.8L13.5 8.8;M7.5 20L10.5 23L13.5 20;M7.5 -7L10.5 -4L13.5 -7;M7.5 10.1L10.5 13.1L13.5 10.1;M7.5 9.5L10.5 12.5L13.5 9.5;M7.5 9.5L10.5 12.5L13.5 9.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"},"sparkles-spark":{"icon":"sparkles","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5.5C6 8 7 9 9.5 9.5C7 10 6 11 5.5 13.5C5 11 4 10 1.5 9.5C4 9 5 8 5.5 5.5Z\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.2;0.236;0.307;0.536;0.564;0.621;1\" values=\"M5.5 5.5C6 8 7 9 9.5 9.5C7 10 6 11 5.5 13.5C5 11 4 10 1.5 9.5C4 9 5 8 5.5 5.5Z;M5.5 5.5C6 8 7 9 9.5 9.5C7 10 6 11 5.5 13.5C5 11 4 10 1.5 9.5C4 9 5 8 5.5 5.5Z;M4.959 6.957C5.663 8.341 6.493 8.88 8.043 8.959C6.659 9.663 6.12 10.493 6.041 12.043C5.337 10.659 4.507 10.12 2.957 10.041C4.341 9.337 4.88 8.507 4.959 6.957Z;M6.002 4.726C5.793 8.626 6.416 9.395 10.274 10.002C6.374 9.793 5.605 10.416 4.998 14.274C5.207 10.374 4.584 9.605 .726 8.998C4.626 9.207 5.395 8.584 6.002 4.726Z;M5.5 5.5C6 8 7 9 9.5 9.5C7 10 6 11 5.5 13.5C5 11 4 10 1.5 9.5C4 9 5 8 5.5 5.5Z;M5.5 5.5C6 8 7 9 9.5 9.5C7 10 6 11 5.5 13.5C5 11 4 10 1.5 9.5C4 9 5 8 5.5 5.5Z;M5.5 5C5.8 8.4 6.6 9.2 10 9.5C6.6 9.8 5.8 10.6 5.5 14C5.2 10.6 4.4 9.8 1 9.5C4.4 9.2 5.2 8.4 5.5 5Z;M5.5 5.5C6 8 7 9 9.5 9.5C7 10 6 11 5.5 13.5C5 11 4 10 1.5 9.5C4 9 5 8 5.5 5.5Z;M5.5 5.5C6 8 7 9 9.5 9.5C7 10 6 11 5.5 13.5C5 11 4 10 1.5 9.5C4 9 5 8 5.5 5.5Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M11.5 1.5C12 3 13 4 14.5 4.5C13 5 12 6 11.5 7.5C11 6 10 5 8.5 4.5C10 4 11 3 11.5 1.5Z\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.171;0.236;0.321;0.386;1\" values=\"M11.5 1.5C12 3 13 4 14.5 4.5C13 5 12 6 11.5 7.5C11 6 10 5 8.5 4.5C10 4 11 3 11.5 1.5Z;M11.5 1.5C12 3 13 4 14.5 4.5C13 5 12 6 11.5 7.5C11 6 10 5 8.5 4.5C10 4 11 3 11.5 1.5Z;M11.5 4.35C11.525 4.425 11.575 4.475 11.65 4.5C11.575 4.525 11.525 4.575 11.5 4.65C11.475 4.575 11.425 4.525 11.35 4.5C11.425 4.475 11.475 4.425 11.5 4.35Z;M8 7.35C8.025 7.425 8.075 7.475 8.15 7.5C8.075 7.525 8.025 7.575 8 7.65C7.975 7.575 7.925 7.525 7.85 7.5C7.925 7.475 7.975 7.425 8 7.35Z;M11.5 .75C11.813 3.563 12.438 4.188 15.25 4.5C12.438 4.813 11.813 5.438 11.5 8.25C11.188 5.438 10.563 4.813 7.75 4.5C10.563 4.188 11.188 3.563 11.5 .75Z;M11.5 1.5C12 3 13 4 14.5 4.5C13 5 12 6 11.5 7.5C11 6 10 5 8.5 4.5C10 4 11 3 11.5 1.5Z;M11.5 1.5C12 3 13 4 14.5 4.5C13 5 12 6 11.5 7.5C11 6 10 5 8.5 4.5C10 4 11 3 11.5 1.5Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.171;0.239\" values=\"visible;hidden;visible\"/></path></svg>"},"squirrel-alert":{"icon":"squirrel","duration":3.2,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M11.5 2.5L12.528 4.556C13.684 4.806 14.507 5.832 14.5 7.014C14.493 8.197 13.659 9.213 12.5 9.449L12.5 9.5C12.5 10.052 12.052 10.5 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.5 10.5C2.5 8 4.5 7.5 4.5 5C4.5 5.828 3.828 6.5 3 6.5C2.172 6.5 1.5 5.828 1.5 5C1.5 3.067 3.067 1.5 5 1.5C6.933 1.5 8.5 3.067 8.5 5C8.5 8 5.5 9 5.5 11.5C5.5 9.111 7.19 7.056 9.533 6.594C9.701 5.571 10.484 4.758 11.5 4.551L11.5 2.5Z\"><animate attributeName=\"d\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.081;0.094;0.125;0.131;0.181;0.238;0.25;0.281;0.294;0.313;0.344;0.35;0.375;0.406;0.437;0.581;0.606;0.65;0.656;0.706;0.719;0.763;0.819;0.869;1\" values=\"M11.5 2.5L12.528 4.556C13.684 4.806 14.507 5.832 14.5 7.014C14.493 8.197 13.659 9.213 12.5 9.449L12.5 9.5C12.5 10.052 12.052 10.5 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.5 10.5C2.5 8 4.5 7.5 4.5 5C4.5 5.828 3.828 6.5 3 6.5C2.172 6.5 1.5 5.828 1.5 5C1.5 3.067 3.067 1.5 5 1.5C6.933 1.5 8.5 3.067 8.5 5C8.5 8 5.5 9 5.5 11.5C5.5 9.111 7.19 7.056 9.533 6.594C9.701 5.571 10.484 4.758 11.5 4.551L11.5 2.5Z;M11.5 2.5L12.528 4.556C13.684 4.806 14.507 5.832 14.5 7.014C14.493 8.197 13.659 9.213 12.5 9.449L12.5 9.5C12.5 10.052 12.052 10.5 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.5 10.5C2.5 8 4.5 7.5 4.5 5C4.5 5.828 3.828 6.5 3 6.5C2.172 6.5 1.5 5.828 1.5 5C1.5 3.067 3.067 1.5 5 1.5C6.933 1.5 8.5 3.067 8.5 5C8.5 8 5.5 9 5.5 11.5C5.5 9.111 7.19 7.056 9.533 6.594C9.701 5.571 10.484 4.758 11.5 4.551L11.5 2.5Z;M11.5 2.5L12.528 4.556C13.684 4.806 14.507 5.832 14.5 7.014C14.493 8.197 13.659 9.213 12.5 9.449L12.5 9.5C12.5 10.052 12.052 10.5 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.492 10.509C2.434 8.025 4.415 7.491 4.292 4.988C4.339 5.817 3.701 6.505 2.873 6.525C2.045 6.544 1.34 5.895 1.293 5.077C1.161 3.169 2.596 1.553 4.527 1.466C6.458 1.379 8.156 2.902 8.29 4.869C8.433 7.926 5.463 8.982 5.499 11.498C5.5 9.111 7.19 7.056 9.533 6.594C9.701 5.571 10.484 4.758 11.5 4.551L11.5 2.5Z;M10.553 2.496L11.868 4.381C13.048 4.461 14.011 5.357 14.175 6.528C14.34 7.699 13.662 8.825 12.549 9.227L12.527 9.412C12.515 10.03 12.063 10.492 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.458 10.544C2.171 8.139 4.072 7.473 3.45 5.004C3.686 5.816 3.189 6.557 2.366 6.654C1.544 6.75 .712 6.209 .483 5.451C-.162 3.71 .729 1.979 2.612 1.544C4.496 1.109 6.709 2.371 7.405 4.407C8.15 7.638 5.312 8.913 5.497 11.49C5.5 9.111 7.19 7.056 9.481 6.627C9.407 5.697 9.875 4.878 10.85 4.526L10.553 2.496Z;M10.477 2.502L11.814 4.372C12.995 4.438 13.968 5.322 14.146 6.491C14.324 7.66 13.66 8.794 12.552 9.209L12.528 9.405C12.516 10.028 12.064 10.492 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.46 10.541C2.19 8.131 4.097 7.473 3.511 4.999C3.733 5.814 3.225 6.552 2.402 6.643C1.579 6.734 .756 6.184 .54 5.421C-.069 3.664 .861 1.937 2.75 1.527C4.639 1.117 6.816 2.402 7.471 4.437C8.171 7.658 5.323 8.918 5.497 11.491C5.5 9.111 7.19 7.056 9.477 6.629C9.384 5.708 9.827 4.891 10.798 4.528L10.477 2.502Z;M10.477 2.502L11.814 4.372C12.995 4.438 13.968 5.322 14.146 6.491C14.324 7.66 13.66 8.794 12.552 9.209L12.528 9.405C12.516 10.028 12.064 10.492 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.53 10.471C2.734 7.92 4.794 7.542 5.222 5.089C5.059 5.899 4.273 6.504 3.447 6.437C2.622 6.37 2.072 5.626 2.238 4.779C2.708 2.814 4.721 1.483 6.63 1.786C8.539 2.088 9.646 3.744 9.2 5.503C8.724 8.267 5.627 9.067 5.502 11.507C5.5 9.111 7.19 7.056 9.477 6.629C9.384 5.708 9.827 4.891 10.798 4.528L10.477 2.502Z;M10.477 2.502L11.814 4.372C12.995 4.438 13.968 5.322 14.146 6.491C14.324 7.66 13.66 8.794 12.552 9.209L12.528 9.405C12.516 10.028 12.064 10.492 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.467 10.533C2.246 8.105 4.171 7.476 3.692 4.989C3.874 5.809 3.335 6.538 2.511 6.612C1.686 6.686 .889 6.112 .712 5.334C.21 3.533 1.258 1.822 3.162 1.486C5.065 1.15 7.134 2.501 7.665 4.529C8.233 7.719 5.356 8.932 5.497 11.492C5.5 9.111 7.19 7.056 9.477 6.629C9.384 5.708 9.827 4.891 10.798 4.528L10.477 2.502Z;M10.477 2.502L11.814 4.372C12.995 4.438 13.968 5.322 14.146 6.491C14.324 7.66 13.66 8.794 12.552 9.209L12.528 9.405C12.516 10.028 12.064 10.492 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.473 10.527C2.293 8.084 4.233 7.478 3.845 4.984C3.993 5.808 3.428 6.527 2.603 6.587C1.777 6.648 1.003 6.054 .858 5.264C.449 3.43 1.596 1.737 3.509 1.464C5.423 1.191 7.399 2.593 7.827 4.611C8.285 7.771 5.384 8.945 5.498 11.494C5.5 9.111 7.19 7.056 9.477 6.629C9.384 5.708 9.827 4.891 10.798 4.528L10.477 2.502Z;M11.159 2.483L12.293 4.482C13.461 4.671 14.336 5.653 14.391 6.834C14.446 8.015 13.667 9.074 12.521 9.37L12.51 9.468C12.505 10.044 12.056 10.497 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.51 10.49C2.58 7.971 4.602 7.512 4.75 5.022C4.694 5.847 3.982 6.497 3.154 6.474C2.326 6.451 1.695 5.752 1.752 4.915C1.913 2.962 3.637 1.465 5.568 1.57C7.498 1.674 8.906 3.283 8.748 5.166C8.579 8.091 5.544 9.022 5.501 11.502C5.5 9.111 7.19 7.056 9.514 6.606C9.594 5.613 10.263 4.791 11.266 4.531L11.159 2.483Z;M10.919 2.481L12.126 4.438C13.3 4.584 14.211 5.532 14.309 6.71C14.408 7.889 13.667 8.975 12.534 9.314L12.517 9.446C12.509 10.039 12.059 10.495 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.517 10.484C2.63 7.954 4.664 7.521 4.902 5.04C4.812 5.861 4.075 6.498 3.248 6.461C2.421 6.423 1.815 5.709 1.907 4.868C2.167 2.907 3.986 1.459 5.911 1.627C7.837 1.796 9.148 3.424 8.896 5.271C8.626 8.147 5.571 9.036 5.501 11.504C5.5 9.111 7.19 7.056 9.501 6.614C9.519 5.645 10.108 4.821 11.102 4.524L10.919 2.481Z;M10.477 2.502L11.814 4.372C12.995 4.438 13.968 5.322 14.146 6.491C14.324 7.66 13.66 8.794 12.552 9.209L12.528 9.405C12.516 10.028 12.064 10.492 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.508 10.492C2.562 7.977 4.579 7.509 4.694 5.017C4.65 5.842 3.947 6.498 3.119 6.48C2.291 6.462 1.651 5.769 1.695 4.933C1.82 2.984 3.509 1.47 5.44 1.551C7.371 1.632 8.815 3.233 8.692 5.128C8.561 8.07 5.534 9.017 5.501 11.502C5.5 9.111 7.19 7.056 9.477 6.629C9.384 5.708 9.827 4.891 10.798 4.528L10.477 2.502Z;M11.159 2.483L12.293 4.482C13.461 4.671 14.336 5.653 14.391 6.834C14.446 8.015 13.667 9.074 12.521 9.37L12.51 9.468C12.505 10.044 12.056 10.497 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.485 10.515C2.381 8.047 4.347 7.486 4.124 4.983C4.209 5.811 3.598 6.512 2.771 6.547C1.944 6.581 1.212 5.953 1.128 5.144C.891 3.26 2.218 1.61 4.144 1.453C6.071 1.297 7.874 2.778 8.118 4.769C8.378 7.867 5.433 8.968 5.499 11.496C5.5 9.111 7.19 7.056 9.514 6.606C9.594 5.613 10.263 4.791 11.266 4.531L11.159 2.483Z;M11.088 2.481L12.244 4.468C13.414 4.645 14.3 5.617 14.367 6.797C14.435 7.978 13.667 9.045 12.525 9.353L12.512 9.462C12.507 10.042 12.057 10.497 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.484 10.517C2.372 8.05 4.336 7.485 4.096 4.983C4.187 5.811 3.581 6.513 2.754 6.55C1.927 6.588 1.191 5.962 1.101 5.156C.846 3.276 2.155 1.621 4.081 1.453C6.007 1.284 7.827 2.759 8.089 4.752C8.369 7.857 5.428 8.965 5.499 11.496C5.5 9.111 7.19 7.056 9.51 6.608C9.572 5.623 10.217 4.799 11.218 4.528L11.088 2.481Z;M10.477 2.502L11.814 4.372C12.995 4.438 13.968 5.322 14.146 6.491C14.324 7.66 13.66 8.794 12.552 9.209L12.528 9.405C12.516 10.028 12.064 10.492 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.49 10.51C2.425 8.029 4.404 7.49 4.265 4.987C4.318 5.816 3.684 6.506 2.856 6.528C2.029 6.55 1.319 5.904 1.266 5.088C1.117 3.183 2.534 1.561 4.465 1.463C6.395 1.364 8.111 2.881 8.262 4.853C8.424 7.916 5.458 8.98 5.499 11.498C5.5 9.111 7.19 7.056 9.477 6.629C9.384 5.708 9.827 4.891 10.798 4.528L10.477 2.502Z;M11.159 2.483L12.293 4.482C13.461 4.671 14.336 5.653 14.391 6.834C14.446 8.015 13.667 9.074 12.521 9.37L12.51 9.468C12.505 10.044 12.056 10.497 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.5 10.5C2.5 8 4.5 7.5 4.5 5C4.5 5.828 3.828 6.5 3 6.5C2.172 6.5 1.5 5.828 1.5 5C1.5 3.067 3.067 1.5 5 1.5C6.933 1.5 8.5 3.067 8.5 5C8.5 8 5.5 9 5.5 11.5C5.5 9.111 7.19 7.056 9.514 6.606C9.594 5.613 10.263 4.791 11.266 4.531L11.159 2.483Z;M10.477 2.502L11.814 4.372C12.995 4.438 13.968 5.322 14.146 6.491C14.324 7.66 13.66 8.794 12.552 9.209L12.528 9.405C12.516 10.028 12.064 10.492 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.5 10.5C2.5 8 4.5 7.5 4.5 5C4.5 5.828 3.828 6.5 3 6.5C2.172 6.5 1.5 5.828 1.5 5C1.5 3.067 3.067 1.5 5 1.5C6.933 1.5 8.5 3.067 8.5 5C8.5 8 5.5 9 5.5 11.5C5.5 9.111 7.19 7.056 9.477 6.629C9.384 5.708 9.827 4.891 10.798 4.528L10.477 2.502Z;M10.477 2.502L11.814 4.372C12.995 4.438 13.968 5.322 14.146 6.491C14.324 7.66 13.66 8.794 12.552 9.209L12.528 9.405C12.516 10.028 12.064 10.492 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.5 10.5C2.5 8 4.5 7.5 4.5 5C4.5 5.828 3.828 6.5 3 6.5C2.172 6.5 1.5 5.828 1.5 5C1.5 3.067 3.067 1.5 5 1.5C6.933 1.5 8.5 3.067 8.5 5C8.5 8 5.5 9 5.5 11.5C5.5 9.111 7.19 7.056 9.477 6.629C9.384 5.708 9.827 4.891 10.798 4.528L10.477 2.502Z;M10.801 2.484L12.043 4.418C13.219 4.543 14.148 5.475 14.267 6.651C14.387 7.828 13.667 8.927 12.539 9.286L12.52 9.435C12.511 10.036 12.06 10.494 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.5 10.5C2.5 8 4.5 7.5 4.5 5C4.5 5.828 3.828 6.5 3 6.5C2.172 6.5 1.5 5.828 1.5 5C1.5 3.067 3.067 1.5 5 1.5C6.933 1.5 8.5 3.067 8.5 5C8.5 8 5.5 9 5.5 11.5C5.5 9.111 7.19 7.056 9.494 6.618C9.483 5.662 10.033 4.838 11.021 4.523L10.801 2.484Z;M11.702 2.519L12.666 4.606C13.813 4.892 14.604 5.943 14.56 7.124C14.516 8.306 13.651 9.296 12.485 9.495L12.494 9.519C12.497 10.057 12.05 10.502 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.458 10.544C2.171 8.139 4.072 7.473 3.45 5.004C3.686 5.816 3.189 6.557 2.366 6.654C1.544 6.75 .712 6.209 .483 5.451C-.162 3.71 .729 1.979 2.612 1.544C4.496 1.109 6.709 2.371 7.405 4.407C8.15 7.638 5.312 8.913 5.497 11.49C5.5 9.111 7.19 7.056 9.544 6.587C9.765 5.547 10.616 4.744 11.638 4.569L11.702 2.519Z;M11.727 2.521L12.682 4.612C13.829 4.902 14.615 5.956 14.567 7.137C14.519 8.319 13.65 9.306 12.483 9.501L12.493 9.521C12.496 10.057 12.049 10.502 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.46 10.541C2.19 8.131 4.097 7.473 3.511 4.999C3.733 5.814 3.225 6.552 2.402 6.643C1.579 6.734 .756 6.184 .54 5.421C-.069 3.664 .861 1.937 2.75 1.527C4.639 1.117 6.816 2.402 7.471 4.437C8.171 7.658 5.323 8.918 5.497 11.491C5.5 9.111 7.19 7.056 9.546 6.586C9.773 5.545 10.632 4.743 11.655 4.571L11.727 2.521Z;M11.524 2.502L12.544 4.562C13.699 4.816 14.518 5.845 14.507 7.027C14.496 8.21 13.658 9.223 12.498 9.454L12.499 9.502C12.5 10.053 12.052 10.5 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.53 10.471C2.734 7.92 4.794 7.542 5.222 5.089C5.059 5.899 4.273 6.504 3.447 6.437C2.622 6.37 2.072 5.626 2.238 4.779C2.708 2.814 4.721 1.483 6.63 1.786C8.539 2.088 9.646 3.744 9.2 5.503C8.724 8.267 5.627 9.067 5.502 11.507C5.5 9.111 7.19 7.056 9.534 6.593C9.708 5.568 10.499 4.756 11.516 4.553L11.524 2.502Z;M11.5 2.5L12.528 4.556C13.684 4.806 14.507 5.832 14.5 7.014C14.493 8.197 13.659 9.213 12.5 9.449L12.5 9.5C12.5 10.052 12.052 10.5 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.523 10.477C2.681 7.937 4.728 7.531 5.061 5.063C4.934 5.879 4.173 6.5 3.347 6.448C2.52 6.396 1.942 5.667 2.071 4.822C2.434 2.857 4.35 1.464 6.269 1.699C8.187 1.934 9.397 3.579 9.048 5.384C8.675 8.206 5.599 9.051 5.502 11.505C5.5 9.111 7.19 7.056 9.533 6.594C9.701 5.571 10.484 4.758 11.5 4.551L11.5 2.5Z;M11.5 2.5L12.528 4.556C13.684 4.806 14.507 5.832 14.5 7.014C14.493 8.197 13.659 9.213 12.5 9.449L12.5 9.5C12.5 10.052 12.052 10.5 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.477 10.523C2.321 8.072 4.27 7.48 3.934 4.982C4.062 5.808 3.483 6.522 2.656 6.574C1.83 6.626 1.069 6.02 .944 5.224C.59 3.373 1.794 1.692 3.713 1.456C5.632 1.221 7.552 2.65 7.921 4.66C8.315 7.801 5.4 8.952 5.498 11.495C5.5 9.111 7.19 7.056 9.533 6.594C9.701 5.571 10.484 4.758 11.5 4.551L11.5 2.5Z;M11.5 2.5L12.528 4.556C13.684 4.806 14.507 5.832 14.5 7.014C14.493 8.197 13.659 9.213 12.5 9.449L12.5 9.5C12.5 10.052 12.052 10.5 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.51 10.49C2.578 7.972 4.598 7.512 4.742 5.021C4.687 5.846 3.976 6.497 3.149 6.475C2.321 6.453 1.688 5.755 1.743 4.918C1.899 2.965 3.618 1.466 5.548 1.567C7.479 1.668 8.892 3.276 8.739 5.16C8.576 8.088 5.543 9.022 5.501 11.502C5.5 9.111 7.19 7.056 9.533 6.594C9.701 5.571 10.484 4.758 11.5 4.551L11.5 2.5Z;M11.5 2.5L12.528 4.556C13.684 4.806 14.507 5.832 14.5 7.014C14.493 8.197 13.659 9.213 12.5 9.449L12.5 9.5C12.5 10.052 12.052 10.5 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.5 10.5C2.5 8 4.5 7.5 4.5 5C4.5 5.828 3.828 6.5 3 6.5C2.172 6.5 1.5 5.828 1.5 5C1.5 3.067 3.067 1.5 5 1.5C6.933 1.5 8.5 3.067 8.5 5C8.5 8 5.5 9 5.5 11.5C5.5 9.111 7.19 7.056 9.533 6.594C9.701 5.571 10.484 4.758 11.5 4.551L11.5 2.5Z;M11.5 2.5L12.528 4.556C13.684 4.806 14.507 5.832 14.5 7.014C14.493 8.197 13.659 9.213 12.5 9.449L12.5 9.5C12.5 10.052 12.052 10.5 11.5 10.5L11.5 14.5L5 14.5C3.619 14.5 2.5 13.381 2.5 12L2.5 10.5C2.5 8 4.5 7.5 4.5 5C4.5 5.828 3.828 6.5 3 6.5C2.172 6.5 1.5 5.828 1.5 5C1.5 3.067 3.067 1.5 5 1.5C6.933 1.5 8.5 3.067 8.5 5C8.5 8 5.5 9 5.5 11.5C5.5 9.111 7.19 7.056 9.533 6.594C9.701 5.571 10.484 4.758 11.5 4.551L11.5 2.5Z\" calcMode=\"spline\" keySplines=\".37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M10.5 14.5L12.5 14.5\"></path><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.094;0.131;0.25;0.281;0.313;0.344;0.375;0.406;0.437;0.581;0.656;0.719;1\" values=\"0 11 9;0 11 9;-9 11 9;-9 11 9;-3 11 9;-9 11 9;-3 11 9;-9 11 9;-3 11 9;-9 11 9;-9 11 9;2 11 9;0 11 9;0 11 9\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M11.75 6.5C11.75 6.086 12.086 5.75 12.5 5.75C12.914 5.75 13.25 6.086 13.25 6.5C13.25 6.914 12.914 7.25 12.5 7.25C12.086 7.25 11.75 6.914 11.75 6.5Z\"><animate attributeName=\"d\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.475;0.494;0.519;0.544;1\" values=\"M11.75 6.5C11.75 6.086 12.086 5.75 12.5 5.75C12.914 5.75 13.25 6.086 13.25 6.5C13.25 6.914 12.914 7.25 12.5 7.25C12.086 7.25 11.75 6.914 11.75 6.5Z;M11.75 6.5C11.75 6.086 12.086 5.75 12.5 5.75C12.914 5.75 13.25 6.086 13.25 6.5C13.25 6.914 12.914 7.25 12.5 7.25C12.086 7.25 11.75 6.914 11.75 6.5Z;M11.75 6.5C11.75 6.45 12.086 6.41 12.5 6.41C12.914 6.41 13.25 6.45 13.25 6.5C13.25 6.55 12.914 6.59 12.5 6.59C12.086 6.59 11.75 6.55 11.75 6.5Z;M11.75 6.5C11.75 6.45 12.086 6.41 12.5 6.41C12.914 6.41 13.25 6.45 13.25 6.5C13.25 6.55 12.914 6.59 12.5 6.59C12.086 6.59 11.75 6.55 11.75 6.5Z;M11.75 6.5C11.75 6.086 12.086 5.75 12.5 5.75C12.914 5.75 13.25 6.086 13.25 6.5C13.25 6.914 12.914 7.25 12.5 7.25C12.086 7.25 11.75 6.914 11.75 6.5Z;M11.75 6.5C11.75 6.086 12.086 5.75 12.5 5.75C12.914 5.75 13.25 6.086 13.25 6.5C13.25 6.914 12.914 7.25 12.5 7.25C12.086 7.25 11.75 6.914 11.75 6.5Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/></path></g></svg>"},"stop-brake":{"icon":"stop","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7.5 2.5L11 2.5C11.828 2.5 12.5 3.172 12.5 4L12.5 11C12.5 11.828 11.828 12.5 11 12.5L4 12.5C3.172 12.5 2.5 11.828 2.5 11L2.5 4C2.5 3.172 3.172 2.5 4 2.5L7.5 2.5Z\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.164;0.3;0.304;0.45;0.521;0.586;0.643;1\" values=\"M7.5 2.5L11 2.5C11.828 2.5 12.5 3.172 12.5 4L12.5 11C12.5 11.828 11.828 12.5 11 12.5L4 12.5C3.172 12.5 2.5 11.828 2.5 11L2.5 4C2.5 3.172 3.172 2.5 4 2.5L7.5 2.5Z;M7.5 2.5L11 2.5C11.828 2.5 12.5 3.172 12.5 4L12.5 11C12.5 11.828 11.828 12.5 11 12.5L4 12.5C3.172 12.5 2.5 11.828 2.5 11L2.5 4C2.5 3.172 3.172 2.5 4 2.5L7.5 2.5Z;M6 2.5L9.5 2.5C10.328 2.5 11.067 3.172 11.15 4L11.85 11C11.933 11.828 11.328 12.5 10.5 12.5L3.5 12.5C2.672 12.5 1.933 11.828 1.85 11L1.15 4C1.067 3.172 1.672 2.5 2.5 2.5L6 2.5Z;M20.5 2.5L24 2.5C24.828 2.5 25.702 3.172 25.95 4L28.05 11C28.298 11.828 27.828 12.5 27 12.5L20 12.5C19.172 12.5 18.298 11.828 18.05 11L15.95 4C15.702 3.172 16.172 2.5 17 2.5L20.5 2.5Z;M-11.5 2.5L-8 2.5C-7.172 2.5 -6.298 3.172 -6.05 4L-3.95 11C-3.702 11.828 -4.172 12.5 -5 12.5L-12 12.5C-12.828 12.5 -13.702 11.828 -13.95 11L-16.05 4C-16.298 3.172 -15.828 2.5 -15 2.5L-11.5 2.5Z;M9.9 2.5L13.4 2.5C14.228 2.5 14.766 3.172 14.6 4L13.2 11C13.034 11.828 12.228 12.5 11.4 12.5L4.4 12.5C3.572 12.5 3.034 11.828 3.2 11L4.6 4C4.766 3.172 5.572 2.5 6.4 2.5L9.9 2.5Z;M6.6 2.5L10.1 2.5C10.928 2.5 11.66 3.172 11.735 4L12.365 11C12.44 11.828 11.828 12.5 11 12.5L4 12.5C3.172 12.5 2.44 11.828 2.365 11L1.735 4C1.66 3.172 2.272 2.5 3.1 2.5L6.6 2.5Z;M7.85 2.5L11.35 2.5C12.178 2.5 12.826 3.172 12.798 4L12.553 11C12.524 11.828 11.828 12.5 11 12.5L4 12.5C3.172 12.5 2.524 11.828 2.553 11L2.798 4C2.826 3.172 3.522 2.5 4.35 2.5L7.85 2.5Z;M7.5 2.5L11 2.5C11.828 2.5 12.5 3.172 12.5 4L12.5 11C12.5 11.828 11.828 12.5 11 12.5L4 12.5C3.172 12.5 2.5 11.828 2.5 11L2.5 4C2.5 3.172 3.172 2.5 4 2.5L7.5 2.5Z;M7.5 2.5L11 2.5C11.828 2.5 12.5 3.172 12.5 4L12.5 11C12.5 11.828 11.828 12.5 11 12.5L4 12.5C3.172 12.5 2.5 11.828 2.5 11L2.5 4C2.5 3.172 3.172 2.5 4 2.5L7.5 2.5Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M1.5 14.5L9.5 14.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.357;0.443;0.464;0.557;0.558;1\" values=\"0 2;0 2;1.05 2;1.05 2;.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.357;0.443;0.464;0.557;0.558;1\" values=\"0;0;0;0;-1;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.357;0.557\" values=\"hidden;visible;hidden\"/></path></svg>"},"stop-circle-latch":{"icon":"stop-circle","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 7.5C1.5 4.186 4.186 1.5 7.5 1.5C10.814 1.5 13.5 4.186 13.5 7.5C13.5 10.814 10.814 13.5 7.5 13.5C4.186 13.5 1.5 10.814 1.5 7.5Z\"></path><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.386;0.536;0.536;1\" values=\"0 7.5 7.5;0 7.5 7.5;90 7.5 7.5;0 7.5 7.5;0 7.5 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;0 0 1 1\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M7.5 5L9 5C9.552 5 10 5.448 10 6L10 9C10 9.552 9.552 10 9 10L6 10C5.448 10 5 9.552 5 9L5 6C5 5.448 5.448 5 6 5L7.5 5Z\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.15;0.186;0.536;0.579;0.643;1\" values=\"M7.5 5L9 5C9.552 5 10 5.448 10 6L10 9C10 9.552 9.552 10 9 10L6 10C5.448 10 5 9.552 5 9L5 6C5 5.448 5.448 5 6 5L7.5 5Z;M7.5 5L9 5C9.552 5 10 5.448 10 6L10 9C10 9.552 9.552 10 9 10L6 10C5.448 10 5 9.552 5 9L5 6C5 5.448 5.448 5 6 5L7.5 5Z;M7.5 6.1L8.34 6.1C8.649 6.1 8.9 6.351 8.9 6.66L8.9 8.34C8.9 8.649 8.649 8.9 8.34 8.9L6.66 8.9C6.351 8.9 6.1 8.649 6.1 8.34L6.1 6.66C6.1 6.351 6.351 6.1 6.66 6.1L7.5 6.1Z;M7.5 5.95L8.43 5.95C8.772 5.95 9.05 6.228 9.05 6.57L9.05 8.43C9.05 8.772 8.772 9.05 8.43 9.05L6.57 9.05C6.228 9.05 5.95 8.772 5.95 8.43L5.95 6.57C5.95 6.228 6.228 5.95 6.57 5.95L7.5 5.95Z;M7.5 5.95L8.43 5.95C8.772 5.95 9.05 6.228 9.05 6.57L9.05 8.43C9.05 8.772 8.772 9.05 8.43 9.05L6.57 9.05C6.228 9.05 5.95 8.772 5.95 8.43L5.95 6.57C5.95 6.228 6.228 5.95 6.57 5.95L7.5 5.95Z;M7.5 4.65L9.21 4.65C9.839 4.65 10.35 5.161 10.35 5.79L10.35 9.21C10.35 9.839 9.839 10.35 9.21 10.35L5.79 10.35C5.161 10.35 4.65 9.839 4.65 9.21L4.65 5.79C4.65 5.161 5.161 4.65 5.79 4.65L7.5 4.65Z;M7.5 5L9 5C9.552 5 10 5.448 10 6L10 9C10 9.552 9.552 10 9 10L6 10C5.448 10 5 9.552 5 9L5 6C5 5.448 5.448 5 6 5L7.5 5Z;M7.5 5L9 5C9.552 5 10 5.448 10 6L10 9C10 9.552 9.552 10 9 10L6 10C5.448 10 5 9.552 5 9L5 6C5 5.448 5.448 5 6 5L7.5 5Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></g></svg>"},"strikethrough-strike":{"icon":"strikethrough","duration":2.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.369;0.415;0.546;0.631;1\" values=\"0 0;0 0;-.85 0;.2 0;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M11.454 4.524C11.226 3.349 10.197 2.5 9 2.5L7 2.5C5.619 2.5 4.5 3.619 4.5 5C4.5 6.381 5.619 7.5 7 7.5\"></path></g><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.369;0.415;0.546;0.631;1\" values=\"0 0;0 0;.85 0;-.2 0;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M9 7.5C10.381 7.5 11.5 8.619 11.5 10C11.5 11.381 10.381 12.5 9 12.5L7 12.5C5.803 12.5 4.774 11.651 4.546 10.476\"></path></g><path d=\"M7 7.5L9 7.5\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.369;0.415;0.546;0.631;1\" values=\"M7 7.5L9 7.5;M7 7.5L9 7.5;M6.15 7.5L9.85 7.5;M7.2 7.5L8.8 7.5;M7 7.5L9 7.5;M7 7.5L9 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M2.5 7.5L13.5 7.5\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.096;0.238;0.331;0.462;0.546;1\" values=\"M2.5 7.5L13.5 7.5;M2.5 7.5L13.5 7.5;M13.5 7.5L13.5 7.5;M2.5 7.5L2.5 7.5;M2.5 7.5L14.5 7.5;M2.5 7.5L13.5 7.5;M2.5 7.5L13.5 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.238;0.331\" values=\"visible;hidden;visible\"/></path></svg>"},"sun-moon":{"icon":"sun","duration":3.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7.5 1.5L7.5 2.5\"><animate attributeName=\"d\" dur=\"3.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.184;0.258;0.683;0.767;1\" values=\"M7.5 1.5L7.5 2.5;M7.5 1.5L7.5 2.5;M7.5 2.5L7.5 2.5;M7.5 2.5L7.5 2.5;M7.5 1.5L7.5 2.5;M7.5 1.5L7.5 2.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.258;0.683\" values=\"visible;hidden;visible\"/></path><path d=\"M12.5 2.5L11.5 3.5\"><animate attributeName=\"d\" dur=\"3.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.193;0.267;0.674;0.758;1\" values=\"M12.5 2.5L11.5 3.5;M12.5 2.5L11.5 3.5;M11.5 3.5L11.5 3.5;M11.5 3.5L11.5 3.5;M12.5 2.5L11.5 3.5;M12.5 2.5L11.5 3.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.267;0.674\" values=\"visible;hidden;visible\"/></path><path d=\"M13.5 7.5L12.5 7.5\"><animate attributeName=\"d\" dur=\"3.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.203;0.276;0.664;0.749;1\" values=\"M13.5 7.5L12.5 7.5;M13.5 7.5L12.5 7.5;M12.5 7.5L12.5 7.5;M12.5 7.5L12.5 7.5;M13.5 7.5L12.5 7.5;M13.5 7.5L12.5 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.276;0.664\" values=\"visible;hidden;visible\"/></path><path d=\"M12.5 12.5L11.5 11.5\"><animate attributeName=\"d\" dur=\"3.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.212;0.286;0.655;0.739;1\" values=\"M12.5 12.5L11.5 11.5;M12.5 12.5L11.5 11.5;M11.5 11.5L11.5 11.5;M11.5 11.5L11.5 11.5;M12.5 12.5L11.5 11.5;M12.5 12.5L11.5 11.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.286;0.655\" values=\"visible;hidden;visible\"/></path><path d=\"M7.5 13.5L7.5 12.5\"><animate attributeName=\"d\" dur=\"3.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.221;0.295;0.646;0.73;1\" values=\"M7.5 13.5L7.5 12.5;M7.5 13.5L7.5 12.5;M7.5 12.5L7.5 12.5;M7.5 12.5L7.5 12.5;M7.5 13.5L7.5 12.5;M7.5 13.5L7.5 12.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.295;0.646\" values=\"visible;hidden;visible\"/></path><path d=\"M2.5 12.5L3.5 11.5\"><animate attributeName=\"d\" dur=\"3.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.23;0.304;0.637;0.721;1\" values=\"M2.5 12.5L3.5 11.5;M2.5 12.5L3.5 11.5;M3.5 11.5L3.5 11.5;M3.5 11.5L3.5 11.5;M2.5 12.5L3.5 11.5;M2.5 12.5L3.5 11.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.304;0.637\" values=\"visible;hidden;visible\"/></path><path d=\"M1.5 7.5L2.5 7.5\"><animate attributeName=\"d\" dur=\"3.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.239;0.313;0.628;0.712;1\" values=\"M1.5 7.5L2.5 7.5;M1.5 7.5L2.5 7.5;M2.5 7.5L2.5 7.5;M2.5 7.5L2.5 7.5;M1.5 7.5L2.5 7.5;M1.5 7.5L2.5 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.313;0.628\" values=\"visible;hidden;visible\"/></path><path d=\"M2.5 2.5L3.5 3.5\"><animate attributeName=\"d\" dur=\"3.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.249;0.322;0.618;0.703;1\" values=\"M2.5 2.5L3.5 3.5;M2.5 2.5L3.5 3.5;M3.5 3.5L3.5 3.5;M3.5 3.5L3.5 3.5;M2.5 2.5L3.5 3.5;M2.5 2.5L3.5 3.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.322;0.618\" values=\"visible;hidden;visible\"/></path><path d=\"M6.346 4.731C5.093 5.253 4.346 6.552 4.526 7.898C4.707 9.244 5.768 10.301 7.115 10.475C8.461 10.65 9.757 9.898 10.274 8.642C10.736 7.52 10.477 6.23 9.617 5.374C8.757 4.518 7.466 4.264 6.346 4.731\"><animate attributeName=\"d\" dur=\"3.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.237;0.447;0.605;0.816;1\" values=\"M6.346 4.731C5.093 5.253 4.346 6.552 4.526 7.898C4.707 9.244 5.768 10.301 7.115 10.475C8.461 10.65 9.757 9.898 10.274 8.642C10.736 7.52 10.477 6.23 9.617 5.374C8.757 4.518 7.466 4.264 6.346 4.731;M6.346 4.731C5.093 5.253 4.346 6.552 4.526 7.898C4.707 9.244 5.768 10.301 7.115 10.475C8.461 10.65 9.757 9.898 10.274 8.642C10.736 7.52 10.477 6.23 9.617 5.374C8.757 4.518 7.466 4.264 6.346 4.731;M5.5 2C2.787 3.13 1.171 5.94 1.556 8.853C1.942 11.766 4.234 14.058 7.147 14.444C10.06 14.829 12.87 13.213 14 10.5C11.61 11.103 9.08 10.405 7.337 8.663C5.595 6.92 4.897 4.39 5.5 2.001;M5.5 2C2.787 3.13 1.171 5.94 1.556 8.853C1.942 11.766 4.234 14.058 7.147 14.444C10.06 14.829 12.87 13.213 14 10.5C11.61 11.103 9.08 10.405 7.337 8.663C5.595 6.92 4.897 4.39 5.5 2.001;M6.346 4.731C5.093 5.253 4.346 6.552 4.526 7.898C4.707 9.244 5.768 10.301 7.115 10.475C8.461 10.65 9.757 9.898 10.274 8.642C10.736 7.52 10.477 6.23 9.617 5.374C8.757 4.518 7.466 4.264 6.346 4.731;M6.346 4.731C5.093 5.253 4.346 6.552 4.526 7.898C4.707 9.244 5.768 10.301 7.115 10.475C8.461 10.65 9.757 9.898 10.274 8.642C10.736 7.52 10.477 6.23 9.617 5.374C8.757 4.518 7.466 4.264 6.346 4.731\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path></svg>"},"sync-chase":{"icon":"sync","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.52 7.531C2.764 4.685 5.144 2.5 8 2.5C9.5 2.5 10.5 2.5 11.5 3.5L13.5 5.5C14 6 13.6 7.5 13.48 8.469C13.236 11.315 10.856 13.5 8 13.5C6.5 13.5 5.5 13.5 4.5 12.5L2.5 10.5\" stroke-dasharray=\"14.762 99\"><animate attributeName=\"stroke-dasharray\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.167;0.5;0.617;1\" values=\"14.762 99;14.762 99;14.274 99;16.716 99;14.762 99;14.762 99\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .25 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.167;0.5;0.617;1\" values=\"0;0;0;-15.85;-17.804;-17.804\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .25 1;.15 .75 .25 1;0 0 1 1\"/></path><g visibility=\"hidden\"><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.593\" values=\"hidden;visible;hidden\"/><g transform=\"translate(13.5 5.5)\"><g><animateMotion path=\"M-10.98 2.031C-10.736 -.815 -8.356 -3 -5.5 -3C-4 -3 -3 -3 -2 -2L0 0C.5 .5 .1 2 -.02 2.969C-.264 5.815 -2.644 8 -5.5 8C-7 8 -8 8 -9 7L-11 5\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.167;0.5;1\" keyPoints=\"0.4533;0.4533;0.4383;1;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .25 1;0 0 1 1\" rotate=\"auto\"/><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;1\" values=\"-45;-45\"/><path d=\"M0 -4L0 0L-4 0\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.207;0.407;0.52;0.593;1\" values=\"M0 -4L0 0L-4 0;M0 -4L0 0L-4 0;M0 -2.4L0 0L-2.4 0;M0 -2.4L0 0L-2.4 0;M0 -4.4L0 0L-4.4 0;M0 -4L0 0L-4 0;M0 -4L0 0L-4 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></g></g></g></g><path d=\"M13.5 1.5L13.5 5.5L9.5 5.5\"><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.593\" values=\"visible;hidden;visible\"/></path><path d=\"M13.48 8.469C13.236 11.315 10.856 13.5 8 13.5C6.5 13.5 5.5 13.5 4.5 12.5L2.5 10.5C2 10 2.4 8.5 2.52 7.531C2.764 4.685 5.144 2.5 8 2.5C9.5 2.5 10.5 2.5 11.5 3.5L13.5 5.5\" stroke-dasharray=\"14.762 99\"><animate attributeName=\"stroke-dasharray\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.167;0.5;0.617;1\" values=\"14.762 99;14.762 99;14.274 99;16.716 99;14.762 99;14.762 99\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .25 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.167;0.5;0.617;1\" values=\"0;0;0;-15.85;-17.804;-17.804\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .25 1;.15 .75 .25 1;0 0 1 1\"/></path><g visibility=\"hidden\"><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.593\" values=\"hidden;visible;hidden\"/><g transform=\"translate(2.5 10.5)\"><g><animateMotion path=\"M10.98 -2.031C10.736 .815 8.356 3 5.5 3C4 3 3 3 2 2L0 0C-.5 -.5 -.1 -2 .02 -2.969C.264 -5.815 2.644 -8 5.5 -8C7 -8 8 -8 9 -7L11 -5\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.167;0.5;1\" keyPoints=\"0.4533;0.4533;0.4383;1;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .25 1;0 0 1 1\" rotate=\"auto\"/><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;1\" values=\"-225;-225\"/><path d=\"M0 4L0 0L4 0\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.207;0.407;0.52;0.593;1\" values=\"M0 4L0 0L4 0;M0 4L0 0L4 0;M0 2.4L0 0L2.4 0;M0 2.4L0 0L2.4 0;M0 4.4L0 0L4.4 0;M0 4L0 0L4 0;M0 4L0 0L4 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></g></g></g></g><path d=\"M2.5 14.5L2.5 10.5L6.5 10.5\"><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.593\" values=\"visible;hidden;visible\"/></path></svg>"},"sync-off-strike":{"icon":"sync","duration":3.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.52 7.531C2.764 4.685 5.144 2.5 8 2.5C9.5 2.5 10.5 2.5 11.5 3.5L13.5 5.5\" stroke-dasharray=\"4.199 200\" stroke-dashoffset=\"0\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.204;0.211;0.217;0.224;0.231;0.237;0.244;0.251;0.257;0.264;0.699;0.706;0.712;0.719;0.726;0.732;0.739;0.746;0.752;0.759;0.766;1\" values=\"4.199 200;4.199 200;3.985 200;3.862 200;3.796 200;3.757 200;3.733 200;3.718 200;3.709 200;3.703 200;3.7 200;3.7 200;3.705 200;3.726 200;3.775 200;3.882 200;4.027 200;4.114 200;4.159 200;4.184 200;4.195 200;4.199 200;4.199 200\"/></path><path d=\"M2.52 7.531C2.764 4.685 5.144 2.5 8 2.5C9.5 2.5 10.5 2.5 11.5 3.5L13.5 5.5\" stroke-dasharray=\"10.601 200\" stroke-dashoffset=\"-4.199\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.204;0.211;0.217;0.224;0.231;0.237;0.244;0.251;0.257;0.264;0.271;0.699;0.706;0.712;0.719;0.726;0.732;0.739;0.746;0.752;0.759;0.766;1\" values=\"10.601 200;10.601 200;9.928 200;9.538 200;9.328 200;9.205 200;9.13 200;9.083 200;9.053 200;9.036 200;9.027 200;9.024 200;9.024 200;9.041 200;9.107 200;9.262 200;9.602 200;10.059 200;10.333 200;10.477 200;10.554 200;10.591 200;10.601 200;10.601 200\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.204;0.271;0.699;0.766;1\" values=\"-4.199;-4.199;-5.775;-5.775;-4.199;-4.199\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path><path d=\"M13.5 1.5L13.5 5.5L9.5 5.5\"></path><path d=\"M13.48 8.469C13.236 11.315 10.856 13.5 8 13.5C6.5 13.5 5.5 13.5 4.5 12.5L2.5 10.5\" stroke-dasharray=\"14.8 200\" stroke-dashoffset=\"0\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.248;0.254;0.261;0.268;0.274;0.281;0.288;0.294;0.301;0.308;0.314;0.321;0.648;0.655;0.662;0.668;0.675;0.682;0.688;0.695;0.702;0.708;0.715;1\" values=\"14.8 200;14.8 200;14.796 200;13.089 200;12.105 200;11.574 200;11.265 200;11.075 200;10.955 200;10.88 200;10.836 200;10.814 200;10.807 200;10.807 200;10.85 200;11.015 200;11.407 200;12.266 200;13.423 200;14.119 200;14.485 200;14.68 200;14.773 200;14.8 200;14.8 200\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.254;0.321;0.648;0.715;1\" values=\"0;0;-3.992;-3.992;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path><path d=\"M2.5 14.5L2.5 10.5L6.5 10.5\"></path><path d=\"M1.5 1.5L14.5 14.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.292;0.611;0.736;1\" values=\"0 2;0 2;1.05 2;1.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.292;0.611;0.736;1\" values=\"0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.736\" values=\"hidden;visible;hidden\"/></path></svg>"},"target-hit":{"icon":"target","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.207;0.233;0.317;1\" values=\"0 0;0 0;-.4 .4;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><circle cx=\"8\" cy=\"8\" r=\"6.5\"><animate attributeName=\"r\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.253;0.307;0.417;1\" values=\"6.5;6.5;7;6.5;6.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></circle><circle cx=\"8\" cy=\"8\" r=\"3.5\"><animate attributeName=\"r\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.227;0.273;0.367;1\" values=\"3.5;3.5;4.2;3.5;3.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></circle><circle cx=\"8\" cy=\"8\" r=\"1\" fill=\"currentColor\" stroke=\"none\"><animate attributeName=\"r\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.207;0.233;0.333;1\" values=\"1;1;1.7;1;1\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></circle></g><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.207;0.633;0.667;0.783;1\" values=\"14 -14;14 -14;0 0;0 0;-.4 .4;16 -16;16 -16\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1\"/><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.207;0.227;0.247;0.267;0.287;0.307;0.327;0.347;0.367;1\" values=\"0 8 8;0 8 8;7 8 8;-6 8 8;5 8 8;-4 8 8;3 8 8;-2 8 8;1 8 8;0 8 8;0 8 8\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M8 8L13.5 2.5M13.5 2.5L15 2.5M13.5 2.5L13.5 1\" visibility=\"hidden\"><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.787\" values=\"hidden;visible;hidden\"/></path></g></g></svg>"},"terminal-type":{"icon":"terminal","duration":3.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 11C14.5 11.828 13.828 12.5 13 12.5L3 12.5C2.172 12.5 1.5 11.828 1.5 11L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z\"></path><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.333;0.367;0.422;0.611;0.639;0.694;1\" values=\"0 0;0 0;.9 0;0 0;0 0;.7 0;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M4.5 5.5L5.5 6.5C6.052 7.052 6.052 7.948 5.5 8.5L4.5 9.5\"></path></g><path d=\"M8.5 9.5L11.5 9.5\"><animate attributeName=\"d\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.292;0.333;0.389;0.417;0.45;0.472;0.5;0.522;0.556;0.572;0.611;0.661;0.764;0.847;0.85;1\" values=\"M8.5 9.5L11.5 9.5;M8.5 9.5L11.5 9.5;M8.5 9.5L8.5 9.5;M8.5 9.5L8.5 9.5;M8.5 9.5L9.5 9.5;M8.5 9.5L9.5 9.5;M8.5 9.5L10.5 9.5;M8.5 9.5L10.5 9.5;M8.5 9.5L11.5 9.5;M8.5 9.5L11.5 9.5;M8.5 9.5L12.5 9.5;M8.5 9.5L12.5 9.5;M8.5 5.5L12.5 5.5;M8.5 5.5L12.5 5.5;M8.5 5.5L8.5 5.5;M8.5 9.5L11.5 9.5;M8.5 9.5L11.5 9.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;.37 0 .63 1;0 0 1 1;.6 0 .9 .4;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.083;0.139;0.194;0.25;0.333;0.389;0.847;0.861\" values=\"visible;hidden;visible;hidden;visible;hidden;visible;hidden;visible\"/></path><path d=\"M8.5 9.5L8.5 9.5\" visibility=\"hidden\"><animate attributeName=\"d\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.667;0.736;0.861;0.864;1\" values=\"M8.5 9.5L8.5 9.5;M8.5 9.5L8.5 9.5;M8.5 9.5L11.5 9.5;M8.5 9.5L11.5 9.5;M8.5 9.5L8.5 9.5;M8.5 9.5L8.5 9.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;0 0 1 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.667;0.861\" values=\"hidden;visible;hidden\"/></path></svg>"},"trash-drop":{"icon":"trash","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle visibility=\"hidden\" fill=\"currentColor\" stroke=\"none\" cx=\"8\" cy=\"-1\"><animate attributeName=\"cy\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.207;0.38;1\" values=\"-1;-1;12.5;12.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1\"/><animate attributeName=\"r\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.38;0.413;1\" values=\"0.75;0.75;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.207;0.413\" values=\"hidden;visible;hidden\"/></circle><g><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.067;0.187;0.407;0.487;0.533;0.58;1\" values=\"0 13.5 3.5;0 13.5 3.5;11 13.5 3.5;11 13.5 3.5;0 13.5 3.5;2.2 13.5 3.5;0 13.5 3.5;0 13.5 3.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1\"/><path d=\"M2.5 3.5H13.5\"/><path d=\"M5.5 3.5V1.5H10.5V3.5\"/></g><path d=\"M3.5 3.5V13A1.5 1.5 0 0 0 5 14.5H11A1.5 1.5 0 0 0 12.5 13V3.5\"/><path d=\"M6.5 6.5V11.5\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.373;0.413;0.533;0.593;1\" values=\"M6.5 6.5V11.5;M6.5 6.5V11.5;M6.5 9V11.5;M6.5 6.1V11.5;M6.5 6.5V11.5;M6.5 6.5V11.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M9.5 6.5V11.5\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.373;0.413;0.533;0.593;1\" values=\"M9.5 6.5V11.5;M9.5 6.5V11.5;M9.5 9V11.5;M9.5 6.1V11.5;M9.5 6.5V11.5;M9.5 6.5V11.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"},"turtle-hide":{"icon":"turtle","duration":3.4,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><mask id=\"w9cTth\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"20\" height=\"20\"><rect x=\"-2\" y=\"-2\" width=\"20\" height=\"20\" fill=\"#fff\" stroke=\"none\"/><path d=\"M10.2 -2V7.25L10.95 10.5V12.5H-2V-2Z\" fill=\"#000\" stroke=\"none\"/></mask><mask id=\"w9cTtf\" maskUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"20\" height=\"20\"><rect x=\"-2\" y=\"-2\" width=\"20\" height=\"20\" fill=\"#fff\" stroke=\"none\"/><rect x=\"-2\" y=\"-2\" width=\"20\" height=\"13\" fill=\"#000\" stroke=\"none\"/></mask><path d=\"M11.5 10.5L1.5 10.5C1.5 6.5 3.5 4.5 6.5 4.5C8.5 4.5 10 5.5 10.75 7.25\"></path><path d=\"M3.5 10.5L4.158 8.526C4.362 7.913 4.935 7.5 5.581 7.5L7.419 7.5C8.065 7.5 8.638 7.913 8.842 8.526L9.5 10.5\"></path><path d=\"M4.5 7.5L3 6\"></path><path d=\"M8.5 7.5L10 6\"></path><g mask=\"url(#w9cTth)\"><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.088;0.132;0.382;0.488;0.588;0.676;0.721;1\" values=\"0 0;0 0;-4.9 .35;-4.9 .35;-2.6 .2;-2.6 .2;.25 -.03;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.37 0 .63 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M10.75 7.25C11.5 7.25 12 5.5 13 5.5C14 5.5 14.5 6 14.5 7C14.5 8 13.5 8.5 12.5 8.5C12 8.5 11.5 9.5 11.5 10.5\"></path></g></g><path d=\"M10.75 7.25C11.25 8.25 11.5 9.25 11.5 10.5\" visibility=\"hidden\"><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.653\" values=\"hidden;visible;hidden\"/></path><g mask=\"url(#w9cTtf)\"><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"3.4s\" repeatCount=\"indefinite\" keyTimes=\"0;0.106;0.162;0.603;0.691;1\" values=\"0 0;0 0;0 -3.3;0 -3.3;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.15 .75 .25 1;0 0 1 1\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M3.5 10L3.5 10C4.328 10 5 10.672 5 11.5L5 12.5C5 13.328 4.328 14 3.5 14L3.5 14C2.672 14 2 13.328 2 12.5L2 11.5C2 10.672 2.672 10 3.5 10L3.5 10Z\"></path><path fill=\"currentColor\" stroke=\"none\" d=\"M9.5 10L9.5 10C10.328 10 11 10.672 11 11.5L11 12.5C11 13.328 10.328 14 9.5 14L9.5 14C8.672 14 8 13.328 8 12.5L8 11.5C8 10.672 8.672 10 9.5 10L9.5 10Z\"></path></g></g></svg>"},"upload-launch":{"icon":"upload","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7.5 1.5V10.5\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.179;0.304;0.307;0.571;0.643;1\" values=\"M7.5 1.5V10.5;M7.5 1.5V10.5;M7.5 2.5V11.5;M7.5 -12V-3;M7.5 15V15;M7.5 1V10.5;M7.5 1.5V10.5;M7.5 1.5V10.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M3.5 5.5L7.5 1.5L11.5 5.5\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.179;0.304;0.307;0.571;0.643;1\" values=\"M3.5 5.5L7.5 1.5L11.5 5.5;M3.5 5.5L7.5 1.5L11.5 5.5;M3.5 6.5L7.5 2.5L11.5 6.5;M3.5 -8L7.5 -12L11.5 -8;M3.5 19L7.5 15L11.5 19;M3.5 5L7.5 1L11.5 5;M3.5 5.5L7.5 1.5L11.5 5.5;M3.5 5.5L7.5 1.5L11.5 5.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M1.5 9.5V13C1.5 13.28 1.72 13.5 2 13.5C5.5 13.5 9.5 13.5 13 13.5C13.28 13.5 13.5 13.28 13.5 13V9.5\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.179;0.257;0.357;0.429;1\" values=\"M1.5 9.5V13C1.5 13.28 1.72 13.5 2 13.5C5.5 13.5 9.5 13.5 13 13.5C13.28 13.5 13.5 13.28 13.5 13V9.5;M1.5 9.5V13C1.5 13.28 1.72 13.5 2 13.5C5.5 13.5 9.5 13.5 13 13.5C13.28 13.5 13.5 13.28 13.5 13V9.5;M1.5 9.5V13C1.5 13.28 1.72 13.5 2 13.5C5.5 14.3 9.5 14.3 13 13.5C13.28 13.5 13.5 13.28 13.5 13V9.5;M1.5 9.5V13C1.5 13.28 1.72 13.5 2 13.5C5.5 12.7 9.5 12.7 13 13.5C13.28 13.5 13.5 13.28 13.5 13V9.5;M1.5 9.5V13C1.5 13.28 1.72 13.5 2 13.5C5.5 13.8 9.5 13.8 13 13.5C13.28 13.5 13.5 13.28 13.5 13V9.5;M1.5 9.5V13C1.5 13.28 1.72 13.5 2 13.5C5.5 13.5 9.5 13.5 13 13.5C13.28 13.5 13.5 13.28 13.5 13V9.5;M1.5 9.5V13C1.5 13.28 1.72 13.5 2 13.5C5.5 13.5 9.5 13.5 13 13.5C13.28 13.5 13.5 13.28 13.5 13V9.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"},"volume-off-strike":{"icon":"volume","duration":3.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.247 4.753L7.5 2.5L7.5 13.5L5.207 11.207C4.754 10.754 4.14 10.5 3.5 10.5L3 10.5C2.172 10.5 1.5 9.828 1.5 9L1.5 7C1.5 6.172 2.172 5.5 3 5.5L3.5 5.5C4.14 5.5 4.754 5.246 5.207 4.793L5.247 4.753\" stroke-dasharray=\"7.69 200\" stroke-dashoffset=\"0\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.21;0.217;0.225;0.231;0.238;0.244;0.251;0.257;0.264;0.27;0.277;0.284;0.291;0.678;0.685;0.693;0.699;0.706;0.712;0.719;0.725;0.732;0.738;0.745;0.752;0.759;1\" values=\"7.69 200;7.69 200;6.981 200;6.593 200;5.352 200;4.623 200;4.217 200;3.976 200;3.826 200;3.732 200;3.675 200;3.643 200;3.626 200;3.621 200;3.621 200;3.653 200;3.778 200;4.066 200;4.703 200;5.542 200;6.26 200;6.927 200;7.329 200;7.536 200;7.634 200;7.678 200;7.69 200;7.69 200\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.21;0.277;0.693;0.759;1\" values=\"0;0;-1.565;-1.565;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path><path d=\"M5.247 4.753L7.5 2.5L7.5 13.5L5.207 11.207C4.754 10.754 4.14 10.5 3.5 10.5L3 10.5C2.172 10.5 1.5 9.828 1.5 9L1.5 7C1.5 6.172 2.172 5.5 3 5.5L3.5 5.5C4.14 5.5 4.754 5.246 5.207 4.793L5.247 4.753\" stroke-dasharray=\"21.326 200\" stroke-dashoffset=\"-7.69\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.21;0.217;0.225;0.231;0.238;0.244;0.251;0.257;0.264;0.27;0.277;0.284;0.291;0.678;0.685;0.693;0.699;0.706;0.712;0.719;0.725;0.732;0.738;0.745;0.752;0.759;1\" values=\"21.326 200;21.326 200;21.052 200;20.929 200;20.66 200;20.503 200;20.414 200;20.361 200;20.328 200;20.307 200;20.295 200;20.288 200;20.285 200;20.284 200;20.284 200;20.29 200;20.315 200;20.374 200;20.508 200;20.691 200;20.871 200;21.056 200;21.17 200;21.229 200;21.258 200;21.272 200;21.326 200;21.326 200\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.225;0.291;0.678;0.745;1\" values=\"-7.69;-7.69;-8.187;-8.187;-7.69;-7.69\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path><path d=\"M9.475 5.525C10.131 6.182 10.5 7.072 10.5 8C10.5 8.928 10.131 9.818 9.475 10.475\" stroke-dasharray=\"5.539 200\" stroke-dashoffset=\"0\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.241;0.247;0.254;0.261;0.267;0.274;0.281;0.287;0.294;0.301;0.307;0.662;0.669;0.676;0.682;0.689;0.696;0.702;0.709;0.716;0.722;0.729;1\" values=\"5.539 200;5.539 200;4.303 200;3.617 200;3.248 200;3.033 200;2.9 200;2.817 200;2.765 200;2.734 200;2.719 200;2.714 200;2.714 200;2.744 200;2.859 200;3.132 200;3.73 200;4.534 200;5.017 200;5.271 200;5.406 200;5.471 200;5.539 200;5.539 200\"/></path><path d=\"M11.596 3.404C12.815 4.623 13.5 6.276 13.5 8C13.5 9.724 12.815 11.377 11.596 12.596\" stroke-dasharray=\"10.256 200\" stroke-dashoffset=\"0\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.256;0.262;0.269;0.276;0.282;0.289;0.296;0.302;0.309;0.316;0.322;0.647;0.654;0.661;0.667;0.674;0.68;0.687;0.694;0.7;0.707;0.714;1\" values=\"10.256 200;10.256 200;9.07 200;8.414 200;8.059 200;7.853 200;7.727 200;7.647 200;7.597 200;7.568 200;7.553 200;7.548 200;7.548 200;7.577 200;7.687 200;7.949 200;8.521 200;9.291 200;9.754 200;9.997 200;10.126 200;10.188 200;10.256 200;10.256 200\"/></path><path d=\"M1.5 1.5L14.5 14.5\" visibility=\"hidden\" pathLength=\"1\"><animate attributeName=\"stroke-dasharray\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.292;0.611;0.736;1\" values=\"0 2;0 2;1.05 2;1.05 2;0 2;0 2\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"stroke-dashoffset\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.292;0.611;0.736;1\" values=\"0;0;0;0;0;0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.736\" values=\"hidden;visible;hidden\"/></path></svg>"},"volume-pulse":{"icon":"volume","duration":2.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.238;0.285;0.377;1\" values=\"0 0;0 0;-.7 0;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M3 5.5L3.5 5.5C4.14 5.5 4.754 5.246 5.207 4.793L7.5 2.5L7.5 13.5L5.207 11.207C4.754 10.754 4.14 10.5 3.5 10.5L3 10.5C2.172 10.5 1.5 9.828 1.5 9L1.5 7C1.5 6.172 2.172 5.5 3 5.5L3 5.5Z\"></path></g><path d=\"M9.475 5.525A3.5 3.5 0 0 1 10.5 8A3.5 3.5 0 0 1 9.475 10.475\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.115;0.208;0.308;0.5;0.569;1\" values=\"M9.475 5.525A3.5 3.5 0 0 1 10.5 8A3.5 3.5 0 0 1 9.475 10.475;M9.475 5.525A3.5 3.5 0 0 1 10.5 8A3.5 3.5 0 0 1 9.475 10.475;M7.866 7.134A1.225 1.225 0 0 1 8.225 8A1.225 1.225 0 0 1 7.866 8.866;M7.866 7.134A1.225 1.225 0 0 1 8.225 8A1.225 1.225 0 0 1 7.866 8.866;M9.623 5.377A3.71 3.71 0 0 1 10.71 8A3.71 3.71 0 0 1 9.623 10.623;M9.475 5.525A3.5 3.5 0 0 1 10.5 8A3.5 3.5 0 0 1 9.475 10.475;M9.475 5.525A3.5 3.5 0 0 1 10.5 8A3.5 3.5 0 0 1 9.475 10.475\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.208;0.308\" values=\"visible;hidden;visible\"/></path><path d=\"M11.596 3.404A6.5 6.5 0 0 1 13.5 8A6.5 6.5 0 0 1 11.596 12.596\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.085;0.177;0.277;0.469;0.538;1\" values=\"M11.596 3.404A6.5 6.5 0 0 1 13.5 8A6.5 6.5 0 0 1 11.596 12.596;M11.596 3.404A6.5 6.5 0 0 1 13.5 8A6.5 6.5 0 0 1 11.596 12.596;M8.609 6.391A2.275 2.275 0 0 1 9.275 8A2.275 2.275 0 0 1 8.609 9.609;M8.609 6.391A2.275 2.275 0 0 1 9.275 8A2.275 2.275 0 0 1 8.609 9.609;M11.872 3.128A6.89 6.89 0 0 1 13.89 8A6.89 6.89 0 0 1 11.872 12.872;M11.596 3.404A6.5 6.5 0 0 1 13.5 8A6.5 6.5 0 0 1 11.596 12.596;M11.596 3.404A6.5 6.5 0 0 1 13.5 8A6.5 6.5 0 0 1 11.596 12.596\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.177;0.277\" values=\"visible;hidden;visible\"/></path></svg>"},"watch-set":{"icon":"watch","duration":3.2,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 2.768L5.5 2.768C5.5 2.068 6.068 1.5 6.768 1.5L8.232 1.5C8.932 1.5 9.5 2.068 9.5 2.768L9.5 4.036C12.167 5.576 12.167 9.424 9.5 10.964L9.5 12.232C9.5 12.932 8.932 13.5 8.232 13.5L6.768 13.5C6.068 13.5 5.5 12.932 5.5 12.232L5.5 10.964C2.833 9.424 2.833 5.576 5.5 4.036L5.5 2.768Z\"></path><path d=\"M5.5 4.036C6.738 3.321 8.262 3.321 9.5 4.036\"></path><path d=\"M9.5 10.964C8.262 11.679 6.738 11.679 5.5 10.964\"></path><path d=\"M11.5 7.5H11.5\" visibility=\"hidden\"><animate attributeName=\"d\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.063;0.112;0.137;0.169;0.756;0.8;0.831;0.875;1\" values=\"M11.5 7.5H11.5;M11.5 7.5H11.5;M11.5 7.5H12.7;M11.5 7.5H12.7;M11.5 7.5H13.6;M11.5 7.5H13.6;M11.5 7.5H12.3;M11.5 7.5H12.7;M11.5 7.5H11.5;M11.5 7.5H11.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;0 0 1 1;.15 .75 .25 1;0 0 1 1;.6 0 .9 .4;.15 .75 .25 1;.6 0 .9 .4;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.063;0.875\" values=\"hidden;visible;hidden\"/></path><path d=\"M7.5 5.5V7.5\"><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.172;0.453;0.484;0.766;1\" values=\"0 7.5 7.5;0 7.5 7.5;720 7.5 7.5;720 7.5 7.5;0 7.5 7.5;0 7.5 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path><path d=\"M7.5 7.5H9.5\"><animateTransform attributeName=\"transform\" type=\"rotate\" dur=\"3.2s\" repeatCount=\"indefinite\" keyTimes=\"0;0.172;0.453;0.484;0.766;1\" values=\"0 7.5 7.5;0 7.5 7.5;60 7.5 7.5;60 7.5 7.5;0 7.5 7.5;0 7.5 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;0 0 1 1\"/></path></svg>"},"window-maximize-grow":{"icon":"window-maximize","duration":3,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 12C14.5 12.828 13.828 13.5 13 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.327;0.387;0.54;0.687;0.747;1\" values=\"M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 12C14.5 12.828 13.828 13.5 13 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z;M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 12C14.5 12.828 13.828 13.5 13 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z;M8 .6L13.7 .6C14.528 .6 15.2 1.272 15.2 2.1L15.2 13.9C15.2 14.728 14.528 15.4 13.7 15.4L2.3 15.4C1.472 15.4 .8 14.728 .8 13.9L.8 2.1C.8 1.272 1.472 .6 2.3 .6L8 .6Z;M8 .8L13.6 .8C14.428 .8 15.1 1.472 15.1 2.3L15.1 13.7C15.1 14.528 14.428 15.2 13.6 15.2L2.4 15.2C1.572 15.2 .9 14.528 .9 13.7L.9 2.3C.9 1.472 1.572 .8 2.4 .8L8 .8Z;M8 .8L13.6 .8C14.428 .8 15.1 1.472 15.1 2.3L15.1 13.7C15.1 14.528 14.428 15.2 13.6 15.2L2.4 15.2C1.572 15.2 .9 14.528 .9 13.7L.9 2.3C.9 1.472 1.572 .8 2.4 .8L8 .8Z;M8 2.8L12.8 2.8C13.628 2.8 14.3 3.472 14.3 4.3L14.3 11.7C14.3 12.528 13.628 13.2 12.8 13.2L3.2 13.2C2.372 13.2 1.7 12.528 1.7 11.7L1.7 4.3C1.7 3.472 2.372 2.8 3.2 2.8L8 2.8Z;M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 12C14.5 12.828 13.828 13.5 13 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z;M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 12C14.5 12.828 13.828 13.5 13 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M1.5 5.5L14.5 5.5\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.167;0.327;0.387;0.54;0.687;0.747;1\" values=\"M1.5 5.5L14.5 5.5;M1.5 5.5L14.5 5.5;M.8 3.6L15.2 3.6;M.9 3.8L15.1 3.8;M.9 3.8L15.1 3.8;M1.7 5.8L14.3 5.8;M1.5 5.5L14.5 5.5;M1.5 5.5L14.5 5.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path fill=\"currentColor\" stroke=\"none\" d=\"M3 9L6 9L6 12L3 12L3 9Z\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.15;0.273;0.38;0.54;0.66;0.713;1\" values=\"M3 9L6 9L6 12L3 12L3 9Z;M3 9L6 9L6 12L3 12L3 9Z;M3.2 9.2L5.8 9.2L5.8 11.8L3.2 11.8L3.2 9.2Z;M3 6.5L12.6 6.5L12.6 12L3 12L3 6.5Z;M2.4 5.3L13.6 5.3L13.6 13.7L2.4 13.7L2.4 5.3Z;M2.4 5.3L13.6 5.3L13.6 13.7L2.4 13.7L2.4 5.3Z;M3 8.7L6.3 8.7L6.3 12L3 12L3 8.7Z;M3 9L6 9L6 12L3 12L3 9Z;M3 9L6 9L6 12L3 12L3 9Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .25 1;.6 0 .25 1;0 0 1 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M8.5 11.5L12.5 7.5\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.083;0.14;0.207;0.267;0.267;0.66;0.767;0.82;1\" values=\"M8.5 11.5L12.5 7.5;M8.5 11.5L12.5 7.5;M8.5 11.5L11.9 8.1;M8.5 11.5L13.1 6.9;M8.5 11.5L12.5 7.5;M8.5 11.5L8.5 11.5;M8.5 11.5L8.5 11.5;M8.5 11.5L12.98 7.02;M8.5 11.5L12.5 7.5;M8.5 11.5L12.5 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.267;0.66\" values=\"visible;hidden;visible\"/></path><path d=\"M10.5 7.5L12.5 7.5L12.5 9.5\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.083;0.14;0.207;0.267;0.267;0.66;0.767;0.82;1\" values=\"M10.5 7.5L12.5 7.5L12.5 9.5;M10.5 7.5L12.5 7.5L12.5 9.5;M9.9 8.1L11.9 8.1L11.9 10.1;M11.1 6.9L13.1 6.9L13.1 8.9;M10.5 7.5L12.5 7.5L12.5 9.5;M8.49 11.5L8.5 11.5L8.5 11.51;M8.49 11.5L8.5 11.5L8.5 11.51;M10.78 7.02L12.98 7.02L12.98 9.22;M10.5 7.5L12.5 7.5L12.5 9.5;M10.5 7.5L12.5 7.5L12.5 9.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"3s\" repeatCount=\"indefinite\" keyTimes=\"0;0.267;0.66\" values=\"visible;hidden;visible\"/></path></svg>"},"window-minimize-shrink":{"icon":"window-minimize","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 12C14.5 12.828 13.828 13.5 13 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.15;0.314;0.371;0.55;0.729;0.793;1\" values=\"M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 12C14.5 12.828 13.828 13.5 13 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z;M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 12C14.5 12.828 13.828 13.5 13 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z;M8.175 2.25L13.35 2.25C14.178 2.25 14.85 2.922 14.85 3.75L14.85 12C14.85 12.828 14.178 13.5 13.35 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 3.75C1.5 2.922 2.172 2.25 3 2.25L8.175 2.25Z;M4.36 7.7L5.72 7.7C6.548 7.7 7.22 8.372 7.22 9.2L7.22 12C7.22 12.828 6.548 13.5 5.72 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 9.2C1.5 8.372 2.172 7.7 3 7.7L4.36 7.7Z;M4.5 7.5L6 7.5C6.828 7.5 7.5 8.172 7.5 9L7.5 12C7.5 12.828 6.828 13.5 6 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 9C1.5 8.172 2.172 7.5 3 7.5L4.5 7.5Z;M4.5 7.5L6 7.5C6.828 7.5 7.5 8.172 7.5 9L7.5 12C7.5 12.828 6.828 13.5 6 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 9C1.5 8.172 2.172 7.5 3 7.5L4.5 7.5Z;M8.21 2.2L13.42 2.2C14.248 2.2 14.92 2.872 14.92 3.7L14.92 12C14.92 12.828 14.248 13.5 13.42 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 3.7C1.5 2.872 2.172 2.2 3 2.2L8.21 2.2Z;M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 12C14.5 12.828 13.828 13.5 13 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z;M8 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 12C14.5 12.828 13.828 13.5 13 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 4C1.5 3.172 2.172 2.5 3 2.5L8 2.5Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M1.5 5.5L14.5 5.5\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1;0.15;0.314;0.371;0.55;0.729;0.793;1\" values=\"M1.5 5.5L14.5 5.5;M1.5 5.5L14.5 5.5;M1.5 5.4L14.925 5.4;M3.06 7.58L5.66 7.58;M3 7.5L6 7.5;M3 7.5L6 7.5;M1.5 5.38L15.01 5.38;M1.5 5.5L14.5 5.5;M1.5 5.5L14.5 5.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path fill=\"currentColor\" stroke=\"none\" d=\"M3 9L6 9L6 12L3 12L3 9Z\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3;0.336;0.4;1\" values=\"M3 9L6 9L6 12L3 12L3 9Z;M3 9L6 9L6 12L3 12L3 9Z;M3.3 9.3L5.7 9.3L5.7 11.7L3.3 11.7L3.3 9.3Z;M3 9L6 9L6 12L3 12L3 9Z;M3 9L6 9L6 12L3 12L3 9Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M8.5 11.5L12.5 7.5\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.129;0.25;0.664;0.807;0.864;1\" values=\"M8.5 11.5L12.5 7.5;M8.5 11.5L12.5 7.5;M8.5 11.5L8.5 11.5;M8.5 11.5L8.5 11.5;M8.5 11.5L12.98 7.02;M8.5 11.5L12.5 7.5;M8.5 11.5L12.5 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.25;0.664\" values=\"visible;hidden;visible\"/></path><path d=\"M8.5 9.5L8.5 11.5L10.5 11.5\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.164;0.25;0.664;0.75;0.807;1\" values=\"M8.5 9.5L8.5 11.5L10.5 11.5;M8.5 9.5L8.5 11.5L10.5 11.5;M8.5 11.49L8.5 11.5L8.51 11.5;M8.5 11.49L8.5 11.5L8.51 11.5;M8.5 9.3L8.5 11.5L10.7 11.5;M8.5 9.5L8.5 11.5L10.5 11.5;M8.5 9.5L8.5 11.5L10.5 11.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.25;0.664\" values=\"visible;hidden;visible\"/></path></svg>"},"window-restore-toggle":{"icon":"window-restore","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.307;0.35;0.429;1\" values=\"0 0;0 0;.35 -.35;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><path d=\"M3.5 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 12.5\"></path></g><path d=\"M7 4.5L11 4.5C11.828 4.5 12.5 5.172 12.5 6L12.5 12C12.5 12.828 11.828 13.5 11 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 6C1.5 5.172 2.172 4.5 3 4.5L7 4.5Z\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.157;0.307;0.35;0.429;0.571;0.743;0.814;1\" values=\"M7 4.5L11 4.5C11.828 4.5 12.5 5.172 12.5 6L12.5 12C12.5 12.828 11.828 13.5 11 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 6C1.5 5.172 2.172 4.5 3 4.5L7 4.5Z;M7 4.5L11 4.5C11.828 4.5 12.5 5.172 12.5 6L12.5 12C12.5 12.828 11.828 13.5 11 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 6C1.5 5.172 2.172 4.5 3 4.5L7 4.5Z;M7 4.85L10.65 4.85C11.478 4.85 12.15 5.522 12.15 6.35L12.15 12C12.15 12.828 11.478 13.5 10.65 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 6.35C1.5 5.522 2.172 4.85 3 4.85L7 4.85Z;M7 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 12C14.5 12.828 13.828 13.5 13 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 4C1.5 3.172 2.172 2.5 3 2.5L7 2.5Z;M7 2.15L13.35 2.15C14.178 2.15 14.85 2.822 14.85 3.65L14.85 12C14.85 12.828 14.178 13.5 13.35 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 3.65C1.5 2.822 2.172 2.15 3 2.15L7 2.15Z;M7 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 12C14.5 12.828 13.828 13.5 13 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 4C1.5 3.172 2.172 2.5 3 2.5L7 2.5Z;M7 2.5L13 2.5C13.828 2.5 14.5 3.172 14.5 4L14.5 12C14.5 12.828 13.828 13.5 13 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 4C1.5 3.172 2.172 2.5 3 2.5L7 2.5Z;M7 4.9L10.6 4.9C11.428 4.9 12.1 5.572 12.1 6.4L12.1 12C12.1 12.828 11.428 13.5 10.6 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 6.4C1.5 5.572 2.172 4.9 3 4.9L7 4.9Z;M7 4.5L11 4.5C11.828 4.5 12.5 5.172 12.5 6L12.5 12C12.5 12.828 11.828 13.5 11 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 6C1.5 5.172 2.172 4.5 3 4.5L7 4.5Z;M7 4.5L11 4.5C11.828 4.5 12.5 5.172 12.5 6L12.5 12C12.5 12.828 11.828 13.5 11 13.5L3 13.5C2.172 13.5 1.5 12.828 1.5 12L1.5 6C1.5 5.172 2.172 4.5 3 4.5L7 4.5Z\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .25 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M1.5 7.5L12.5 7.5\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.107;0.157;0.307;0.35;0.429;0.571;0.743;0.814;1\" values=\"M1.5 7.5L12.5 7.5;M1.5 7.5L12.5 7.5;M1.5 7.85L12.15 7.85;M1.5 5.5L14.5 5.5;M1.5 5.15L14.85 5.15;M1.5 5.5L14.5 5.5;M1.5 5.5L14.5 5.5;M1.5 7.9L12.1 7.9;M1.5 7.5L12.5 7.5;M1.5 7.5L12.5 7.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.6 0 .25 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.6 0 .25 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"},"x-circle-shake":{"icon":"x-circle","duration":2.8,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.493;0.521;0.564;0.607;0.65;0.693;0.736;1\" values=\"0 0;0 0;-1 0;1 0;-.8 0;.55 0;-.3 0;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;0 0 1 1\"/><g><animateTransform attributeName=\"transform\" type=\"translate\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.307;0.336;0.393;0.429;0.457;0.521;1\" values=\"0 0;0 0;.45 .45;0 0;0 0;-.45 .45;0 0;0 0\" calcMode=\"spline\" keySplines=\"0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><circle cx=\"7.5\" cy=\"7.5\" r=\"6\"/></g><path d=\"M5.5 5.5L9.5 9.5\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.179;0.257;0.307;0.357;1\" values=\"M5.5 5.5L9.5 9.5;M5.5 5.5L9.5 9.5;M7.5 7.5L7.5 7.5;M5.5 5.5L5.5 5.5;M5.5 5.5L10.22 10.22;M5.5 5.5L9.5 9.5;M5.5 5.5L9.5 9.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.179;0.257\" values=\"visible;hidden;visible\"/></path><path d=\"M9.5 5.5L5.5 9.5\"><animate attributeName=\"d\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.089;0.179;0.379;0.429;0.479;1\" values=\"M9.5 5.5L5.5 9.5;M9.5 5.5L5.5 9.5;M7.5 7.5L7.5 7.5;M9.5 5.5L9.5 5.5;M9.5 5.5L4.78 10.22;M9.5 5.5L5.5 9.5;M9.5 5.5L5.5 9.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.6 0 .9 .4;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.8s\" repeatCount=\"indefinite\" keyTimes=\"0;0.179;0.379\" values=\"visible;hidden;visible\"/></path></g></svg>"},"zoom-in-grow":{"icon":"zoom-in","duration":2.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"6.5\" cy=\"6.5\" r=\"5\"><animate attributeName=\"r\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.108;0.215;0.292;0.423;0.523;1\" values=\"5;5;4.2;4.2;5.7;5;5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></circle><path d=\"M10.036 10.036L14.5 14.5\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.108;0.215;0.292;0.423;0.523;1\" values=\"M10.036 10.036L14.5 14.5;M10.036 10.036L14.5 14.5;M9.47 9.47L14.5 14.5;M9.47 9.47L14.5 14.5;M10.531 10.531L14.5 14.5;M10.036 10.036L14.5 14.5;M10.036 10.036L14.5 14.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M4.5 6.5L8.5 6.5\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.096;0.192;0.292;0.408;0.5;1\" values=\"M4.5 6.5L8.5 6.5;M4.5 6.5L8.5 6.5;M6.5 6.5L6.5 6.5;M6.5 6.5L6.5 6.5;M3.8 6.5L9.2 6.5;M4.5 6.5L8.5 6.5;M4.5 6.5L8.5 6.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.192;0.292\" values=\"visible;hidden;visible\"/></path><path d=\"M6.5 4.5L6.5 8.5\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.096;0.192;0.338;0.454;0.546;1\" values=\"M6.5 4.5L6.5 8.5;M6.5 4.5L6.5 8.5;M6.5 6.5L6.5 6.5;M6.5 6.5L6.5 6.5;M6.5 3.8L6.5 9.2;M6.5 4.5L6.5 8.5;M6.5 4.5L6.5 8.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.6 0 .9 .4;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/><animate attributeName=\"visibility\" calcMode=\"discrete\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.192;0.338\" values=\"visible;hidden;visible\"/></path></svg>"},"zoom-out-shrink":{"icon":"zoom-out","duration":2.6,"svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.001\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"6.5\" cy=\"6.5\" r=\"5\"><animate attributeName=\"r\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.115;0.192;0.346;0.577;0.708;0.785;1\" values=\"5;5;5.35;3.7;3.7;5.25;5;5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></circle><path d=\"M10.036 10.036L14.5 14.5\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.115;0.192;0.346;0.577;0.708;0.785;1\" values=\"M10.036 10.036L14.5 14.5;M10.036 10.036L14.5 14.5;M10.283 10.283L14.5 14.5;M9.116 9.116L14.5 14.5;M9.116 9.116L14.5 14.5;M10.212 10.212L14.5 14.5;M10.036 10.036L14.5 14.5;M10.036 10.036L14.5 14.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path><path d=\"M4.5 6.5L8.5 6.5\"><animate attributeName=\"d\" dur=\"2.6s\" repeatCount=\"indefinite\" keyTimes=\"0;0.115;0.192;0.346;0.577;0.708;0.785;1\" values=\"M4.5 6.5L8.5 6.5;M4.5 6.5L8.5 6.5;M4.25 6.5L8.75 6.5;M5.6 6.5L7.4 6.5;M5.6 6.5L7.4 6.5;M4.35 6.5L8.65 6.5;M4.5 6.5L8.5 6.5;M4.5 6.5L8.5 6.5\" calcMode=\"spline\" keySplines=\"0 0 1 1;.37 0 .63 1;.15 .75 .25 1;0 0 1 1;.15 .75 .25 1;.37 0 .63 1;0 0 1 1\"/></path></svg>"}} /* gentleface:end */

// Exact icon-name equivalents from the verified Gentleface catalog.
const GENTLEFACE_EXACT = Object.freeze({
  archive: 'archive-file',
  'arrow-down': 'arrow-down-bungee',
  'arrow-left': 'arrow-left-whip',
  'arrow-right': 'arrow-right-go',
  'arrow-up': 'arrow-up-flap',
  'arrow-up-right': 'arrow-up-right-climb',
  bell: 'bell-ring',
  bold: 'bold-weight',
  bot: 'bot-signal',
  bots: 'bots-chat',
  brain: 'brain-pulse',
  bug: 'bug-crawl',
  calendar: 'calendar-flip',
  check: 'check-write',
  'check-double': 'check-double-write',
  'chevron-down': 'chevron-toggle',
  'chevron-left': 'chevron-left-swim',
  'chevron-right': 'chevron-right-walk',
  'chevron-up': 'chevron-up-hop',
  clipboard: 'clipboard-clip',
  clock: 'clock-spin',
  cloud: 'cloud-billow',
  compass: 'compass-settle',
  copy: 'copy-slide',
  'credit-card': 'credit-card-swipe',
  download: 'download-absorb',
  droplet: 'droplet-fall',
  'external-link': 'external-link-out',
  eye: 'eye-blink',
  file: 'file-corner',
  files: 'files-fan',
  filter: 'filter-drip',
  flag: 'flag-wave',
  'folder-git': 'folder-git-root',
  'folder-open': 'folder-open-swing',
  folders: 'folders-deal',
  'git-branch': 'git-branch-sprout',
  'git-pull-request': 'git-pull-request-knock',
  globe: 'globe-spin',
  hexagon: 'hexagon-write',
  history: 'history-rewind',
  home: 'home-write',
  image: 'image-sunrise',
  inbox: 'inbox-take',
  info: 'info-drop',
  key: 'key-turn',
  layout: 'layout-arrange',
  link: 'link-connect',
  lock: 'lock-open-close',
  maximize: 'maximize-spring',
  menu: 'menu-x',
  message: 'message-typing',
  'message-dots': 'message-dots-hop',
  messages: 'messages-reply',
  mic: 'mic-level',
  minimize: 'minimize-fold',
  'more-horizontal': 'more-horizontal-wave',
  'more-vertical': 'more-vertical-menu',
  package: 'package-open',
  paperclip: 'paperclip-write',
  'pause-circle': 'pause-circle-halt',
  pencil: 'pencil-write',
  pin: 'pin-stick',
  play: 'play-pause',
  redo: 'redo-forward',
  refresh: 'refresh-chase',
  reply: 'reply-cast',
  search: 'search-scan',
  send: 'send-fly',
  settings: 'settings-ratchet',
  shield: 'shield-raise',
  'sidebar-collapse': 'sidebar-collapse-slide',
  'sidebar-expand': 'sidebar-expand-open',
  'sidebar-right-collapse': 'sidebar-right-collapse-close',
  'sidebar-right-expand': 'sidebar-right-expand-open',
  sort: 'sort-swap',
  sparkles: 'sparkles-spark',
  squirrel: 'squirrel-alert',
  stop: 'stop-brake',
  'stop-circle': 'stop-circle-latch',
  strikethrough: 'strikethrough-strike',
  sun: 'sun-moon',
  sync: 'sync-chase',
  target: 'target-hit',
  terminal: 'terminal-type',
  trash: 'trash-drop',
  turtle: 'turtle-hide',
  upload: 'upload-launch',
  volume: 'volume-pulse',
  watch: 'watch-set',
  'window-maximize': 'window-maximize-grow',
  'window-minimize': 'window-minimize-shrink',
  'window-restore': 'window-restore-toggle',
  'x-circle': 'x-circle-shake',
  'zoom-in': 'zoom-in-grow',
  'zoom-out': 'zoom-out-shrink'
})

// Truthful Codicon aliases. Top-right window controls (chrome-*), bare close,
// spinners and brand marks stay original glyphs.
const GENTLEFACE_ALIASES = Object.freeze({
  attach: 'paperclip-write',
  'bell-slash': 'bell-off-strike',
  'check-all': 'check-double-write',
  clippy: 'clipboard-clip',
  'cloud-off': 'cloud-off-strike',
  comment: 'message-typing',
  'comment-discussion': 'messages-reply',
  edit: 'pencil-write',
  ellipsis: 'more-horizontal-wave',
  'eye-closed': 'eye-off-strike',
  folder: 'folder-open-swing',
  'folder-opened': 'folder-open-swing',
  gear: 'settings-ratchet',
  'kebab-vertical': 'more-vertical-menu',
  'link-external': 'external-link-out',
  'link-off': 'link-off-strike',
  'mic-off': 'mic-off-strike',
  mute: 'volume-off-strike',
  plug: 'package-open',
  robot: 'bot-signal',
  'settings-gear': 'settings-ratchet',
  sparkle: 'sparkles-spark',
  'symbol-misc': 'link-connect',
  'sync-ignored': 'sync-off-strike',
  unmute: 'volume-pulse'
})

// Portal shell pixel-icon aliases (data-pixel-icon on ShellIcon / Lucide / Tabler SVGs).
const GENTLEFACE_PIXEL_ALIASES = Object.freeze({
  'bell-off': 'bell-off-strike',
  'bell-ring': 'bell-ring',
  blocks: 'package-open',
  'book-open': 'files-fan',
  box: 'package-open',
  'checkbox-on': 'check-write',
  'circle-info': 'info-drop',
  'colors-swatch': 'sun-moon',
  'comment-text': 'message-typing',
  'date-time': 'watch-set',
  'eye-off': 'eye-off-strike',
  'file-text': 'file-corner',
  folder: 'folder-open-swing',
  lightbulb: 'brain-pulse',
  'map-pin': 'pin-stick',
  'message-plus': 'message-typing',
  'message-text': 'message-typing',
  modem: 'globe-spin',
  plug: 'package-open',
  robot: 'bot-signal',
  'settings-2': 'settings-ratchet',
  'settings-cog': 'settings-ratchet',
  'sliders-horizontal': 'settings-ratchet',
  'sort-horizontal': 'sort-swap',
  'stop-solid': 'stop-brake',
  unlink: 'link-off-strike',
  'volume-2': 'volume-pulse',
  'volume-x': 'volume-off-strike'
})

// Settings category-only mappings for icons whose pixel-icon glyph differs from
// their Settings meaning (e.g., billing uses Users, models/providers uses Zap).
const GENTLEFACE_SETTINGS_PIXEL_ALIASES = Object.freeze({
  users: 'credit-card-swipe',
  zap: 'sparkles-spark'
})

const GF_CONTROL_SELECTOR =
  'button, a, [role="button"], [role="menuitem"], [role="tab"], [role="option"], [role="treeitem"], [role="switch"], [role="checkbox"], [role="radio"], summary, label'
const GF_ICON_SELECTOR = '.codicon, [data-pixel-icon], .portal-rail-robot'
const GF_SIDEBARS = '[data-slot="global-nav"], .portal-sidebar'
const GF_LANDING = '[data-chat-surface][data-chat-landing="true"]'
const GF_REGIONS = `${GF_SIDEBARS}, ${GF_LANDING}`
const GF_POPUPS = '[data-slot="composer-completion-drawer"], [data-model-picker-portal], [data-radix-popper-content-wrapper], [role="menu"], [role="listbox"], [role="dialog"], [role="alertdialog"]'
const GF_SETTINGS_ROW_SELECTOR = '.settings-home-row, [data-tour="overlay-nav"]'
const GF_SVG_NS = 'http://www.w3.org/2000/svg'
const GF_SMIL_TAGS = new Set(['animate', 'animatetransform', 'animatemotion', 'set'])
const GF_FORBIDDEN_TAGS = new Set(['script', 'foreignobject', 'iframe', 'object', 'embed', 'style', 'a', 'image'])
const GF_ID_REF_ATTRS = ['mask', 'clip-path', 'fill', 'stroke', 'filter']
const GF_EXCLUDED_NAMES = new Set([
  'loading',
  'chrome-close',
  'chrome-minimize',
  'chrome-maximize',
  'chrome-restore',
  'close'
])
const GF_EXCLUDED_PIXEL_NAMES = new Set(['loader', 'close', 'github'])

function lookupGentlefaceMotion(name, map) {
  return Object.prototype.hasOwnProperty.call(map, name) ? map[name] : null
}

function resolveGentlefaceMotion(el) {
  if (!(el instanceof Element)) return null
  if (el.hasAttribute('data-ultraviolet-gf') || el.closest('[data-ultraviolet-gf-skip], [data-window-controls]')) return null
  if (el.classList.contains('codicon-modifier-spin') || el.classList.contains('animate-spin')) return null
  if (!GENTLEFACE_MOTIONS || typeof GENTLEFACE_MOTIONS !== 'object' || Array.isArray(GENTLEFACE_MOTIONS)) return null

  let motionKey = null

  if (el.classList.contains('portal-rail-robot')) {
    motionKey = 'bot-signal'
  } else if (el.classList.contains('codicon')) {
    let name = ''
    for (const cls of el.classList) {
      if (!cls.startsWith('codicon-') || cls.startsWith('codicon-modifier-')) continue
      name = cls.slice(8)
      break
    }
    if (name) {
      if (GF_EXCLUDED_NAMES.has(name)) return null
      motionKey = lookupGentlefaceMotion(name, GENTLEFACE_EXACT) || lookupGentlefaceMotion(name, GENTLEFACE_ALIASES)
    }
  }

  if (!motionKey) {
    const pixelName = el.getAttribute('data-pixel-icon')
    if (pixelName) {
      if (GF_EXCLUDED_PIXEL_NAMES.has(pixelName)) return null
      if (el.closest(GF_SETTINGS_ROW_SELECTOR)) {
        motionKey = lookupGentlefaceMotion(pixelName, GENTLEFACE_SETTINGS_PIXEL_ALIASES)
      }
      motionKey ||=
        lookupGentlefaceMotion(pixelName, GENTLEFACE_EXACT) ||
        lookupGentlefaceMotion(pixelName, GENTLEFACE_ALIASES) ||
        lookupGentlefaceMotion(pixelName, GENTLEFACE_PIXEL_ALIASES)
    }
  }

  if (!motionKey || !Object.prototype.hasOwnProperty.call(GENTLEFACE_MOTIONS, motionKey)) return null
  return motionKey
}

function parseValidatedGentlefaceSvg(motionKey, cache) {
  if (cache.has(motionKey)) return cache.get(motionKey)
  const entry = GENTLEFACE_MOTIONS[motionKey]
  if (
    !entry ||
    typeof entry !== 'object' ||
    typeof entry.icon !== 'string' ||
    !entry.icon ||
    typeof entry.duration !== 'number' ||
    !Number.isFinite(entry.duration) ||
    entry.duration <= 0 ||
    typeof entry.svg !== 'string' ||
    !entry.svg.trim().startsWith('<svg')
  ) {
    cache.set(motionKey, null)
    return null
  }
  let doc
  try {
    doc = new DOMParser().parseFromString(entry.svg, 'image/svg+xml')
  } catch {
    cache.set(motionKey, null)
    return null
  }
  const root = doc.documentElement
  if (
    !root ||
    root.localName !== 'svg' ||
    root.namespaceURI !== GF_SVG_NS ||
    doc.querySelector('parsererror')
  ) {
    cache.set(motionKey, null)
    return null
  }
  let hasSmil = false
  const nodes = [root, ...root.querySelectorAll('*')]
  for (const node of nodes) {
    const tag = node.localName.toLowerCase()
    if (GF_FORBIDDEN_TAGS.has(tag)) {
      cache.set(motionKey, null)
      return null
    }
    if (GF_SMIL_TAGS.has(tag)) hasSmil = true
    for (const attr of Array.from(node.attributes)) {
      const attrName = attr.name.toLowerCase()
      const attrVal = attr.value.trim()
      if (attrName.startsWith('on') || /javascript:/i.test(attrVal)) {
        cache.set(motionKey, null)
        return null
      }
      if ((attrName === 'href' || attrName === 'xlink:href') && attrVal && !attrVal.startsWith('#')) {
        cache.set(motionKey, null)
        return null
      }
    }
  }
  if (!hasSmil) {
    cache.set(motionKey, null)
    return null
  }
  // Allow CSS / copied utility classes to size the icon to match the Codicon.
  root.removeAttribute('width')
  root.removeAttribute('height')
  cache.set(motionKey, root)
  return root
}

function namespaceSvgIds(svg, prefix) {
  const idMap = new Map()
  for (const node of svg.querySelectorAll('[id]')) {
    const oldId = node.getAttribute('id')
    if (!oldId) continue
    const newId = `${prefix}${oldId}`
    idMap.set(oldId, newId)
    node.setAttribute('id', newId)
  }
  if (!idMap.size) return
  for (const node of [svg, ...svg.querySelectorAll('*')]) {
    for (const attr of GF_ID_REF_ATTRS) {
      const val = node.getAttribute(attr)
      if (!val || !val.includes('#')) continue
      const next = val.replace(/url\(#([^)]+)\)/g, (m, id) => (idMap.has(id) ? `url(#${idMap.get(id)})` : m))
      if (next !== val) node.setAttribute(attr, next)
    }
    for (const hrefAttr of ['href', 'xlink:href']) {
      const val = node.getAttribute(hrefAttr)
      if (val && val.startsWith('#') && idMap.has(val.slice(1))) {
        node.setAttribute(hrefAttr, `#${idMap.get(val.slice(1))}`)
      }
    }
  }
}

function pauseAndResetSvg(svg) {
  if (!svg) return
  try {
    if (typeof svg.pauseAnimations === 'function') svg.pauseAnimations()
    if (typeof svg.setCurrentTime === 'function') svg.setCurrentTime(0)
  } catch {
    // Ignore detached or unsupported SVG timeline errors.
  }
}

function playSvg(svg) {
  if (!svg) return
  try {
    if (typeof svg.setCurrentTime === 'function') svg.setCurrentTime(0)
    if (typeof svg.unpauseAnimations === 'function') svg.unpauseAnimations()
  } catch {
    // Ignore detached or unsupported SVG timeline errors.
  }
}

function syncIconPresentation(source, svg) {
  const classes = ['ultraviolet-gf-icon']
  for (const cls of source.classList) {
    if (cls === 'codicon' || cls.startsWith('codicon-') || cls === 'portal-rail-robot' || cls === 'bg-current') continue
    classes.push(cls)
  }
  svg.setAttribute('class', classes.join(' '))

  if (source.style && svg.style) {
    if (source.style.fontSize) svg.style.fontSize = source.style.fontSize
    else svg.style.removeProperty?.('font-size')
    if (source.style.color) svg.style.color = source.style.color
    else svg.style.removeProperty?.('color')
  }

  const ariaLabel = source.getAttribute('aria-label')
  const ariaLabelledBy = source.getAttribute('aria-labelledby')
  const role = source.getAttribute('role')
  if (ariaLabel || ariaLabelledBy) {
    svg.removeAttribute('aria-hidden')
    if (ariaLabel) svg.setAttribute('aria-label', ariaLabel)
    else svg.removeAttribute('aria-label')
    if (ariaLabelledBy) svg.setAttribute('aria-labelledby', ariaLabelledBy)
    else svg.removeAttribute('aria-labelledby')
    svg.setAttribute('role', role || 'img')
  } else {
    svg.setAttribute('aria-hidden', 'true')
    svg.removeAttribute('aria-label')
    svg.removeAttribute('aria-labelledby')
    svg.removeAttribute('role')
  }
  svg.setAttribute('focusable', 'false')
}

function gentlefaceIcons(ctx) {
  const root = document.documentElement
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const templateCache = new Map()
  const mounted = new Map() // source Element -> { motionKey, svg }
  let uid = 0
  let active = false
  let bodyObserver = null
  let rafSync = 0
  const pendingNodes = new Set()

  const unmountSource = source => {
    const record = mounted.get(source)
    if (!record) return
    mounted.delete(source)
    pauseAndResetSvg(record.svg)
    record.svg.remove()
    source.removeAttribute('data-ultraviolet-gf-hidden')
  }

  const unmountAll = () => {
    for (const source of Array.from(mounted.keys())) unmountSource(source)
  }

  const pauseAll = () => {
    for (const { svg } of mounted.values()) pauseAndResetSvg(svg)
  }

  const inIconRegion = el => !!el.closest(GF_SIDEBARS) || (
    !root.hasAttribute('data-route-covered') && !!el.closest(GF_LANDING) && !el.closest('[data-popped-out]')
  )
  const canAnimate = el => inIconRegion(el) && !el.closest(GF_POPUPS)

  const syncElement = el => {
    if (!active || !el.isConnected || !canAnimate(el)) {
      unmountSource(el)
      return
    }
    const control = el.closest(GF_CONTROL_SELECTOR)
    const motionKey = control ? resolveGentlefaceMotion(el) : null
    const existing = mounted.get(el)
    if (!motionKey) {
      if (existing) unmountSource(el)
      return
    }
    if (existing && existing.motionKey === motionKey && existing.svg.isConnected && existing.svg.previousElementSibling === el) {
      syncIconPresentation(el, existing.svg)
      return
    }
    if (existing) unmountSource(el)
    const template = parseValidatedGentlefaceSvg(motionKey, templateCache)
    if (!template) return
    const clone = document.importNode(template, true)
    clone.setAttribute('data-ultraviolet-gf', motionKey)
    namespaceSvgIds(clone, `ugf-${++uid}-`)
    syncIconPresentation(el, clone)
    el.setAttribute('data-ultraviolet-gf-hidden', '1')
    el.after(clone)
    pauseAndResetSvg(clone)
    mounted.set(el, { motionKey, svg: clone })
  }

  const scanSubtree = node => {
    if (!canAnimate(node)) return
    if (node.matches(GF_ICON_SELECTOR)) syncElement(node)
    for (const el of node.querySelectorAll(GF_ICON_SELECTOR)) syncElement(el)
  }

  const sweepOutOfScope = () => {
    for (const [source, record] of mounted.entries()) {
      if (!source.isConnected || !record.svg.isConnected || !canAnimate(source)) unmountSource(source)
    }
  }

  const flushPending = () => {
    rafSync = 0
    if (!active) {
      pendingNodes.clear()
      return
    }
    sweepOutOfScope()
    for (const node of pendingNodes) {
      if (node.isConnected) scanSubtree(node)
    }
    pendingNodes.clear()
  }

  const scheduleScan = node => {
    if (!(node instanceof Element)) return
    pendingNodes.add(node)
    rafSync ||= requestAnimationFrame(flushPending)
  }

  const ownedSvgsFor = control => {
    const svgs = []
    for (const svg of control.querySelectorAll('svg[data-ultraviolet-gf]')) {
      if (svg.closest(GF_CONTROL_SELECTOR) === control) svgs.push(svg)
    }
    return svgs
  }

  const onPointerOver = event => {
    if (!active || reducedMotion.matches) return
    if (event.pointerType && event.pointerType !== 'mouse') return
    if (!(event.target instanceof Element)) return
    const control = event.target.closest(GF_CONTROL_SELECTOR)
    if (!control) return
    if (event.relatedTarget instanceof Node && control.contains(event.relatedTarget)) return
    if (control.matches(':disabled, [aria-disabled="true"]')) return
    for (const svg of ownedSvgsFor(control)) playSvg(svg)
  }

  const onPointerOut = event => {
    if (!active) return
    if (!(event.target instanceof Element)) return
    const control = event.target.closest(GF_CONTROL_SELECTOR)
    if (!control) return
    if (event.relatedTarget instanceof Node && control.contains(event.relatedTarget)) return
    for (const svg of ownedSvgsFor(control)) pauseAndResetSvg(svg)
  }

  const onReducedMotionChange = () => {
    if (reducedMotion.matches) pauseAll()
  }

  const onVisibilityChange = () => {
    if (document.hidden) pauseAll()
  }

  const startBodyObserver = () => {
    if (bodyObserver || !document.body) return
    bodyObserver = new MutationObserver(records => {
      let sweep = false
      for (const record of records) {
        const target = record.target
        if (!(target instanceof Element)) continue
        if (record.type === 'attributes') {
          if (record.attributeName === 'data-chat-landing' && target.hasAttribute('data-chat-surface')) {
            scheduleScan(target)
          } else if (mounted.has(target) || (target.matches(GF_ICON_SELECTOR) && canAnimate(target))) {
            scheduleScan(target)
          }
          continue
        }
        if (target.closest(GF_POPUPS)) continue
        const inRegion = inIconRegion(target)
        if (!inRegion && target.closest('[data-chat-surface]')) continue
        for (const node of record.removedNodes) {
          if (!(node instanceof Element) || node.matches(GF_POPUPS) || node.hasAttribute('data-ultraviolet-gf')) continue
          if (inRegion || node.matches(GF_REGIONS) || node.querySelector(GF_REGIONS)) sweep = true
        }
        for (const node of record.addedNodes) {
          if (!(node instanceof Element) || node.matches(GF_POPUPS) || node.hasAttribute('data-ultraviolet-gf')) continue
          if (inRegion || node.matches(GF_REGIONS)) {
            scheduleScan(node)
          } else {
            for (const region of node.querySelectorAll(GF_REGIONS)) scheduleScan(region)
          }
        }
      }
      if (sweep) {
        rafSync ||= requestAnimationFrame(flushPending)
      }
    })
    bodyObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'data-pixel-icon', 'style', 'aria-label', 'aria-labelledby', 'role', 'data-chat-landing']
    })
  }

  const stopBodyObserver = () => {
    if (!bodyObserver) return
    bodyObserver.disconnect()
    bodyObserver = null
  }

  const syncTheme = () => {
    const nextActive = isUltraviolet(root.dataset.hermesTheme ?? '')
    if (nextActive === active) {
      if (active) {
        sweepOutOfScope()
        for (const landing of document.querySelectorAll(GF_LANDING)) scanSubtree(landing)
      }
      return
    }
    active = nextActive
    if (active) {
      startBodyObserver()
      for (const region of document.querySelectorAll(GF_REGIONS)) scanSubtree(region)
    } else {
      cancelAnimationFrame(rafSync)
      rafSync = 0
      pendingNodes.clear()
      stopBodyObserver()
      unmountAll()
    }
  }

  const rootObserver = new MutationObserver(syncTheme)
  rootObserver.observe(root, { attributes: true, attributeFilter: ['data-hermes-theme', 'data-route-covered'] })

  const off = [
    ctx.addEventListener(document, 'pointerover', onPointerOver),
    ctx.addEventListener(document, 'pointerout', onPointerOut),
    ctx.addEventListener(reducedMotion, 'change', onReducedMotionChange),
    ctx.addEventListener(document, 'visibilitychange', onVisibilityChange)
  ]

  syncTheme()

  return () => {
    active = false
    cancelAnimationFrame(rafSync)
    rafSync = 0
    pendingNodes.clear()
    rootObserver.disconnect()
    stopBodyObserver()
    for (const dispose of off.splice(0)) dispose()
    unmountAll()
  }
}

/* ── New-chat device / agent label ───────────────────────────────────────── */

// On a new chat, show a compact "Device / Agent" line above the composer in place
// of "Welcome back.". Only the focused pane uses the active sidebar group;
// another pane uses its own target and any labels cached for that target.
function landingTarget() {
  const root = document.documentElement
  const targetCache = new Map()
  let raf = 0

  const parseActiveTarget = surface => {
    const key = surface.getAttribute('data-composer-target') || ''
    const activeGroup = surface.hasAttribute('data-chat-unfocused') ? null : (
      document.querySelector('[data-slot="agent-group"][aria-current="true"]') ||
      document.querySelector('[data-slot="agent-heading"][data-active-agent]')?.closest('[data-slot="agent-group"]')
    )
    if (activeGroup) {
      const aria = (activeGroup.getAttribute('aria-label') || '').trim()
      const parts = aria.split(/\s*·\s*/).filter(Boolean)
      let agent = parts[0] || ''
      let device = parts.slice(1).join(' · ') || ''
      if (!device) {
        const machineRow = activeGroup.closest('[data-slot="gateway-group"]')?.querySelector('.portal-machine-row')
        device = (machineRow?.textContent || '').trim().split(/\s+/)[0] || ''
      }
      if (agent || device) {
        const resolved = { device, agent }
        if (key) targetCache.set(key, resolved)
        return resolved
      }
    }
    if (key && targetCache.has(key)) return targetCache.get(key)
    if (key && key.includes('::')) {
      const [rawDevice, rawAgent] = key.split('::')
      const fmt = s => (s === 'local' ? 'Local' : s === 'default' ? 'Default' : s)
      return { device: fmt(rawDevice || ''), agent: fmt(rawAgent || '') }
    }
    return null
  }

  const removeAll = () => {
    for (const el of document.querySelectorAll('[data-ultraviolet-landing-target="1"]')) el.remove()
  }

  const sync = () => {
    raf = 0
    if (!isPortalTheme(root)) {
      removeAll()
      return
    }
    const activeDocks = new Set()
    for (const surface of document.querySelectorAll('[data-chat-surface][data-chat-landing="true"]')) {
      const dock = surface.querySelector('[data-slot="composer-dock"]')
      const composerRoot = dock?.querySelector('[data-slot="composer-root"]')
      if (!dock || !composerRoot) continue
      const info = parseActiveTarget(surface)
      if (!info || (!info.device && !info.agent)) continue
      activeDocks.add(dock)
      let label = dock.querySelector('[data-ultraviolet-landing-target="1"]')
      if (!label) {
        label = document.createElement('div')
        label.className = 'ultraviolet-landing-target'
        label.setAttribute('data-ultraviolet-landing-target', '1')
        const deviceSpan = document.createElement('span')
        deviceSpan.className = 'ultraviolet-landing-device'
        const sepSpan = document.createElement('span')
        sepSpan.className = 'ultraviolet-landing-sep'
        sepSpan.setAttribute('aria-hidden', 'true')
        sepSpan.textContent = '/'
        const agentSpan = document.createElement('span')
        agentSpan.className = 'ultraviolet-landing-agent'
        label.append(deviceSpan, sepSpan, agentSpan)
        composerRoot.before(label)
      }
      const [deviceSpan, sepSpan, agentSpan] = label.children
      if (deviceSpan && deviceSpan.textContent !== info.device) deviceSpan.textContent = info.device
      if (agentSpan && agentSpan.textContent !== info.agent) agentSpan.textContent = info.agent
      if (sepSpan) sepSpan.hidden = !(info.device && info.agent)
    }
    for (const el of document.querySelectorAll('[data-ultraviolet-landing-target="1"]')) {
      if (!activeDocks.has(el.parentNode)) el.remove()
    }
  }

  const schedule = () => {
    raf ||= requestAnimationFrame(sync)
  }

  const rootObs = new MutationObserver(schedule)
  rootObs.observe(root, { attributes: true, attributeFilter: ['data-hermes-theme', 'data-shell'] })
  const bodyObs = new MutationObserver(records => {
    for (const r of records) {
      if (r.type === 'attributes') {
        schedule()
        return
      }
      for (const n of [...r.addedNodes, ...r.removedNodes]) {
        if (n instanceof Element && !n.hasAttribute('data-ultraviolet-landing-target')) {
          schedule()
          return
        }
      }
    }
  })
  if (document.body) {
    bodyObs.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-chat-landing', 'data-chat-unfocused', 'aria-current', 'aria-label', 'data-active-agent', 'data-composer-target']
    })
  }
  sync()

  return () => {
    cancelAnimationFrame(raf)
    raf = 0
    rootObs.disconnect()
    bodyObs.disconnect()
    removeAll()
  }
}

/* ── The theme ───────────────────────────────────────────────────────────── */

const THEME = {
  name: NAME,
  label: PLUGIN.name,
  description: 'Warm near-black and vivid violet, with Inter, Mona Sans and IBM Plex Mono',
  colors: LIGHT,
  darkColors: DARK,
  typography: TYPOGRAPHY,
  terminal: LIGHT_TERMINAL,
  darkTerminal: DARK_TERMINAL,
  customCSS: CSS
}

export default {
  id: PLUGIN.id,
  name: PLUGIN.name,
  register(ctx) {
    ctx.register({ id: NAME, area: THEMES_AREA, data: THEME })
    ctx.onDispose(accentPicker(ctx))
    ctx.onDispose(wingBackdrop(ctx))
    ctx.onDispose(printInks())
    ctx.onDispose(gentlefaceIcons(ctx))
    ctx.onDispose(landingTarget())
  }
}
