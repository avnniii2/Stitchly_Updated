/**
 * Stitchly Notifications Service
 * In-app notification engine with cross-tab reactive broadcasting.
 */

const STORAGE_KEY = 'stitchly_notifications';

const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    userId: 'user-customer-1',
    role: 'customer',
    title: 'Embroidery Milestone Live',
    message: 'Master Rahmatullah Khan uploaded a workshop photo of your lehenga zardozi work.',
    type: 'order',
    orderId: 'ST-8921',
    read: false,
    timestamp: '2 hours ago'
  },
  {
    id: 'notif-2',
    userId: 'tailor-1',
    role: 'tailor',
    title: 'New Booking Commission',
    message: 'Client Priya Sharma requested a match for an organza kalidar set.',
    type: 'booking',
    orderId: 'ST-8921',
    read: false,
    timestamp: '5 hours ago'
  }
];

export const getStoredNotifications = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_NOTIFICATIONS));
      return INITIAL_NOTIFICATIONS;
    }
    return JSON.parse(data);
  } catch {
    return INITIAL_NOTIFICATIONS;
  }
};

const saveNotifications = (notifications) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
  // Dispatch storage event manually for same-window updates
  window.dispatchEvent(new Event('storage'));
};

export const notificationService = {
  async getNotifications(userId) {
    const list = getStoredNotifications();
    if (!userId) return list;
    return list.filter((n) => n.userId === userId || n.userId === 'all');
  },

  async addNotification({ userId, role, title, message, type = 'info', orderId = null }) {
    const list = getStoredNotifications();
    const newNotif = {
      id: `notif-${Date.now()}`,
      userId,
      role,
      title,
      message,
      type,
      orderId,
      read: false,
      timestamp: 'Just now'
    };
    list.unshift(newNotif);
    saveNotifications(list);
    return newNotif;
  },

  async markAsRead(id) {
    const list = getStoredNotifications();
    const index = list.findIndex((n) => n.id === id);
    if (index !== -1) {
      list[index].read = true;
      saveNotifications(list);
    }
    return true;
  },

  async markAllAsRead(userId) {
    const list = getStoredNotifications();
    const updated = list.map((n) => (n.userId === userId ? { ...n, read: true } : n));
    saveNotifications(updated);
    return true;
  }
};
