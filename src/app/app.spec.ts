import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { ThemeService } from './core/services/theme.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should toggle theme mode via ThemeService', () => {
    const themeService = TestBed.inject(ThemeService);
    const initial = themeService.theme();
    themeService.toggle();
    expect(themeService.theme()).toBe(initial === 'light' ? 'dark' : 'light');
  });
});
