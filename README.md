# Hermes Ultraviolet

A custom fork of [Adolanium’s Ultramarine](https://github.com/Adolanium/hermes-ultramarine) with a pointer-reactive dithered backdrop, Gentleface icons that animate on hover, and translucent chat surfaces. The original wing, warm grays, and compact typography are still here. Pick any accent color to make it yours.

Currently working on performance fixes.

[Install Hermes Ultraviolet](#install) · [See what changed](#what-changed-in-this-fork)

![Hermes Ultraviolet’s new-chat screen with a violet dithered wing above the translucent composer](UV%20Media/New%20Chat%20UV.png)

| Blue accent | Red accent |
| --- | --- |
| ![Blue dithered wing and blue-accented chat controls](UV%20Media/New%20Chat%20Blue.png) | ![Red dithered wing and red-accented chat controls](UV%20Media/New%20Chat%20Red.png) |

## Install

Use a current version of [Hermes Desktop](https://hermes-agent.nousresearch.com/docs/user-guide/desktop) with the **redesigned interface** enabled under **Settings → Appearance**. This is a Desktop theme, not a terminal skin. There is no build step and the plugin has no Python or Node dependencies.

1. On the computer running Hermes Desktop, run this in a terminal where the `hermes` command is available:

   ```sh
   hermes plugins install mjushkev/hermes-ultraviolet --enable
   ```

   Use the full `mjushkev/hermes-ultraviolet` name. The custom-source notice is expected: this fork is not reviewed by the Hermes plugin catalog.

2. In Desktop, select **Hermes Ultraviolet** under **Settings → Appearance → Theme**, or enter `/skin ultraviolet` in the chat composer. If it does not show up, check that **Hermes Ultraviolet** (`hermes-ultraviolet`) is enabled under **Capabilities → Plugins**, then run **Reload desktop plugins** from the command palette or restart Desktop.

**Already using Ultramarine?** You can keep it installed. Hermes Ultraviolet is a separate theme. Choose either one in **Appearance**.

**Compatibility:** The full design targets recent builds of the redesigned Desktop interface. Classic mode keeps the base palette, fonts, and corners but lacks the redesigned chat layout and backdrop. The animated backdrop needs WebGL. The screenshots are from Windows; macOS and Linux rendering of this fork have not been verified.

## What changed in this fork

| Area | Changes |
| --- | --- |
| **Backdrop and wing** | One dithered backdrop spans the redesigned window, including the navigation rail, title bar, chat, and settings pages. A low-contrast wave moves through it, and the pointer leaves a soft trail. The wing stays in the new-chat area and fades out when the conversation starts; the backdrop stays. |
| **New chat** | A compact **Device / Agent** line replaces the welcome greeting above the composer. |
| **Composer** | A lightly accent-tinted, translucent surface replaces the dark shadow and the cutout in the backdrop. The placeholder and typed text share the same size, 1 pt below the app default, and scale together. The Git project row has a clearer divider and spacing. The send and dictate icons are larger and better centered. |
| **Messages and selection** | Your message bubbles are translucent with background blur. Sticky prompts lose the opaque shadow underneath. Selected chats and navigation rows use a solid accent fill. |
| **Icons and window controls** | Mapped Gentleface icons animate when you hover over their control, not just the glyph. Coverage includes chat, project, navigation, composer, and Settings icons. Unmapped icons keep their originals. Sidebar and Settings glyphs are larger; Windows window controls retain their original styling with slightly larger glyphs. |
| **Color and layout** | Softer accent fills, focus and selection colors in light and dark modes. The settings header divider no longer overlaps the content below it. |

### Change the accent

The default accent and the second swatch (**Violet**) are both **`#8700FF`**. The first swatch still selects Blue. Go to **Settings → Appearance → Theme → Custom** to preview any sRGB color. The picker remembers your choice locally. Select a swatch or **Use preset** to leave the custom color. The wing, backdrop, and accents follow your choice.

## Under the hood

- The theme is a single [Desktop plugin](desktop/plugin.js) using CSS and a WebGL canvas. It reads the wing image from Hermes Desktop’s own bundle and ships the Gentleface SVG animations inline. Reduced-motion preferences are respected.
- The plugin reads the Desktop UI state it needs for styling, icon placement, and the Device / Agent label. It stores the custom accent and whether you explicitly chose Blue. It does not send pointer or chat data anywhere. The theme uses Google Fonts for Inter and IBM Plex Mono, with offline fallbacks; Mona Sans comes from the app.
- Run `node desktop/gentleface.test.mjs` to check the bundled icon mappings, hover lifecycle, and sizing rules. This is a direct GitHub install, not a catalog submission. Catalog validation flags the DOM hooks used by the custom picker, icon replacements, and landing label.

## Credits and license

Original Ultramarine by [Adolanium](https://github.com/Adolanium/hermes-ultramarine); fork customizations by [mjushkev](https://github.com/mjushkev). [Gentleface](https://gentleface.com/) motion icons by Alexander Kiselev ([license and notices](desktop/gentleface/LICENSE.txt)). The wing artwork belongs to Hermes Desktop and is not redistributed as a standalone asset.

The project is [MIT licensed](LICENSE). Unofficial; not affiliated with Nous Research.
