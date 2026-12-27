import { Component, computed, input, linkedSignal, output } from '@angular/core';
import { NavItem } from '../../../../core/models/nav-item.model';

@Component({
  selector: 'app-sidebar-nav-item',
  styleUrl: './sidebar-nav-item.component.scss',
  templateUrl: './sidebar-nav-item.component.html',
})
export class SidebarNavItemComponent {
  readonly item = input.required<NavItem>();
  readonly active = input(false);
  readonly activeChildId = input('');
  readonly itemSelected = output<string>();

  protected readonly hasActiveChild = computed(
    () => this.item().children?.some((child) => child.id === this.activeChildId()) ?? false,
  );
  protected readonly expanded = linkedSignal(() => this.hasActiveChild());
  protected readonly submenuId = computed(() => `nav-sub-${this.item().id}`);

  protected toggle(): void {
    this.expanded.update((expanded) => !expanded);
  }

  protected activate(): void {
    if (this.item().children?.length) {
      this.toggle();
    } else {
      this.itemSelected.emit(this.item().id);
    }
  }
}
