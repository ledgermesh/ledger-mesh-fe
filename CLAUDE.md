# Claude Code Instructions

@AGENTS.md

## Quick Checklist for Claude
- **Angular 22**: Standalone components (omit `standalone: true`), `ChangeDetectionStrategy.OnPush`, `inject()` DI, lazy routes (`loadComponent`).
- **Signals**: Use `signal()`, `computed()`, `input()`, `output()`, `model()`, `viewChild()`. Never use `@Input()` / `@Output()` or legacy `*ngIf` / `*ngFor`.
- **Styling**: Use Tailwind CSS v4 utility classes mapped to `--mat-sys-*` / `--app-*` tokens from `src/styles/_theme.scss` and `src/styles.scss`. Never hardcode hex colors in components.
- **Icons**: Use `matIconPrefix` inside `mat-form-field` and keep `mat-icon` dimensions matched to font size.
- **Verify**: Run `npm run build` and `npm test -- --watch=false` after changes.
