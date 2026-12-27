import { ChangeDetectionStrategy, Component, input, linkedSignal, output } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-header-search',
  styleUrl: './header-search.component.scss',
  templateUrl: './header-search.component.html',
})
export class HeaderSearchComponent {
  readonly query = input('');
  readonly searchSubmit = output<string>();

  protected readonly value = linkedSignal(() => this.query());

  protected submit(event: SubmitEvent): void {
    event.preventDefault();
    this.searchSubmit.emit(this.value().trim());
  }
}
