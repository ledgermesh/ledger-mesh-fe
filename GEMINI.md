# Gemini Instructions

Follow all engineering standards defined in `AGENTS.md` (the canonical rulebook for this repository).

## Core Non-Negotiable Rules
- **Modern Angular (v22)**: Standalone components only (no `NgModule`, omit redundant `standalone: true`), `ChangeDetectionStrategy.OnPush` on every component, `inject()` for dependency injection, and lazy-loaded routes (`loadComponent`).
- **Signals-first**: Use `signal()`, `computed()`, `linkedSignal()`, `effect()`, `input()`, `output()`, `model()`, and `viewChild()`. Avoid legacy `@Input()`, `@Output()`, `@ViewChild()`, and manual `.subscribe()` in components.
- **Built-in Control Flow**: Always use `@if`, `@else`, `@for (...; track ...)`, `@switch`, and `@defer` — never `*ngIf`, `*ngFor`, or `*ngSwitch`. Use native `[class.*]` / `[style.*]` bindings instead of `ngClass` / `ngStyle`.
- **Material M3 + Tailwind CSS v4**:
  - Keep all theme colors, `light-dark()` tokens, and `mat.theme(...)` overrides centralized in `src/styles/_theme.scss`.
  - Reuse mapped `--mat-sys-*` and `--app-*` Tailwind classes (`bg-surface`, `bg-surface-elevated`, `text-on-surface`, `border-outline-variant`, `bg-cta`, `text-on-cta`, `text-primary`) — never hardcode hex colors in component styles or templates.
  - Preserve `@layer theme, base, material, components, utilities;` in `src/styles.scss`.
  - Use `matIconPrefix` on prefix `<mat-icon>` elements in `<mat-form-field>`.
- **Verification**: Always validate edits with `npm run build` and `npm test -- --watch=false`.
