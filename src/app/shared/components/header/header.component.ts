import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HeaderBrandComponent } from '../header-brand/header-brand.component';
import { HeaderSearchComponent } from '../header-search/header-search.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HeaderBrandComponent, HeaderSearchComponent],
  selector: 'app-header',
  styleUrl: './header.component.scss',
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  protected readonly searchQuery = signal('');

  protected handleSearch(query: string): void {
    this.searchQuery.set(query);
  }
}
