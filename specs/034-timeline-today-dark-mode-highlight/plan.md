# Implementation Plan: Timeline Current Day Highlighting in Dark Mode

**Branch**: `034-timeline-today-dark-mode-highlight` | **Date**: 2026-10-27 | **Spec**: [specs/034-timeline-today-dark-mode-highlight/spec.md](spec.md)

## Summary
Add semantic classes (`.timeline-day-header`, `.today`, `.weekend`, `.highlighted`) to day column headers in `AdminTimelinePage.tsx` and define distinct theme styles in `main.css`, ensuring today's column header is highlighted with green text/fill in both light and dark modes.

## Constitution Check
- **I. Test-First Engine & Invariants**: Full test suite and production build pass. **PASS**
- **II. Cultural Identity & High-Visibility Flags**: **PASS**
- **III. Self-Hosted Simplicity & Zero-Config**: **PASS**
- **IV. Human Override & Visual Highlighting**: Full visual contrast guaranteed in both themes. **PASS**

## Project Structure & File Roadmap
- `src/client/pages/AdminTimelinePage.tsx`: Apply `.timeline-day-header`, `.today`, `.weekend`, `.highlighted` to `th` and remove inline color styles.
- `src/client/styles/main.css`: Add styles for `.timeline-day-header` and `.today` in both light and dark themes.
