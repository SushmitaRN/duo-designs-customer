/**
 * @file         authStore.js
 * @description  Zustand store for managing user authentication state.
 *               Persists user data and JWT token to localStorage.
 *
 * @module       store/authStore
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-09
 *
 * @dependencies
 *   - zustand
 *   - zustand/middleware
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * @store authStore
 * @description Global authentication state using Zustand.
 *              Persisted to localStorage automatically.
 *
 * @state {Object|null} user           - Authenticated user object or null
 * @state {string|null} token          - JWT token for API requests
 *
 * @action login(userData, token)      - Sets user and token in state
 * @action logout()                    - Clears user and token from state
 */
const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isLoggedIn: false,
      token: null,

      login: (userData, token) => set({
        user: userData,
        isLoggedIn: true,
        token,
      }),

      logout: () => set({
        user: null,
        isLoggedIn: false,
        token: null,
      }),

      updateUser: (updates) => set((state) => ({
        user: state.user ? { ...state.user, ...updates } : null
      })),
    }),
    {
      name: 'auth-storage', // saves to localStorage so user stays logged in
    }
  )
);

export default useAuthStore;
