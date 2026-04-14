import { useEffect, useState } from 'react';

type AuthUser = {
  id: string;
  name: string;
  email: string;
  password: string;
};

type AuthUserPublic = Omit<AuthUser, 'password'>;

type AuthResult =
  | { ok: true; message: string }
  | { ok: false; message: string };

type RegisterInput = {
  name: string;
  email: string;
  password: string;
};

type LoginInput = {
  email: string;
  password: string;
};

const seedUsers: AuthUser[] = [
  {
    id: 'seed-1',
    name: 'Demo User',
    email: 'demo@navigation.app',
    password: '123456',
  },
];

let usersStore = [...seedUsers];
let currentUserStore: AuthUser | null = null;
const listeners = new Set<() => void>();

const normalizeEmail = (value: string) => value.trim().toLowerCase();

const toPublicUser = (user: AuthUser): AuthUserPublic => {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
};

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

    return () => {
      listeners.delete(listener);
    };
  }, []);

  const login = ({ email, password }: LoginInput): AuthResult => {
    const normalizedEmail = normalizeEmail(email);

    if (!normalizedEmail || !password.trim()) {
      return {
        ok: false,
        message: 'Completa tu correo y contraseña.',
      };
    }

    const foundUser = usersStore.find(
      (user) =>
        normalizeEmail(user.email) === normalizedEmail &&
        user.password === password,
    );

    if (!foundUser) {
      return {
        ok: false,
        message: 'El correo o la contraseña no coinciden.',
      };
    }

    currentUserStore = foundUser;
    notifyListeners();

    return {
      ok: true,
      message: `Bienvenido, ${foundUser.name}.`,
    };
  };

  const register = ({ name, email, password }: RegisterInput): AuthResult => {
    const normalizedName = name.trim();
    const normalizedEmail = normalizeEmail(email);
    const normalizedPassword = password.trim();

    if (!normalizedName || !normalizedEmail || !normalizedPassword) {
      return {
        ok: false,
        message: 'Llena todos los campos para crear tu cuenta.',
      };
    }

    if (normalizedPassword.length < 4) {
      return {
        ok: false,
        message: 'La contraseña debe tener al menos 4 caracteres.',
      };
    }

    const exists = usersStore.some(
      (user) => normalizeEmail(user.email) === normalizedEmail,
    );

    if (exists) {
      return {
        ok: false,
        message: 'Ese correo ya está registrado.',
      };
    }

    const newUser: AuthUser = {
      id: `user-${Date.now()}`,
      name: normalizedName,
      email: normalizedEmail,
      password: normalizedPassword,
    };

    usersStore = [...usersStore, newUser];
    currentUserStore = newUser;
    notifyListeners();

    return {
      ok: true,
      message: `Cuenta creada para ${normalizedName}.`,
    };
  };

  const logout = () => {
    currentUserStore = null;
    notifyListeners();
  };

  return {
    currentUser: currentUserStore ? toPublicUser(currentUserStore) : null,
    users: usersStore.map(toPublicUser),
    login,
    register,
    logout,
  };
};

export type { AuthUserPublic };
