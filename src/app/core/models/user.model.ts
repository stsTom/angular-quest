export type Role = 'student' | 'mentor' | 'admin';

export interface User {
  id: string;
  name: string;
  role: Role;
  avatarUrl?: string;
}
