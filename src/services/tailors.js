import { getStoredUsers, saveStoredUsers } from './storage';

const delay = (ms = 250) => new Promise(resolve => setTimeout(resolve, ms));

export const tailorService = {
  /**
   * Get all tailors with optional filtering
   */
  async getTailors({ city = 'all', specialty = 'all', search = '', verifiedOnly = false } = {}) {
    await delay(200);
    const users = getStoredUsers();
    let tailors = users.filter(u => u.role === 'tailor');

    if (verifiedOnly) {
      tailors = tailors.filter(t => t.verified);
    }

    if (city && city !== 'all') {
      tailors = tailors.filter(t => t.city?.toLowerCase() === city.toLowerCase());
    }

    if (specialty && specialty !== 'all') {
      tailors = tailors.filter(t => 
        t.primarySpecialty?.toLowerCase().includes(specialty.toLowerCase()) ||
        t.specialties?.some(s => s.toLowerCase().includes(specialty.toLowerCase()))
      );
    }

    if (search?.trim()) {
      const q = search.toLowerCase().trim();
      tailors = tailors.filter(t => 
        t.name?.toLowerCase().includes(q) ||
        t.city?.toLowerCase().includes(q) ||
        t.primarySpecialty?.toLowerCase().includes(q) ||
        t.specialties?.some(s => s.toLowerCase().includes(q))
      );
    }

    return tailors;
  },

  /**
   * Get tailor by ID
   */
  async getTailorById(id) {
    await delay(150);
    const users = getStoredUsers();
    const tailor = users.find(u => u.id === id && u.role === 'tailor');
    if (!tailor) throw new Error('Tailor not found.');
    return tailor;
  },

  /**
   * Admin: Approve or Reject Tailor KYC
   */
  async updateTailorKycStatus(id, newStatus) {
    await delay(300);
    const users = getStoredUsers();
    const index = users.findIndex(u => u.id === id && u.role === 'tailor');
    if (index === -1) throw new Error('Tailor not found.');

    users[index].kycStatus = newStatus;
    if (newStatus === 'approved') {
      users[index].verified = true;
      users[index].badge = 'Verified Artisan';
    } else if (newStatus === 'rejected') {
      users[index].verified = false;
      users[index].badge = 'Application Rejected';
    }

    saveStoredUsers(users);
    return users[index];
  }
};
