import React from 'react';
import { useAuth } from '../../store/useAuth';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { User, Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';

export const CustomerProfile = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="font-fraunces text-2xl sm:text-3xl text-plum">
          Atelier Client Profile
        </h1>
        <p className="text-xs sm:text-sm text-plum-soft mt-1">
          Manage your contact credentials and verified doorstep addresses.
        </p>
      </div>

      <Card variant="glass" className="p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-4 border-b border-blush/40 pb-6">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
            alt={user?.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-blush shadow-xs"
          />
          <div>
            <h2 className="font-fraunces text-xl text-plum">{user?.name}</h2>
            <span className="text-xs text-rose-deep font-semibold uppercase tracking-wider">
              {user?.role} Atelier Member
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-1">
            <span className="text-plum-soft font-semibold">Registered Email</span>
            <div className="flex items-center gap-2 p-3 rounded-xl bg-cream-100 border border-plum/10 text-plum font-mono">
              <Mail className="w-4 h-4 text-plum-soft" />
              <span>{user?.email}</span>
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-plum-soft font-semibold">Registered Mobile</span>
            <div className="flex items-center gap-2 p-3 rounded-xl bg-cream-100 border border-plum/10 text-plum font-mono">
              <Phone className="w-4 h-4 text-plum-soft" />
              <span>{user?.phone || '+91 98765 43210'}</span>
            </div>
          </div>
        </div>

        <div className="space-y-1 pt-2 text-xs">
          <span className="text-plum-soft font-semibold">Primary Doorstep Delivery Address</span>
          <div className="flex items-start gap-2 p-3 rounded-xl bg-cream-100 border border-plum/10 text-plum">
            <MapPin className="w-4 h-4 text-rose-deep shrink-0 mt-0.5" />
            <span>402, Palm Heights, Bandra West, Mumbai, Maharashtra 400050</span>
          </div>
        </div>

        <div className="pt-4 border-t border-blush/40 flex items-center justify-between text-xs">
          <span className="text-emerald-800 font-semibold flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Verified Customer Identity
          </span>
          <Button variant="secondary" size="sm">
            Edit Address Details
          </Button>
        </div>
      </Card>
    </div>
  );
};
