/**
 * Stitchly Milestone Payments Service
 * Handles 40% advance payments, balance delivery settlements, and mock UPI/Card processing.
 */

const delay = (ms = 1000) => new Promise((resolve) => setTimeout(resolve, ms));

export const paymentService = {
  /**
   * Calculates 40% advance and 60% balance breakdown
   */
  calculateMilestones(totalAmount = 18500) {
    const numericAmount = typeof totalAmount === 'string' 
      ? parseInt(totalAmount.replace(/[^0-9]/g, ''), 10) || 18500 
      : totalAmount;

    const advance = Math.round(numericAmount * 0.4);
    const balance = numericAmount - advance;
    const emiOption = Math.round(numericAmount / 3);

    return {
      total: numericAmount,
      advance,
      balance,
      emiOption,
      formattedTotal: `₹${numericAmount.toLocaleString('en-IN')}`,
      formattedAdvance: `₹${advance.toLocaleString('en-IN')}`,
      formattedBalance: `₹${balance.toLocaleString('en-IN')}`,
      formattedEmi: `₹${emiOption.toLocaleString('en-IN')}/mo (3 months)`
    };
  },

  /**
   * Process mock payment
   */
  async processPayment({ orderId, amount, method = 'upi', splitType = 'advance' }) {
    await delay(1200);

    const transactionId = `TXN-ST-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

    return {
      success: true,
      transactionId,
      orderId,
      amount,
      method,
      splitType,
      paidAt: new Date().toISOString(),
      receiptUrl: '#',
      status: 'Escrow Secured'
    };
  }
};
