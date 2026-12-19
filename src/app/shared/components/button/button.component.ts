import { Component, computed, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-button',
  styleUrl: './button.component.scss',
  templateUrl: './button.component.html',
})
export class ButtonComponent {
  public variant = input<'primary' | 'secondary' | 'success' | 'danger' | 'ghost'>('primary');
  public size = input<'sm' | 'md' | 'lg'>('md');
  public fullWidth = input<boolean>(false);
  public type = input<'button' | 'submit' | 'reset'>('button');
  public disabled = input<boolean>(false);
  public loading = input<boolean>(false);
  public pressed = output<void>();

  protected classes = computed(() => {
    return `button button--${this.variant()} button--${this.size()} ${this.fullWidth() ? 'button--full' : ''}`;
  });
}
