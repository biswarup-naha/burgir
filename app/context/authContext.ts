import { createContext } from 'react';
import { IAuthContext, User } from '../types/Product';

export const AuthContext = createContext<IAuthContext | undefined>({
  isAuthenticated: false,
    user: null,
  register: (user:User) => {},
  login: () => {},
  logout: () => {},
});
