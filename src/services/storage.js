import { SEED_USERS } from '../data/seed';

const STORAGE_KEYS = {
  USERS: 'stitchly_users',
  SESSION: 'stitchly_session',
  STATS: 'stitchly_stats',
};

// Initialize localStorage with seed data if not present
export const initializeStorage = () => {
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(SEED_USERS));
  }
};

export const getStoredUsers = () => {
  initializeStorage();
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
  } catch {
    return SEED_USERS;
  }
};

export const saveStoredUsers = (users) => {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
};

export const getStoredSession = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSION) || 'null');
  } catch {
    return null;
  }
};

export const setStoredSession = (user) => {
  if (user) {
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  }
};
