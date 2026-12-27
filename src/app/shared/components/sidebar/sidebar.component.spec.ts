import { TestBed } from '@angular/core/testing';
import { SidebarComponent } from './sidebar.component';

describe('SidebarComponent', () => {
  async function render() {
    const fixture = TestBed.createComponent(SidebarComponent);
    await fixture.whenStable();
    return { fixture, element: fixture.nativeElement as HTMLElement };
  }

  it('composes the navigation and the card', async () => {
    const { element } = await render();

    expect(element.querySelector('app-sidebar-nav')).not.toBeNull();
    expect(element.querySelector('app-sidebar-motivational-card')).not.toBeNull();
  });

  it('marks the selected item as current', async () => {
    const { fixture, element } = await render();
    const tasks = [...element.querySelectorAll<HTMLButtonElement>('.nav-item')].find(
      (button) => button.textContent?.trim() === 'Tasks',
    );

    tasks?.click();
    await fixture.whenStable();

    expect(tasks?.getAttribute('aria-current')).toBe('page');
  });
});
