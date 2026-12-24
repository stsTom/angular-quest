import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { User } from '../../../core/models/user.model';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-header-user-profile',
  styleUrl: './header-user-profile.component.scss',
  templateUrl: './header-user-profile.component.html',
})
export class HeaderUserProfileComponent {
  readonly user = input.required<User>();

  protected readonly initials = computed(() =>
    this.user()
      .name.split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join(''),
  );
}
