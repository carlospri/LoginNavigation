import axios from 'axios';
import { Platform } from 'react-native';

const API_HOST = Platform.select({
  android: '10.0.2.2',
  default: 'localhost',
});

const API_BASE_URL = `http://${API_HOST}:3000/api`;

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,
});

export type AuthUser = {
  id: string;
  name: string;
  email: string;
};

export type AuthResult =
  | { ok: true; message: string; user?: AuthUser }
  | { ok: false; message: string };

export const apiClient = {
  async login(email: string, password: string): Promise<AuthResult> {
    try {
      const response = await api.post('/login', { email, password });
      return response.data;
    } catch (error) {
      console.error('Error en login:', error);
      return {
        ok: false,
        message: 'Error de conexión con el servidor.',
      };
    }
  },

  async register(
    name: string,
    email: string,
    password: string
  ): Promise<AuthResult> {
    try {
      const response = await api.post('/register', { name, email, password });
      return response.data;
    } catch (error) {
      console.error('Error en register:', error);
      return {
        ok: false,
        message: 'Error de conexión con el servidor.',
      };
    }
  },

  async getUsers(): Promise<AuthUser[]> {
    try {
      const response = await api.get('/users');
      return response.data;
    } catch (error) {
      console.error('Error obteniendo usuarios:', error);
      return [];
    }
  },
};
