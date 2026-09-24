import { create } from 'zustand';

export const useUI = create((set, get) => ({
  toasts: [],
  activeModal: null,
  modalData: null,
  activeDrawer: null,
  drawerData: null,
  currentLanguage: 'English',

  addToast: ({ title, message, type = 'info', duration = 4000 }) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
    const newToast = { id, title, message, type };

    set(state => ({ toasts: [...state.toasts, newToast] }));

    if (duration > 0) {
      setTimeout(() => {
        get().removeToast(id);
      }, duration);
    }

    return id;
  },

  removeToast: (id) => {
    set(state => ({ toasts: state.toasts.filter(t => t.id !== id) }));
  },

  openModal: (modalName, data = null) => {
    set({ activeModal: modalName, modalData: data });
  },

  closeModal: () => {
    set({ activeModal: null, modalData: null });
  },

  openDrawer: (drawerName, data = null) => {
    set({ activeDrawer: drawerName, drawerData: data });
  },

  closeDrawer: () => {
    set({ activeDrawer: null, drawerData: null });
  },

  setLanguage: (lang) => {
    set({ currentLanguage: lang });
    get().addToast({
      title: `Language Changed`,
      message: `Atelier display updated to ${lang}`,
      type: 'success'
    });
  }
}));
