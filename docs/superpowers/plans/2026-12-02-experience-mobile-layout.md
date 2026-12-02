# Experience Mobile Layout Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Keep each experience date and company button on one mobile row with comfortable spacing.

**Architecture:** Adjust only the Tailwind utilities on the existing experience rows. Preserve the desktop flex layout, content, colors, and button component.

**Tech Stack:** React, Next.js, Tailwind CSS.

**Spec:** `docs/superpowers/specs/2026-12-02-experience-mobile-layout-design.md`

## Global Constraints

- Keep each date and company button side by side on mobile, including narrow screens.
- Keep the existing desktop layout, content, colors, and button styling.
- Add row spacing and readable line-height without changing the rest of the section.
- Use the existing React component and Tailwind utility conventions.

## Review Focus

- At 320px viewport width, all date/button pairs remain on one row without horizontal overflow; manually inspect the longest company label.
- At desktop widths, labels and buttons retain their existing placement and spacing; compare the desktop layout before and after.
- Button focus styling remains visible because the existing `Button` component remains in use; keyboard-tab through all company buttons.
- Date and button text remain vertically centered with readable line-height; inspect the mobile rows at a narrow viewport.
- The final experience description remains unaffected; check its spacing and wrapping after changing row utilities.

---

### Task 1: Adjust experience rows for mobile

**Files:**
- Modify: `src/components/Experience.tsx`

**Interfaces:**
- Consumes: Existing `Button` component and Tailwind utility classes.
- Produces: Mobile experience rows with dates left-aligned and buttons at the opposite end; desktop behavior remains unchanged.

- [ ] **Step 1: Update the four experience rows**

  Use a flex row with centered items and space between the date and button at mobile widths; retain the current `md:` desktop behavior. Remove the mobile date bottom margin, add consistent row padding/gap and readable line-height, and use compact mobile button padding/text sizing so the longest label fits at 320px.

- [ ] **Step 2: Verify responsive behavior**

  Run in PowerShell, using a process-local placeholder for the unrelated Resend
  build-time requirement:

  ```powershell
  $env:RESEND_API_KEY = 're_123'
  npm run build
  $buildExit = $LASTEXITCODE
  Remove-Item Env:\RESEND_API_KEY
  exit $buildExit
  ```

  Expected: Build completes successfully. Also inspect the experience section at
  320px and desktop widths: mobile date/button pairs remain on one line without
  overflow, and desktop placement is unchanged.
