export interface Product  {
  name: string;
  quantity: number;
  productPrice: number;
  image: string;
}

export type User = {
  name: string
  email: string
  password: string
}

export interface IAuthContext{
  isAuthenticated: boolean;
  user: User | null;
  register: (user:User) => void;
  login: () => void;
  logout: () => void;
}