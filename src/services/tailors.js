import { getStoredUsers, saveStoredUsers } from './storage';

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export const tailorService = {
  /**
   * Get all tailors with optional filtering
   */
  async getTailors({ city = 'all', specialty = 'all', search = '', verifiedOnly = false } = {}) {
    await delay(150);
    const users = getStoredUsers();
    let tailors = users.filter((u) => u.role === 'tailor');

    if (verifiedOnly) {
      tailors = tailors.filter((t) => t.verified);
    }

    if (city && city !== 'all') {
      tailors = tailors.filter((t) => t.city?.toLowerCase() === city.toLowerCase());
    }

    if (specialty && specialty !== 'all') {
      tailors = tailors.filter((t) =>
        t.primarySpecialty?.toLowerCase().includes(specialty.toLowerCase()) ||
        t.specialties?.some((s) => s.toLowerCase().includes(specialty.toLowerCase()))
      );
    }

    if (search?.trim()) {
      const q = search.toLowerCase().trim();
      tailors = tailors.filter((t) =>
        t.name?.toLowerCase().includes(q) ||
        t.city?.toLowerCase().includes(q) ||
        t.primarySpecialty?.toLowerCase().includes(q) ||
        t.specialties?.some((s) => s.toLowerCase().includes(q))
      );
    }

    return tailors;
  },

  /**
   * Smart Match Algorithm
   * Computes match score percentage based on garment design, customer city, and budget
   */
  async matchTailorsForDesign(design = {}, { city = 'All', budget = 20000 } = {}) {
    await delay(300);
    const users = getStoredUsers();
    const tailors = users.filter((u) => u.role === 'tailor' && u.verified);

    return tailors.map((tailor) => {
      let score = 75; // baseline

      // Specialty alignment
      const specString = (tailor.primarySpecialty + ' ' + (tailor.specialties || []).join(' ')).toLowerCase();
      const garmentType = (design.type || '').toLowerCase();
      const embroideryType = (design.embroidery || '').toLowerCase();

      if (garmentType === 'lehenga' && (specString.includes('lehenga') || specString.includes('bridal'))) {
        score += 15;
      }
      if (garmentType === 'sherwani' && (specString.includes('sherwani') || specString.includes('groom'))) {
        score += 16;
      }
      if (garmentType === 'blouse' && (specString.includes('blouse') || specString.includes('aari'))) {
        score += 15;
      }
      if (embroideryType.includes('zari') && specString.includes('zardozi')) {
        score += 8;
      }
      if (embroideryType.includes('chikankari') && specString.includes('chikankari')) {
        score += 10;
      }

      // City preference bonus
      if (city !== 'All' && tailor.city?.toLowerCase() === city.toLowerCase()) {
        score += 5;
      }

      // Rating bonus
      if (tailor.rating >= 4.95) score += 4;
      else if (tailor.rating >= 4.9) score += 2;

      const finalScore = Math.min(99, Math.max(78, score));

      return {
        ...tailor,
        matchScore: finalScore,
        matchRationale: `Matched for ${tailor.primarySpecialty} with ${tailor.experienceYears}y master craft heritage.`
      };
    }).sort((a, b) => b.matchScore - a.matchScore);
  },

  /**
   * Get tailor by ID
   */
  async getTailorById(id) {
    await delay(100);
    const users = getStoredUsers();
    const tailor = users.find((u) => u.id === id && u.role === 'tailor');
    if (!tailor) throw new Error('Tailor not found.');
    return tailor;
  },

  /**
   * Admin: Approve or Reject Tailor KYC
   */
  async updateTailorKycStatus(id, newStatus, reason = '') {
    await delay(250);
    const users = getStoredUsers();
    const index = users.findIndex((u) => u.id === id && u.role === 'tailor');
    if (index === -1) throw new Error('Tailor not found.');

    users[index].kycStatus = newStatus;
    users[index].kycRejectionReason = reason;

    if (newStatus === 'approved') {
      users[index].verified = true;
      users[index].badge = 'Verified Master Artisan';
    } else if (newStatus === 'rejected') {
      users[index].verified = false;
      users[index].badge = 'Application Rejected';
    }

    saveStoredUsers(users);
    return users[index];
  }
};
