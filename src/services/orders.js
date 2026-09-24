import { getStoredUsers } from './storage';

const delay = (ms = 250) => new Promise(resolve => setTimeout(resolve, ms));

export const orderService = {
  /**
   * Get orders for logged in user (customer or tailor) or all for admin
   */
  async getOrders({ userId, role }) {
    await delay(250);
    const users = getStoredUsers();

    if (role === 'admin') {
      // Gather all orders across customers
      const allOrders = [];
      users.forEach(u => {
        if (u.orders && Array.isArray(u.orders)) {
          u.orders.forEach(o => allOrders.push({ ...o, customerName: u.name, customerEmail: u.email }));
        }
      });
      return allOrders;
    }

    if (role === 'tailor') {
      const tailorOrders = [];
      users.forEach(u => {
        if (u.orders && Array.isArray(u.orders)) {
          u.orders.forEach(o => {
            if (o.tailorId === userId || o.tailorName?.toLowerCase().includes(userId.toLowerCase())) {
              tailorOrders.push({ ...o, customerName: u.name, customerEmail: u.email });
            }
          });
        }
      });
      return tailorOrders;
    }

    // Customer role:
    const customer = users.find(u => u.id === userId);
    return customer?.orders || [];
  },

  async getOrderById(orderId) {
    await delay(150);
    const users = getStoredUsers();
    for (const u of users) {
      if (u.orders) {
        const found = u.orders.find(o => o.id === orderId);
        if (found) return { ...found, customerName: u.name, customerEmail: u.email };
      }
    }
    throw new Error('Order not found.');
  }
};
