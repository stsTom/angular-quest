import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TeamMember } from '../../../core/models/team-member.model';
import { TEAM } from '../../constants/constants';
import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  function links(selector: string): HTMLAnchorElement[] {
    return Array.from(element.querySelectorAll<HTMLAnchorElement>(selector));
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders a semantic footer element', () => {
    expect(element.querySelector('footer')).not.toBeNull();
  });

  it('shows the team name and links to the team repository', () => {
    const team = element.querySelector<HTMLElement>('.footer__team p');
    const repoLink = element.querySelector<HTMLAnchorElement>('.footer__team p a');

    expect(team?.textContent).toContain(component.teamName());
    expect(repoLink?.getAttribute('href')).toBe(component.teamGitHubUrl());
  });

  it('renders exactly three team members with names and GitHub links', () => {
    const members = links('.footer__members a');

    expect(members.length).toBe(3);
    members.forEach((link, index) => {
      expect(link.textContent?.trim()).toBe(TEAM[index].name);
      expect(link.getAttribute('href')).toBe(TEAM[index].githubUrl);
    });
  });

  it('links the course name to the RS School Angular course', () => {
    const course = element.querySelector<HTMLAnchorElement>('.footer__course a');

    expect(course?.textContent?.trim()).toBe('RS School Angular Course');
    expect(course?.getAttribute('href')).toBe('https://rs.school/courses/angular');
  });

  it('shows the current year by default', () => {
    const year = element.querySelector('.footer__year');

    expect(year?.textContent).toContain(String(new Date().getFullYear()));
  });

  it('opens all links in a new tab safely', () => {
    const allLinks = links('a');

    expect(allLinks.length).toBe(5);
    allLinks.forEach((link) => {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    });
  });

  it('renders custom input values', async () => {
    const members: TeamMember[] = [
      { name: 'Ann', githubUrl: 'https://github.com/ann' },
      { name: 'Ben', githubUrl: 'https://github.com/ben' },
      { name: 'Cid', githubUrl: 'https://github.com/cid' },
    ];
    fixture.componentRef.setInput('teamName', 'Test Team');
    fixture.componentRef.setInput('teamGitHubUrl', 'https://github.com/test/repo');
    fixture.componentRef.setInput('teamMembers', members);
    fixture.componentRef.setInput('year', 2030);
    fixture.componentRef.setInput('courseName', 'Test Course');
    fixture.componentRef.setInput('courseUrl', 'https://example.com/course');
    await fixture.whenStable();

    expect(element.querySelector('.footer__team p')?.textContent).toContain('Test Team');
    expect(element.querySelector('.footer__team p a')?.getAttribute('href')).toBe(
      'https://github.com/test/repo',
    );
    expect(links('.footer__members a').map((link) => link.textContent?.trim())).toEqual([
      'Ann',
      'Ben',
      'Cid',
    ]);
    expect(element.querySelector('.footer__year')?.textContent).toContain('2030');
    expect(element.querySelector('.footer__course a')?.textContent?.trim()).toBe('Test Course');
    expect(element.querySelector('.footer__course a')?.getAttribute('href')).toBe(
      'https://example.com/course',
    );
  });
});
