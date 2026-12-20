import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonComponent } from './button.component';

describe('ButtonComponent', () => {
  let component: ButtonComponent;
  let fixture: ComponentFixture<ButtonComponent>;
  let button: HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ButtonComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
    button = fixture.nativeElement.querySelector('button');
  });

  function setInput(name: string, value: unknown): void {
    fixture.componentRef.setInput(name, value);
    fixture.detectChanges();
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('uses primary, md and type "button" by default', () => {
    expect(button.classList).toContain('button');
    expect(button.classList).toContain('button--primary');
    expect(button.classList).toContain('button--md');
    expect(button.getAttribute('type')).toBe('button');
  });

  it('applies the variant class', () => {
    setInput('variant', 'danger');
    expect(button.classList).toContain('button--danger');
    expect(button.classList).not.toContain('button--primary');
  });

  it('applies the size class', () => {
    setInput('size', 'lg');
    expect(button.classList).toContain('button--lg');
    expect(button.classList).not.toContain('button--md');
  });

  it('adds the full-width class when fullWidth is true', () => {
    setInput('fullWidth', true);
    expect(button.classList).toContain('button--full');
  });

  it('does not add the full-width class by default', () => {
    expect(button.classList).not.toContain('button--full');
  });

  it('sets the native type', () => {
    setInput('type', 'submit');
    expect(button.getAttribute('type')).toBe('submit');
  });

  it('disables the native button when disabled', () => {
    setInput('disabled', true);
    expect(button.disabled).toBe(true);
  });

  it('disables the button, sets aria-busy and shows the spinner when loading', () => {
    expect(fixture.nativeElement.querySelector('.button__spinner')).toBeNull();

    setInput('loading', true);

    expect(button.disabled).toBe(true);
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(fixture.nativeElement.querySelector('.button__spinner')).not.toBeNull();
  });

  it('emits pressed on click', () => {
    const pressed = vi.fn();
    component.pressed.subscribe(pressed);

    button.click();

    expect(pressed).toHaveBeenCalledTimes(1);
  });

  it('does not emit pressed when disabled', () => {
    const pressed = vi.fn();
    component.pressed.subscribe(pressed);
    setInput('disabled', true);

    button.click();

    expect(pressed).not.toHaveBeenCalled();
  });

  it('does not emit pressed when loading', () => {
    const pressed = vi.fn();
    component.pressed.subscribe(pressed);
    setInput('loading', true);

    button.click();

    expect(pressed).not.toHaveBeenCalled();
  });
});

@Component({
  imports: [ButtonComponent],
  template: `<app-button>Save</app-button>`,
})
class TestHostComponent {}

@Component({
  imports: [ButtonComponent],
  template: `
    <app-button>
      <span button-trailing class="icon-trailing"></span>
      Next
      <span button-leading class="icon-leading"></span>
    </app-button>
  `,
})
class TestHostWithIconsComponent {}

describe('ButtonComponent content', () => {
  it('projects the text into the label', async () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    await fixture.whenStable();

    const label: HTMLElement = fixture.nativeElement.querySelector('.button__label');
    expect(label.textContent?.trim()).toBe('Save');
  });

  it('places the leading icon before the label and the trailing icon after it', async () => {
    const fixture = TestBed.createComponent(TestHostWithIconsComponent);
    await fixture.whenStable();

    const children = Array.from<Element>(
      fixture.nativeElement.querySelector('.button__content').children,
    );
    const leading = children.findIndex((el) => el.classList.contains('icon-leading'));
    const label = children.findIndex((el) => el.classList.contains('button__label'));
    const trailing = children.findIndex((el) => el.classList.contains('icon-trailing'));

    expect(leading).toBeGreaterThanOrEqual(0);
    expect(leading).toBeLessThan(label);
    expect(trailing).toBeGreaterThan(label);
  });
});
