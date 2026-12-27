import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { NavItem } from '../../../../core/models/nav-item.model';
import { SidebarNavItemComponent } from '../sidebar-nav-item/sidebar-nav-item.component';

interface NavGroup {
  label: string | undefined;
  items: NavItem[];
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SidebarNavItemComponent],
  selector: 'app-sidebar-nav',
  styleUrl: './sidebar-nav.component.scss',
  templateUrl: './sidebar-nav.component.html',
})
export class SidebarNavComponent {
  readonly items = input.required<NavItem[]>();
  readonly activeItem = input('');
  readonly activeItemChange = output<string>();

  protected readonly groups = computed(() =>
    this.items().reduce<NavGroup[]>((groups, item) => {
      const group = groups.find(({ label }) => label === item.group);
      if (group) {
        group.items.push(item);
      } else {
        groups.push({ label: item.group, items: [item] });
      }
      return groups;
    }, []),
  );
}
