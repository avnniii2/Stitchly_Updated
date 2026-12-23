import React, { useState } from 'react';
import { useAuth } from '../../store/useAuth';
import { useUI } from '../../store/useUI';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Mail, Phone, MapPin, Copy, Check, Gift } from 'lucide-react';

export const CustomerProfile = () => {
  const { user } = useAuth();
  const { addToast } = useUI();
  const [language, setLanguage] = useState('en');
  const [copied, setCopied] = useState(false);
  const [address, setAddress] = useState('402, Palm Heights, Bandra West, Mumbai 400050');
  const [editingAddress, setEditingAddress] = useState(false);

  const referralCode = 'STITCH-PRIYA-88';

  const handleCopyCode = () => {
    navigator.clipboard?.writeText?.(referralCode);
    setCopied(true);
    addToast({ title: 'Referral code copied!', type: 'success' });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="font-fraunces text-2xl sm:text-3xl text-plum">
          {language === 'hi' ? 'मेरी प्रोफ़ाइल' : 'Profile & settings'}
        </h1>
        <p className="text-sm text-plum-soft mt-1">
          {language === 'hi'
            ? 'अपनी जानकारी, भाषा और पता अपडेट करें।'
            : 'Manage your details, language, and delivery address.'}
        </p>
      </div>

      <Card className="p-6 space-y-6">
        <div className="flex items-center gap-4 pb-5 border-b border-plum/10">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
            alt={user?.name}
            className="w-14 h-14 rounded-2xl object-cover border border-plum/10"
          />
          <div>
            <h2 className="font-fraunces text-xl text-plum">{user?.name}</h2>
            <p className="text-sm text-plum-soft capitalize">{user?.role}</p>
          </div>
        </div>

        {/* Language */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-plum">Language / भाषा</p>
          <div className="flex gap-2">
            {[
              { id: 'en', label: 'English' },
              { id: 'hi', label: 'हिन्दी (Hindi)' },
            ].map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setLanguage(l.id)}
                className={`px-4 py-2 rounded-lg text-sm border transition-colors ${
                  language === l.id
                    ? 'bg-rose-deep text-white border-rose-deep'
                    : 'bg-white border-plum/15 text-plum hover:bg-cream'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="space-y-1">
            <span className="text-xs text-plum-soft">Email</span>
            <div className="flex items-center gap-2 p-3 rounded-xl bg-cream border border-plum/10 text-plum">
              <Mail className="w-4 h-4 text-plum-soft shrink-0" />
              <span className="truncate">{user?.email}</span>
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-xs text-plum-soft">Phone</span>
            <div className="flex items-center gap-2 p-3 rounded-xl bg-cream border border-plum/10 text-plum">
              <Phone className="w-4 h-4 text-plum-soft shrink-0" />
              <span>{user?.phone || '+91 98765 43210'}</span>
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="space-y-1.5 text-sm">
          <span className="text-xs text-plum-soft">Delivery address</span>
          {editingAddress ? (
            <div className="space-y-2">
              <textarea
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full p-3 rounded-xl border border-plum/20 text-sm text-plum focus:outline-none"
              />
              <Button variant="primary" size="sm" onClick={() => setEditingAddress(false)}>
                Save
              </Button>
            </div>
          ) : (
            <div className="flex items-start justify-between gap-3 p-3 rounded-xl bg-cream border border-plum/10 text-plum">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-rose-deep shrink-0 mt-0.5" />
                <span>{address}</span>
              </div>
              <button
                type="button"
                onClick={() => setEditingAddress(true)}
                className="text-sm text-rose-deep font-medium hover:underline shrink-0"
              >
                Edit
              </button>
            </div>
          )}
        </div>
      </Card>

      {/* Simple Invite Friends Card */}
      <Card variant="blush" className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-medium text-plum flex items-center gap-2">
            <Gift className="w-4 h-4 text-rose-deep" />
            Invite a friend
          </p>
          <p className="text-sm text-plum-soft">
            Share code <strong className="text-plum font-mono">{referralCode}</strong> — you both get tailoring credit.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          icon={copied ? Check : Copy}
          onClick={handleCopyCode}
        >
          {copied ? 'Copied' : 'Copy code'}
        </Button>
      </Card>
    </div>
  );
};
