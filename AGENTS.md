# Ledger Mesh Frontend — Engineering & AI Agent Rules

This repository is a modern **Angular 22** application using **Standalone Components**, **Signals**, **SCSS**, **Angular Material (M3)**, **Tailwind CSS v4**, and **Vitest**.

All AI agents and contributors must follow these rules strictly.

---

## 1. Modern Angular Architecture

- **Standalone by default**: Never create `NgModule`s. Because `standalone: true` is the default in Angular 19+, omit redundant `standalone: true` in `@Component`, `@Directive`, and `@Pipe` decorators.
- **OnPush everywhere**: Every component MUST set `changeDetection: ChangeDetectionStrategy.OnPush`.
- **Functional DI**: Always use `inject()` instead of constructor parameter injection.
- **Lazy routing**: Define feature routes using `loadComponent` or `loadChildren` in `src/app/app.routes.ts`.
- **File & folder organization**:
  - `src/app/core/` — singleton services (`providedIn: 'root'`), interceptors, guards, models/DTOs.
  - `src/app/layouts/` — layout shell components (`auth-layout`, `main-layout`).
  - `src/app/features/` — domain feature pages and components.
  - `src/app/shared/` — reusable dumb/presentational components, directives, pipes.
- **Keep components lean**: Put API calls, business logic, and shared state in injectable services, not inside components.

---

## 2. Signals & Reactivity

- **Prefer Signals for state**:
  - Use `signal()` for mutable local/service state and expose public state via `.asReadonly()`.
  - Use `computed()` for all derived state. Never use `effect()` to synchronize state that can be expressed with `computed()` or `linkedSignal()`.
  - Use `effect()` only for true side effects (DOM/storage sync, logging, third-party integration).
- **Signal-based component APIs**:
  - Use `input()` / `input.required()`, `output()`, and `model()` instead of `@Input()` / `@Output()`.
  - Use `viewChild()` / `viewChildren()` and `contentChild()` / `contentChildren()` instead of `@ViewChild()` / `@ContentChild()`.
- **RxJS interoperability**:
  - Use RxJS for HTTP streams and complex async event orchestration (`switchMap`, `debounceTime`, etc.), and bridge to templates with `toSignal()` / `rxResource()` rather than manual `.subscribe()` in components.
  - Always clean up subscriptions (`takeUntilDestroyed()`) if subscribing manually.

---

## 3. Templates & Built-in Control Flow

- **Built-in control flow only**: Always use `@if`, `@else`, `@for (...; track ...)`, `@switch`, and `@defer`. Never use legacy `*ngIf`, `*ngFor`, or `*ngSwitch`.
- **Mandatory `track`**: Every `@for` loop must provide a stable `track` expression (e.g., `track item.id`).
- **Native bindings**: Prefer `[class.foo]="cond"` and `[style.color]="val"` over `ngClass` and `ngStyle`.
- **Member visibility**: Mark members used only by the component's template as `protected`; mark internal-only members as `private`.
- **Accessibility**: Always provide `aria-label` on icon-only buttons, proper `<label>` / `<mat-label>` associations, and semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`).

---

## 4. Styling, Angular Material (M3) & Tailwind CSS v4

- **Single source of truth for theming**: All colors, light/dark tokens, and `@include mat.theme(...)` / `mat.*-overrides(...)` live in `src/styles/_theme.scss`.
- **Never hardcode colors in components**: Always use semantic Tailwind classes mapped from `--mat-sys-*` and `--app-*` in `src/styles.scss`, such as:
  - Surfaces: `bg-surface`, `bg-surface-elevated`, `bg-surface-container-low`, `bg-surface-container`
  - Text: `text-on-surface`, `text-on-surface-variant`, `text-primary`
  - Borders: `border-outline-variant`, `border-outline`
  - Actions & status: `bg-cta`, `text-on-cta`, `text-success`, `text-error`, `text-warning`
- **CSS cascade layers**: Preserve the layer order in `src/styles.scss` (`@layer theme, base, material, components, utilities;`) and the `.mdc-notched-outline__notch { border-right: none; }` preflight guard.
- **Light & Dark mode**: All new UI must look clean in both light and dark modes (toggled via `ThemeService` in `src/app/core/services/theme.service.ts`).
- **Material icons**:
  - Use `matIconPrefix` for leading icons inside `<mat-form-field>` and `matSuffix` for trailing `mat-icon-button` controls.
  - When customizing `mat-icon` size, set matching width, height, and font size (e.g., `!text-[20px] !w-5 !h-5`).

---

## 5. TypeScript & Forms

- **Strict typing**: Never use `any`. Use `unknown` with type narrowing or explicit interfaces/types matching backend DTOs.
- **Forms**: Use typed Reactive Forms (`NonNullableFormBuilder` / `FormGroup` / `FormControl`) or Signal Forms for forms with validation, mirroring backend validation constraints (`required`, `email`, `minLength`, `maxLength`).
- **No logic unless requested**: If asked for layouts or UI scaffolding only, do not invent mock auth flows, fake API services, or speculative business logic.

---

## 6. Testing & Verification

- **Unit tests**: Use **Vitest** (`npm test -- --watch=false`) with Angular `TestBed` and `provideRouter(...)`.
- **Before finishing any change**, run:
  ```bash
  npm run build
  npm test -- --watch=false
  ```
