import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { NavItem } from '../../../../core/models/nav-item.model';
import { NAV_ITEMS } from '../../../constants/nav-items';
import { SidebarNavItemComponent } from '../sidebar-nav-item/sidebar-nav-item.component';
import { SidebarNavComponent } from './sidebar-nav.component';

describe('SidebarNavComponent', () => {
  let fixture: ComponentFixture<SidebarNavComponent>;

  async function render(items: NavItem[], activeItem = '') {
    fixture = TestBed.createComponent(SidebarNavComponent);
    fixture.componentRef.setInput('items', items);
    fixture.componentRef.setInput('activeItem', activeItem);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  const children = () => fixture.debugElement.queryAll(By.directive(SidebarNavItemComponent));

  it('renders a labelled nav with no items for an empty array', async () => {
    const element = await render([]);

    expect(element.querySelector('nav')?.getAttribute('aria-label')).toBe('Primary navigation');
    expect(children()).toHaveLength(0);
  });

  it('delegates every item to SidebarNavItemComponent', async () => {
    await render(NAV_ITEMS);

    expect(children().map((child) => child.componentInstance.item())).toEqual(NAV_ITEMS);
  });

  it('merges items of the same group that are not adjacent', async () => {
    const element = await render([
      { id: 'a', label: 'A', icon: '', group: 'Learn' },
      { id: 'b', label: 'B', icon: '', group: 'Account' },
      { id: 'c', label: 'C', icon: '', group: 'Learn' },
    ]);
    const headings = [...element.querySelectorAll('h2')].map((h) => h.textContent);

    expect(headings).toEqual(['Learn', 'Account']);
  });

  it('renders one heading per group', async () => {
    const element = await render(NAV_ITEMS);
    const headings = [...element.querySelectorAll('h2')].map((h) => h.textContent);

    expect(headings).toEqual(['Learn', 'Community', 'Account']);
  });

  it('renders items without a group without a heading', async () => {
    const element = await render([{ id: 'a', label: 'A', icon: '' }]);

    expect(element.querySelector('h2')).toBeNull();
  });

  it('marks a nested active item', async () => {
    const element = await render(NAV_ITEMS, 'signals');

    expect(element.querySelector('[aria-current="page"]')?.textContent?.trim()).toBe('Signals');
  });

  it('updates when the active item input changes', async () => {
    const element = await render(NAV_ITEMS, 'dashboard');

    fixture.componentRef.setInput('activeItem', 'tasks');
    await fixture.whenStable();

    expect(element.querySelector('[aria-current="page"]')?.textContent?.trim()).toBe('Tasks');
  });

  it('forwards the selected id', async () => {
    await render(NAV_ITEMS);
    const selected: string[] = [];
    fixture.componentInstance.activeItemChange.subscribe((id) => selected.push(id));

    children()[0].componentInstance.itemSelected.emit('dashboard');

    expect(selected).toEqual(['dashboard']);
  });
});
