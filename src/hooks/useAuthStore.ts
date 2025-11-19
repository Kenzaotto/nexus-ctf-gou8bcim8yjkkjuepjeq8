import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { User } from '@shared/types';
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isAuthModalOpen: boolean;
  authModalMode: 'login' | 'register';
  login: (user: User, token: string) => void;
  logout: () => void;
  updateUser: (updatedUserData: Partial<User>) => void;
  openAuthModal: (mode: 'login' | 'register') => void;
  closeAuthModal: () => void;
}
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isAuthModalOpen: false,
      authModalMode: 'login',
      login: (user, token) => set({ user, token, isAuthenticated: true, isAuthModalOpen: false }),
      logout: () => set({ user: null, token: null, isAuthenticated: false }),
      updateUser: (updatedUserData) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updatedUserData } : null,
        })),
      openAuthModal: (mode) => set({ isAuthModalOpen: true, authModalMode: mode }),
      closeAuthModal: () => set({ isAuthModalOpen: false }),
    }),
    {
      name: 'nexus-ctf-auth',
      storage: createJSONStorage(() => localStorage),
    }
  )
);