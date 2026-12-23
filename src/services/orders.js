import { getStoredUsers, saveStoredUsers } from './storage';
import { notificationService } from './notifications';

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));
const ORDERS_STORAGE_KEY = 'stitchly_orders_v2';

const INITIAL_SEED_ORDERS = [
  {
    id: 'ST-8921',
    customerId: 'user-customer-1',
    customerName: 'Priya Sharma',
    customerEmail: 'priya@example.com',
    customerPhone: '+91 98765 43210',
    tailorId: 'tailor-1',
    tailorName: 'Master Rahmatullah Khan',
    tailorCity: 'Jaipur',
    title: 'Mulberry Silk Zari Lehenga',
    occasion: "Sister's Sangeet",
    color: 'Rose Gold & Wine',
    amount: '₹18,500',
    numericAmount: 18500,
    paidAdvance: 7400,
    paidBalance: 0,
    paymentStatus: 'Advance Paid (Escrow)',
    status: 'Stitching', // Requested, Cutting, Stitching, QC, Ready, Dispatched, Delivered
    step: 4,
    orderDate: '18 Sep 2026',
    estimatedDelivery: '04 Oct 2026',
    awbNumber: 'DEL-ST-892144-IN',
    express: false,
    giftMode: false,
    design: {
      type: 'lehenga',
      colour: '#D9718A',
      fabric: 'silk',
      neckline: 'sweetheart',
      sleeve: 'elbow',
      embroidery: 'heavy-zari',
      dupatta: true
    },
    measurements: {
      bust: 36,
      waist: 29,
      hip: 39,
      shoulder: 14.5,
      blouseLength: 15,
      lehengaLength: 41,
      armhole: 16
    },
    timeline: [
      { title: 'Booking Request Submitted', date: '18 Sep, 10:00 AM', completed: true },
      { title: 'Quote Approved & 40% Advance Paid', date: '18 Sep, 11:30 AM', completed: true },
      { title: 'Fabric Cutting & Chalk Marks', date: '21 Sep, 04:00 PM', completed: true },
      { title: 'Hand Zari & Zardozi Stitching', date: 'Live on karchob frame', completed: true, active: true },
      { title: 'Atelier QC & Seam Inspection', date: 'Expected 29 Sep', completed: false },
      { title: 'Courier Dispatch & Doorstep Fit', date: 'Expected 04 Oct', completed: false }
    ],
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&auto=format&fit=crop&q=80',
        stage: 'Hand Zardozi Stitching',
        timestamp: '22 Sep 04:30 PM',
        caption: 'Master karigar testing gold thread tension on rose silk base.'
      },
      {
        url: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500&auto=format&fit=crop&q=80',
        stage: 'Fabric Cutting',
        timestamp: '21 Sep 02:15 PM',
        caption: '32-kali chalk pattern laid out with 2.5-inch hidden margin.'
      }
    ],
    messages: [
      {
        id: 'msg-1',
        senderId: 'tailor-1',
        senderName: 'Master Rahmatullah',
        senderRole: 'tailor',
        text: 'Namaste Priya ji! We received your custom sweetheart choli measurements. The zari threads from Jaipur bazaar are being threaded now.',
        timestamp: '18 Sep, 12:00 PM'
      },
      {
        id: 'msg-2',
        senderId: 'user-customer-1',
        senderName: 'Priya Sharma',
        senderRole: 'customer',
        text: 'Thank you Master ji! Please ensure the back latkan tassels match the antique gold zari.',
        timestamp: '18 Sep, 12:45 PM'
      }
    ]
  },
  {
    id: 'ST-7430',
    customerId: 'user-customer-1',
    customerName: 'Priya Sharma',
    tailorId: 'tailor-2',
    tailorName: 'Meenakshi Sundaram',
    tailorCity: 'Bengaluru',
    title: 'Raw Silk Princess Cut Blouse',
    occasion: 'Diwali Pooja',
    color: 'Forest Emerald Green',
    amount: '₹4,200',
    numericAmount: 4200,
    paidAdvance: 1680,
    paidBalance: 2520,
    paymentStatus: 'Fully Paid',
    status: 'Delivered',
    step: 7,
    orderDate: '12 Aug 2026',
    deliveredDate: '24 Aug 2026',
    ratingGiven: 5,
    review: 'The fit on the armholes and princess dart was utterly flawless. Zero alterations needed!',
    design: {
      type: 'blouse',
      colour: '#1C5B42',
      fabric: 'silk',
      neckline: 'sweetheart',
      sleeve: 'elbow',
      embroidery: 'aari-work'
    }
  }
];

export const getStoredOrders = () => {
  try {
    const data = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!data) {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(INITIAL_SEED_ORDERS));
      return INITIAL_SEED_ORDERS;
    }
    return JSON.parse(data);
  } catch {
    return INITIAL_SEED_ORDERS;
  }
};

const saveOrders = (orders) => {
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  window.dispatchEvent(new Event('storage'));
};

export const orderService = {
  async getOrders({ userId, role }) {
    await delay(150);
    const orders = getStoredOrders();

    if (role === 'admin') return orders;
    if (role === 'tailor') {
      return orders.filter((o) => o.tailorId === userId || o.tailorName?.toLowerCase().includes(userId?.toLowerCase() || ''));
    }
    return orders.filter((o) => o.customerId === userId || !o.customerId);
  },

  async getOrdersByCustomer(customerId) {
    return this.getOrders({ userId: customerId, role: 'customer' });
  },

  async getOrdersByTailor(tailorId) {
    return this.getOrders({ userId: tailorId, role: 'tailor' });
  },

  async getAllOrders() {
    return this.getOrders({ role: 'admin' });
  },

  async getOrderById(orderId) {
    await delay(100);
    const orders = getStoredOrders();
    const found = orders.find((o) => o.id === orderId);
    if (!found) throw new Error('Order not found.');
    return found;
  },

  /**
   * Customer initiates booking request from Studio or Tailor Discovery
   */
  async createBookingRequest({
    customerId = 'user-customer-1',
    customerName = 'Priya Sharma',
    tailorId = 'tailor-1',
    tailorName = 'Master Rahmatullah Khan',
    tailorCity = 'Jaipur',
    title = 'Custom Bespoke Ensemble',
    occasion = 'Wedding Celebration',
    design,
    measurements,
    notes = '',
    budget = 19500,
    express = false,
    giftMode = false
  }) {
    await delay(400);
    const orders = getStoredOrders();
    const newOrderId = `ST-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder = {
      id: newOrderId,
      customerId,
      customerName,
      customerPhone: '+91 98765 43210',
      tailorId,
      tailorName,
      tailorCity,
      title: title || `${design?.fabric || 'Silk'} ${design?.type || 'Lehenga'}`,
      occasion,
      color: design?.colorName || 'Customized Hue',
      amount: `₹${budget.toLocaleString('en-IN')}`,
      numericAmount: budget,
      paidAdvance: 0,
      paidBalance: 0,
      paymentStatus: 'Quote Pending',
      status: 'Requested',
      step: 1,
      orderDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      estimatedDelivery: '10-14 days',
      awbNumber: `DEL-${newOrderId}-IN`,
      express,
      giftMode,
      design: design || { type: 'lehenga', colour: '#D9718A', fabric: 'silk' },
      measurements: measurements || { bust: 36, waist: 29, hip: 39 },
      customerNotes: notes,
      timeline: [
        { title: 'Booking Request Submitted', date: 'Just now', completed: true, active: true },
        { title: 'Artisan Quote & Timeline Review', date: 'Pending tailor', completed: false },
        { title: '40% Advance Secured in Escrow', date: 'Upcoming', completed: false },
        { title: 'Fabric Cutting & Chalk Work', date: 'Upcoming', completed: false },
        { title: 'Hand Embroidery & Basting', date: 'Upcoming', completed: false },
        { title: 'Atelier QC & Courier Dispatch', date: 'Upcoming', completed: false }
      ],
      photos: [],
      messages: [
        {
          id: `msg-${Date.now()}`,
          senderId: customerId,
          senderName: customerName,
          senderRole: 'customer',
          text: `Hi ${tailorName}! I customized this design in Stitchly AI Studio and would love for your atelier to stitch it. Notes: ${notes || 'Looking forward to working with you!'}`,
          timestamp: 'Just now'
        }
      ]
    };

    orders.unshift(newOrder);
    saveOrders(orders);

    // Notify Tailor
    await notificationService.addNotification({
      userId: tailorId,
      role: 'tailor',
      title: 'New Booking Request',
      message: `${customerName} requested an atelier quote for ${newOrder.title}.`,
      type: 'booking',
      orderId: newOrderId
    });

    return newOrder;
  },

  /**
   * Tailor sends formal quote to Customer
   */
  async sendQuote({ orderId, quotedPrice, turnaroundDays, tailorNotes = '' }) {
    await delay(300);
    const orders = getStoredOrders();
    const index = orders.findIndex((o) => o.id === orderId);
    if (index === -1) throw new Error('Order not found.');

    const priceNum = parseInt(quotedPrice.toString().replace(/[^0-9]/g, ''), 10) || 18500;
    orders[index].quotedPrice = priceNum;
    orders[index].amount = `₹${priceNum.toLocaleString('en-IN')}`;
    orders[index].numericAmount = priceNum;
    orders[index].turnaroundDays = turnaroundDays;
    orders[index].tailorNotes = tailorNotes;
    orders[index].paymentStatus = 'Quote Received — Awaiting Advance';
    orders[index].timeline[1] = {
      title: `Artisan Quote Received: ₹${priceNum.toLocaleString('en-IN')} (~${turnaroundDays} days)`,
      date: 'Just now',
      completed: true,
      active: true
    };

    saveOrders(orders);

    // Notify Customer
    await notificationService.addNotification({
      userId: orders[index].customerId,
      role: 'customer',
      title: 'Atelier Quote Received',
      message: `${orders[index].tailorName} quoted ₹${priceNum.toLocaleString('en-IN')} for your order #${orderId}.`,
      type: 'quote',
      orderId
    });

    return orders[index];
  },

  /**
   * Customer approves quote and pays 40% advance
   */
  async acceptQuoteAndPayAdvance({ orderId, paymentMethod = 'UPI' }) {
    await delay(400);
    const orders = getStoredOrders();
    const index = orders.findIndex((o) => o.id === orderId);
    if (index === -1) throw new Error('Order not found.');

    const total = orders[index].numericAmount || 18500;
    const advance = Math.round(total * 0.4);

    orders[index].paidAdvance = advance;
    orders[index].paymentStatus = '40% Advance Paid (Escrow Secured)';
    orders[index].status = 'Cutting';
    orders[index].step = 2;
    orders[index].timeline[2] = {
      title: `40% Advance Secured (₹${advance.toLocaleString('en-IN')}) via ${paymentMethod}`,
      date: 'Just now',
      completed: true
    };
    orders[index].timeline[3] = {
      title: 'Fabric Cutting & Chalk Markings',
      date: 'In progress',
      completed: false,
      active: true
    };

    saveOrders(orders);

    // Notify Tailor
    await notificationService.addNotification({
      userId: orders[index].tailorId,
      role: 'tailor',
      title: 'Advance Secured! Start Cutting',
      message: `Advance of ₹${advance.toLocaleString('en-IN')} secured for #${orderId}. Ready for production.`,
      type: 'payment',
      orderId
    });

    return orders[index];
  },

  /**
   * Tailor advances order status sequence & uploads progress photos
   * Requested → Cutting → Stitching → QC → Ready → Dispatched → Delivered
   */
  async updateOrderStatus({ orderId, newStatus, photoUrl = null, photoCaption = '' }) {
    await delay(300);
    const orders = getStoredOrders();
    const index = orders.findIndex((o) => o.id === orderId);
    if (index === -1) throw new Error('Order not found.');

    orders[index].status = newStatus;

    if (photoUrl) {
      orders[index].photos.unshift({
        url: photoUrl,
        stage: newStatus,
        timestamp: 'Just now',
        caption: photoCaption || `Live update from workshop at ${newStatus} stage.`
      });
    }

    if (newStatus === 'Dispatched') {
      orders[index].step = 6;
      orders[index].timeline.push({
        title: 'Dispatched via Insured Express Courier',
        date: 'Just now',
        completed: true,
        active: true
      });
    } else if (newStatus === 'Delivered') {
      orders[index].step = 7;
      orders[index].deliveredDate = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
      orders[index].timeline.push({
        title: 'Delivered to Doorstep with Fit Kit',
        date: 'Just now',
        completed: true
      });
    }

    saveOrders(orders);

    // Notify Customer
    await notificationService.addNotification({
      userId: orders[index].customerId,
      role: 'customer',
      title: `Order Updated: ${newStatus}`,
      message: `Your commission #${orderId} is now at ${newStatus} stage.`,
      type: 'order',
      orderId
    });

    return orders[index];
  },

  /**
   * Customer pays remaining 60% balance upon delivery
   */
  async payBalance({ orderId }) {
    await delay(300);
    const orders = getStoredOrders();
    const index = orders.findIndex((o) => o.id === orderId);
    if (index === -1) throw new Error('Order not found.');

    const total = orders[index].numericAmount || 18500;
    const balance = total - (orders[index].paidAdvance || 0);

    orders[index].paidBalance = balance;
    orders[index].paymentStatus = 'Fully Settled (100%)';
    saveOrders(orders);
    return orders[index];
  },

  /**
   * Customer rates & reviews delivered order
   */
  async submitReview({ orderId, rating = 5, reviewText = '' }) {
    await delay(300);
    const orders = getStoredOrders();
    const index = orders.findIndex((o) => o.id === orderId);
    if (index === -1) throw new Error('Order not found.');

    orders[index].ratingGiven = rating;
    orders[index].review = reviewText;
    saveOrders(orders);
    return orders[index];
  },

  /**
   * Customer requests Free Doorstep Alteration
   */
  async requestAlteration({ orderId, notes = 'Waist dart adjustment requested' }) {
    await delay(300);
    const orders = getStoredOrders();
    const index = orders.findIndex((o) => o.id === orderId);
    if (index === -1) throw new Error('Order not found.');

    orders[index].alterationStatus = 'Courier Pickup Scheduled (Free Alteration)';
    orders[index].alterationNotes = notes;
    saveOrders(orders);

    await notificationService.addNotification({
      userId: orders[index].tailorId,
      role: 'tailor',
      title: 'Free Alteration Requested',
      message: `Order #${orderId} has requested doorstep fit adjustment.`,
      type: 'alteration',
      orderId
    });

    return orders[index];
  },

  /**
   * In-App Messaging
   */
  async sendChatMessage({ orderId, senderId, senderName, senderRole, text, image = null }) {
    await delay(150);
    const orders = getStoredOrders();
    const index = orders.findIndex((o) => o.id === orderId);
    if (index === -1) throw new Error('Order not found.');

    const newMsg = {
      id: `msg-${Date.now()}`,
      senderId,
      senderName,
      senderRole,
      text,
      image,
      timestamp: 'Just now'
    };

    if (!orders[index].messages) orders[index].messages = [];
    orders[index].messages.push(newMsg);
    saveOrders(orders);
    return newMsg;
  }
};

export const ordersService = orderService;
export default orderService;
