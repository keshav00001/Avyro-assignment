export interface Permission {
  id: string;
  name: string;
  category: 'page' | 'feature';
}

export interface Role {
  id: string;
  name: string;
  permissions: Permission[];
}

export interface User {
  id: string;
  username: string;
  password: string;
  email: string;
  roleId: string;
  role?: Role;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  role: Role | null;
}
