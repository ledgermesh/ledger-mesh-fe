# GitHub Copilot Instructions

Follow the project rules in `AGENTS.md`. Key requirements:

- **Angular 22 Standalone**: No `NgModule`s; omit `standalone: true` (default). Always set `changeDetection: ChangeDetectionStrategy.OnPush` and use `inject()` for DI.
- **Signals**: Use `signal()`, `computed()`, `input()`, `output()`, `model()`, and `viewChild()`. Expose service signals with `.asReadonly()`.
- **Templates**: Use `@if`, `@for (...; track ...)`, `@switch`, `@defer`, and native `[class.*]` / `[style.*]` bindings. Never use `*ngIf`, `*ngFor`, `ngClass`, or `ngStyle`.
- **Styling (Material M3 + Tailwind v4)**: Keep all palette/theme tokens in `src/styles/_theme.scss` and reuse mapped `--mat-sys-*` / `--app-*` Tailwind classes (`bg-surface`, `bg-surface-elevated`, `text-on-surface`, `border-outline-variant`, `bg-cta`, `text-on-cta`). Avoid hardcoded hex colors in components.
- **TypeScript & Tests**: Strict typing (no `any`), Vitest (`npm test -- --watch=false`), and verify with `npm run build`.
