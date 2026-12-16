import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useCartStore } from './useCartStore';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      users: [],
      user: null,

      signUp: (name, email, password) => {
        const { users } = get();
        const existingUser = users.find((u) => u.email === email);

        if (existingUser) {
          return { success: false, message: 'Email already exists!' };
        }

        const newUser = { name, email, password };
        set({ users: [...users, newUser], user: { name, email } });
        return { success: true };
      },

      login: (email, password) => {
        const { users } = get();
        const foundUser = users.find(
          (u) => u.email === email && u.password === password
        );

        if (!foundUser) {
          return { success: false, message: 'Invalid email or password!' };
        }

        set({ user: { name: foundUser.name, email: foundUser.email } });
        return { success: true };
      },

      logout: () => {
      useCartStore.getState().clearCart();
      set({ user: null });
    },
    }),
    {
      name: 'auth-storage',
    }
  )
);