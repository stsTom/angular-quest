import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavItem } from '../../../../core/models/nav-item.model';
import { SidebarNavItemComponent } from './sidebar-nav-item.component';

const ITEM: NavItem = { id: 'topics', label: 'Topics', icon: 'M4 6h16' };
const PARENT: NavItem = { ...ITEM, children: [{ id: 'signals', label: 'Signals' }] };

describe('SidebarNavItemComponent', () => {
  let fixture: ComponentFixture<SidebarNavItemComponent>;
  let element: HTMLElement;
  let selected: string[];

  async function render(item: NavItem, inputs: { active?: boolean; activeChildId?: string } = {}) {
    fixture = TestBed.createComponent(SidebarNavItemComponent);
    element = fixture.nativeElement;
    selected = [];
    fixture.componentInstance.itemSelected.subscribe((id) => selected.push(id));
    fixture.componentRef.setInput('item', item);
    for (const [name, value] of Object.entries(inputs)) {
      fixture.componentRef.setInput(name, value);
    }
    await fixture.whenStable();
    return element.querySelector('button') as HTMLButtonElement;
  }

  async function click(button: HTMLButtonElement) {
    button.click();
    await fixture.whenStable();
  }

  const subButton = () => element.querySelector('.nav-item--sub') as HTMLButtonElement;
  const submenu = () => element.querySelector('ul') as HTMLUListElement;

  it('renders the label and icon, inactive by default', async () => {
    const button = await render(ITEM);

    expect(button.textContent?.trim()).toBe('Topics');
    expect(button.querySelector('path')?.getAttribute('d')).toBe(ITEM.icon);
    expect(button.hasAttribute('aria-current')).toBe(false);
    expect(button.hasAttribute('aria-expanded')).toBe(false);
    expect(button.classList).not.toContain('nav-item--current');
    expect(submenu()).toBeNull();
  });

  it('marks the active item', async () => {
    const button = await render(ITEM, { active: true });

    expect(button.getAttribute('aria-current')).toBe('page');
    expect(button.classList).toContain('nav-item--current');
  });

  it('uses a focusable native button for keyboard activation', async () => {
    const button = await render(ITEM);
    button.focus();

    expect(button.type).toBe('button');
    expect(button.tabIndex).toBe(0);
  });

  it('emits the id on activation', async () => {
    await click(await render(ITEM));

    expect(selected).toEqual(['topics']);
  });

  it('toggles the sub-navigation without emitting', async () => {
    const button = await render(PARENT);
    expect(submenu().hidden).toBe(true);

    await click(button);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(button.getAttribute('aria-controls')).toBe(submenu().id);
    expect(submenu().hidden).toBe(false);

    await click(button);
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(submenu().hidden).toBe(true);
    expect(selected).toEqual([]);
  });

  it('emits the sub-item id', async () => {
    await click(await render(PARENT));
    await click(subButton());

    expect(selected).toEqual(['signals']);
  });

  it('starts expanded and marks the active child', async () => {
    const button = await render(PARENT, { activeChildId: 'signals' });

    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(subButton().getAttribute('aria-current')).toBe('page');
    expect(button.classList).not.toContain('nav-item--current');
  });

  it('highlights a collapsed parent of the active child', async () => {
    const button = await render(PARENT, { activeChildId: 'signals' });
    await click(button);

    expect(button.classList).toContain('nav-item--current');
  });
});
