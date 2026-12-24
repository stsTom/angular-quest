import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HeaderActionsComponent } from '../header-actions/header-actions.component';
import { HeaderBrandComponent } from '../header-brand/header-brand.component';
import { HeaderSearchComponent } from '../header-search/header-search.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HeaderBrandComponent, HeaderSearchComponent, HeaderActionsComponent],
  selector: 'app-header',
  styleUrl: './header.component.scss',
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  protected readonly searchQuery = signal('');
  protected readonly darkTheme = signal(true);

  protected handleSearch(query: string): void {
    this.searchQuery.set(query);
  }

  protected toggleTheme(): void {
    this.darkTheme.update((dark) => !dark);
  }
}
