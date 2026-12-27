import { TestBed } from '@angular/core/testing';
import { SidebarMotivationalCardComponent } from './sidebar-motivational-card.component';

describe('SidebarMotivationalCardComponent', () => {
  async function render(inputs: Record<string, string> = {}) {
    const fixture = TestBed.createComponent(SidebarMotivationalCardComponent);
    for (const [name, value] of Object.entries(inputs)) {
      fixture.componentRef.setInput(name, value);
    }
    await fixture.whenStable();
    return { fixture, element: fixture.nativeElement as HTMLElement };
  }

  it('renders default content', async () => {
    const { element } = await render();

    expect(element.querySelector('h3')?.textContent).toBe('Master Angular');
    expect(element.querySelector('p')?.textContent).toBe(
      'Keep going and complete the next lesson!',
    );
    expect(element.querySelector('button')?.textContent?.trim()).toBe('Continue learning');
  });

  it('renders custom content', async () => {
    const { element } = await render({ title: 'T', text: 'D', buttonLabel: 'Go' });

    expect(element.querySelector('h3')?.textContent).toBe('T');
    expect(element.querySelector('p')?.textContent).toBe('D');
    expect(element.querySelector('button')?.textContent?.trim()).toBe('Go');
  });

  it('emits when the button is pressed', async () => {
    const { fixture, element } = await render();
    let pressed = 0;
    fixture.componentInstance.action.subscribe(() => pressed++);

    element.querySelector('button')?.click();

    expect(pressed).toBe(1);
  });

  it('does not emit without button activation', async () => {
    const { fixture, element } = await render();
    let emitted = 0;
    fixture.componentInstance.action.subscribe(() => emitted++);

    element.querySelector('section')?.click();

    expect(emitted).toBe(0);
  });
});
