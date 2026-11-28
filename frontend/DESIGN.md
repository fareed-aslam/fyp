# Agentic OS visual system

## Direction

Present opportunity discovery as a founder's research workspace. Use a warm public canvas, a dense but readable interactive evidence preview, and a dark decision section to give the transition from research to judgment a visual cue.

## Type and color

Use the local Segoe UI system stack for display and body, with 650–750 weight on headings, 400–500 on prose, and system monospace for evidence identifiers. No font network request or bundled font license is needed. Display type scales from 2.75rem on small phones to 5.5rem on desktop, with a compact 1.01 line-height. Body text runs at 1rem–1.125rem and 1.55 line-height. Keep paragraphs under roughly 60 characters per line.

| Role | Token |
| --- | --- |
| Paper and surface | `#f8f7f2`, `#ffffff` |
| Ink and muted ink | `#192622`, `#4c5b55` |
| Border and focus | `#d7ded7`, `#1f6a54` |
| Brand and accent | `#133b32`, `#d5ed8c` |
| Evidence colors | Pale mint, pale sand and pale iris with dark text |
| Success, warning and error | `#176044`, `#7c4b12`, `#a02d41` |

## Layout and components

Use a 72rem content rail with 1–2rem gutters. Use a centered hero and broad interactive preview. Product and evidence sections use two-column editorial compositions with 56–96px vertical spacing. At 760px or below, stack editorial columns and show evidence controls above their details. At 420px, simplify the preview tabs and use full-width hero actions.

Use 10px control radii, 14–20px panel radii, and 44px minimum primary control height. Give the primary action a high-contrast filled surface. Use semantic links for navigation, real buttons for preview selection, native details for FAQ, and readable browser controls and existing validation in the founder workspace. Keep table-like evidence in labeled lists so it works on narrow screens. Give focus rings a 3px offset and keep keyboard navigation independent of motion.

Product visuals are authored HTML and CSS with a single Lucide icon family. The evidence preview is an illustrative example built from the pipeline's real stages. Warm surfaces and clear borders carry the hierarchy. Color identifies roles or data types and is paired with text.

## Motion

Use Framer Motion for the short hero entrance and the active evidence detail transition. Use GSAP ScrollTrigger for one-time section entrance travel of 14px. Use opacity and transform only. Controls use CSS transitions under 180ms. Respect reduced motion from first render using CSS, and bypass timeline creation when the setting is enabled. No pinned scroll or continuous animation.
