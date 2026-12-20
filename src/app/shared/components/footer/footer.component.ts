import { Component, input } from '@angular/core';
import { TeamMember } from '../../../core/models/team-member.model';
import { TEAM } from '../../constants/constants';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.component.scss',
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  public teamName = input<string>('PEBKAC Team');
  public teamGitHubUrl = input<string>('https://github.com/stsTom/angular-quest');
  public teamMembers = input<TeamMember[]>(TEAM);
  public year = input<number>(new Date().getFullYear());
  public courseName = input<string>('RS School Angular Course');
  public courseUrl = input<string>('https://rs.school/courses/angular');
}
