---
version: alpha
name: AI Upskilling Design System
description: A bold, friendly design system with a lavender primary, black text and pill-shaped actions.
colors:
  primary: "#A29AFF"
  on-primary: "#000000"
  secondary: "#000000"
  on-secondary: "#FFFFFF"
  accent: "#785AF2"
  tint: "#DEDBFF"
  highlight: "#FFF400"
  background: "#F7F7F7"
  surface: "#FFFFFF"
  on-surface: "#000000"
typography:
  h1:
    fontFamily: Figtree
    fontSize: 56px
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: -1.4px
  h2:
    fontFamily: Figtree
    fontSize: 48px
    fontWeight: 800
    lineHeight: 1.1
  body-lg:
    fontFamily: Figtree
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: Figtree
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Figtree
    fontSize: 16px
    fontWeight: 600
    lineHeight: 2
rounded:
  sm: 6px
  card: 24px
  pill: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: 4px 24px
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: 4px 24px
  button-disabled:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: 4px 24px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body}"
    rounded: "{rounded.card}"
    padding: 24px
  card-muted:
    backgroundColor: "{colors.background}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.card}"
    padding: 24px
  card-featured-bar:
    backgroundColor: "{colors.highlight}"
    height: 4px
  card-tag:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: 4px 8px
  card-title:
    textColor: "{colors.on-surface}"
    typography: "{typography.body-lg}"
  card-action:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.accent}"
    typography: "{typography.label}"
---

# AI Upskilling Design System

## Overview

Bold, friendly and uncluttered. The look is a calm lavender on light neutral grounds, with black text for maximum legibility and pill-shaped actions that invite a click. Voice is plain, direct and warm: short sentences, active verbs, "you" for the reader, sentence case everywhere. Say what something does, not how great it is.

## Colors

- **Primary (#A29AFF):** lavender. Fills the single most important action per view. Always carries **black** text (`on-primary`).
- **Secondary (#000000):** black, for dark buttons and strong contrast. Carries white text (`on-secondary`).
- **Accent (#785AF2):** deep violet, for text actions and links on light surfaces.
- **Tint (#DEDBFF):** pale lavender for tags, chips and disabled controls.
- **Highlight (#FFF400):** yellow, as a text or marker accent only, never as a large background.
- **Background (#F7F7F7)** and **Surface (#FFFFFF):** the page and the cards that sit on it. **On-surface (#000000)** is the text color on both.

White text on lavender is about 2.4:1 and fails WCAG AA. Black on lavender is about 8.6:1.

## Typography

**Figtree** is used everywhere (a stand-in for the brand's Proxima Nova). Headings are ExtraBold (800): h1 56px with -1.4px tracking, h2 48px. Body text is Regular (400) at 16-18px. Labels and buttons are SemiBold (600) at 16px.

## Layout

A 4px base scale: 4, 8, 16 and 24px. Cards use 24px inner padding and 16px between their parts. Buttons use 4px vertical and 24px horizontal padding.

## Elevation & Depth

Flat. Hierarchy comes from color contrast (white cards on a light grey page, a yellow bar on a featured card), not shadows.

## Shapes

Buttons and tags are pills (9999px). Cards use a 24px radius. Small elements use 6px. Do not mix pill and square buttons in one view.

## Components

- **Button:** primary (lavender, black text), secondary (black, white text) and disabled (tint, 60% opacity). Pill shape, label type.
- **Card:** a surface with 24px radius and slots for a tag, title, body and action. Styles: default (surface), muted (background) and featured (adds a 4px highlight bar at the top). The action is a text link in the accent color.

## Iconography

Use Lucide icons: 24px, 2px stroke, round caps and joins, drawn in the current text color. Do not use emoji or text glyphs as icons.

## Do's and Don'ts

- Do use black text on lavender buttons.
- Do keep one primary button per view.
- Do use pill buttons and 24px rounded cards consistently.
- Do use yellow only as a text accent or a thin marker.
- Don't put white text on lavender.
- Don't mix pill and square buttons on one page.
- Don't use emoji or text glyphs as icons.
- Don't hardcode hex values in code: use the tokens.
