export type AuthMode = 'login' | 'signup';

export type UserRole = 'member' | 'admin';

export interface AuthUser {
  id?: string;
  name: string;
  email: string;
  role?: UserRole;
}
