import { create } from 'zustand';
import { authService } from '../services/auth';

export const useAuth = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  authError: null,
  pendingLogin: null, // used during OTP step

  initAuth: async () => {
    try {
      set({ isLoading: true, authError: null });
      const current = await authService.getCurrentUser();
      if (current) {
        set({ user: current, isAuthenticated: true, isLoading: false });
      } else {
        set({ user: null, isAuthenticated: false, isLoading: false });
      }
    } catch (err) {
      set({ user: null, isAuthenticated: false, isLoading: false, authError: err.message });
    }
  },

  startLogin: async ({ identifier, password }) => {
    set({ isLoading: true, authError: null });
    try {
      const res = await authService.initiateLogin({ identifier, password });
      set({ pendingLogin: res, isLoading: false });
      return res;
    } catch (err) {
      set({ isLoading: false, authError: err.message });
      throw err;
    }
  },

  confirmOtp: async (otp) => {
    const { pendingLogin } = get();
    if (!pendingLogin) throw new Error('No pending login session.');
    set({ isLoading: true, authError: null });
    try {
      const user = await authService.verifyOtp({ identifier: pendingLogin.identifier, otp });
      set({ user, isAuthenticated: true, pendingLogin: null, isLoading: false });
      return user;
    } catch (err) {
      set({ isLoading: false, authError: err.message });
      throw err;
    }
  },

  quickLogin: async (role) => {
    set({ isLoading: true, authError: null, pendingLogin: null });
    try {
      const user = await authService.quickLogin(role);
      set({ user, isAuthenticated: true, isLoading: false });
      return user;
    } catch (err) {
      set({ isLoading: false, authError: err.message });
      throw err;
    }
  },

  signup: async (formData) => {
    set({ isLoading: true, authError: null });
    try {
      const user = await authService.signup(formData);
      set({ user, isAuthenticated: true, isLoading: false });
      return user;
    } catch (err) {
      set({ isLoading: false, authError: err.message });
      throw err;
    }
  },

  logout: async () => {
    await authService.logout();
    set({ user: null, isAuthenticated: false, pendingLogin: null, authError: null });
  },

  clearError: () => set({ authError: null }),
  cancelPendingLogin: () => set({ pendingLogin: null, authError: null })
}));
