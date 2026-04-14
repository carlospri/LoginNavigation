import { useEffect, useState } from 'react';
import { apiClient, type AuthUser, type AuthResult } from './apiClient';

type AuthUserPublic = AuthUser;

type RegisterInput = {
  name: string;
  email: string;
  password: string;
};

type LoginInput = {
  email: string;
  password: string;
};

let currentUserStore: AuthUserPublic | null = null;
let usersStore: AuthUserPublic[] = [];
const listeners = new Set<() => void>();

const notifyListeners = () => {
  listeners.forEach((listener) => listener());
};

export const useAuth = () => {
  const [, setVersion] = useState(0);

  useEffect(() => {
    const listener = () => {
      setVersion((value) => value + 1);
    };

    listeners.add(listener);

    // Cargar usuarios al montar el hook
    apiClient.getUsers().then((users) => {
      usersStore = users;
      notifyListeners();
    });

    return () => {
      listeners.delete(listener);
    };
  }, []);

  const login = async ({ email, password }: LoginInput): Promise<AuthResult> => {
    const result = await apiClient.login(email, password);

    if (result.ok && result.user) {
      currentUserStore = result.user;
      notifyListeners();
    }

    return result;
  };

  const register = async ({ name, email, password }: RegisterInput): Promise<AuthResult> => {
    const result = await apiClient.register(name, email, password);

    if (result.ok && result.user) {
      currentUserStore = result.user;
      // Recargar lista de usuarios
      const users = await apiClient.getUsers();
      usersStore = users;
      notifyListeners();
    }

    return result;
  };

  const logout = () => {
    currentUserStore = null;
    notifyListeners();
  };

  return {
    currentUser: currentUserStore,
    users: usersStore,
    login,
    register,
    logout,
  };
};

export type { AuthUserPublic };
