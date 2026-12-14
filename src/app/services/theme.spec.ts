import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme';

describe('ThemeService', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
    TestBed.configureTestingModule({});
  });

  it('alterna la clase .dark en <html>, el logo y recuerda la elección', () => {
    const theme = TestBed.inject(ThemeService);
    expect(theme.theme()).toBe('light');

    theme.toggle();
    TestBed.tick();

    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(theme.logo()).toBe('san-jose-dark.svg');
    expect(localStorage.getItem('sj-theme')).toBe('dark');

    theme.toggle();
    TestBed.tick();

    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });
});
