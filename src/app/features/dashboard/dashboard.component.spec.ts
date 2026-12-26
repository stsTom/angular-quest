import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';

describe('DashboardComponent', () => {
  let fixture: ComponentFixture<DashboardComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    await fixture.whenStable();
    element = fixture.nativeElement;
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('shows every variant in default, disabled and loading states', () => {
    const rows = element.querySelectorAll('.ui-kit__row');
    const variants = ['primary', 'secondary', 'success', 'danger', 'ghost'];

    variants.forEach((variant, index) => {
      const buttons = Array.from(rows[index].querySelectorAll('button'));

      expect(buttons.length).toBe(3);
      buttons.forEach((button) => expect(button.classList).toContain(`button--${variant}`));
      expect(buttons[0].disabled).toBe(false);
      expect(buttons[1].disabled).toBe(true);
      expect(buttons[2].getAttribute('aria-busy')).toBe('true');
    });
  });

  it('shows all sizes', () => {
    for (const size of ['sm', 'md', 'lg']) {
      expect(element.querySelector(`.button--${size}`)).not.toBeNull();
    }
  });

  it('shows leading and trailing icons', () => {
    expect(element.querySelector('[button-leading]')).not.toBeNull();
    expect(element.querySelector('[button-trailing]')).not.toBeNull();
  });

  it('shows a full-width button', () => {
    expect(element.querySelector('.button--full')).not.toBeNull();
  });
});
