import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ThemeService } from '../../../core/services/theme.service';
import { CURRENT_USER_MOCK } from '../../mocks/user.mock';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;
  let element: HTMLElement;
  let themeService: ThemeService;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [HeaderComponent],
    }).compileComponents();

    themeService = TestBed.inject(ThemeService);
    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  afterEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset['theme'];
  });

  function query<T extends HTMLElement>(selector: string): T {
    const found = element.querySelector<T>(selector);
    if (!found) {
      throw new Error(`Element not found: ${selector}`);
    }
    return found;
  }

  async function click(selector: string): Promise<void> {
    query(selector).click();
    await fixture.whenStable();
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders a semantic header with the brand name and tagline', () => {
    const header = query('header');

    expect(header.querySelector('.header-brand__name')?.textContent).toBe('Angular Quest');
    expect(header.querySelector('.header-brand__tagline')?.textContent).toBe(
      'Level up your Angular skills',
    );
  });

  it('shows the current user name, role and initials', () => {
    expect(query('.user-profile__name').textContent).toBe(CURRENT_USER_MOCK.name);
    expect(query('.user-profile__role').textContent).toBe(CURRENT_USER_MOCK.role);
    expect(query('.user-profile__avatar--initials').textContent?.trim()).toBe('GB');
  });

  it('uses the dark theme by default', () => {
    expect(themeService.theme()).toBe('dark');
    expect(query('.header-actions__button').getAttribute('aria-label')).toBe(
      'Switch to light theme',
    );
  });

  it('toggles the theme and updates the button label', async () => {
    await click('.header-actions__button');

    expect(themeService.theme()).toBe('light');
    expect(document.documentElement.dataset['theme']).toBe('light');
    expect(query('.header-actions__button').getAttribute('aria-label')).toBe(
      'Switch to dark theme',
    );

    await click('.header-actions__button');

    expect(themeService.theme()).toBe('dark');
    expect(document.documentElement.dataset['theme']).toBe('dark');
  });

  it('opens and closes the profile menu trigger', async () => {
    const profile = query('.user-profile');
    expect(profile.getAttribute('aria-expanded')).toBe('false');

    await click('.user-profile');
    expect(profile.getAttribute('aria-expanded')).toBe('true');

    await click('.user-profile');
    expect(profile.getAttribute('aria-expanded')).toBe('false');
  });

  it('trims the submitted search query and prevents a page reload', async () => {
    const field = query<HTMLInputElement>('.header-search__input');
    field.value = '  signals  ';
    field.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    const submit = new Event('submit', { cancelable: true });
    query('.header-search').dispatchEvent(submit);
    await fixture.whenStable();

    expect(submit.defaultPrevented).toBe(true);
    expect(field.value).toBe('signals');
  });
});
