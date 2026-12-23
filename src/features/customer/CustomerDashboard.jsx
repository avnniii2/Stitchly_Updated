import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../store/useAuth';
import { useWishlist } from '../../store/useWishlist';
import { orderService } from '../../services/orders';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import {
  Sparkles,
  ShoppingBag,
  Heart,
  Users,
  Ruler,
  ArrowRight,
  Clock,
} from 'lucide-react';

export const CustomerDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { items: wishlistItems } = useWishlist();
  const [orders, setOrders] = useState([]);

  const loadData = async () => {
    const userOrders = await orderService.getOrders({
      userId: user?.id,
      role: 'customer',
    });
    setOrders(userOrders);
  };

  useEffect(() => {
    loadData();
    window.addEventListener('storage', loadData);
    return () => window.removeEventListener('storage', loadData);
  }, [user]);

  const activeOrder = orders.find((o) => o.status !== 'Delivered') || orders[0];
  const progressPercent = activeOrder
    ? Math.min(100, Math.round(((activeOrder.step || 2) / 6) * 100))
    : 0;

  return (
    <div className="space-y-8">
      {/* Simple Welcome Card */}
      <Card variant="blush" className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="font-fraunces text-2xl sm:text-3xl text-plum">
            Hi, {user?.name ? user.name.split(' ')[0] : 'there'}
          </h1>
          <p className="text-sm sm:text-base text-plum-soft">
            What would you like to do today?
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="primary"
            size="md"
            icon={Sparkles}
            onClick={() => navigate('/app/studio')}
          >
            Design an outfit
          </Button>
          <Button
            variant="secondary"
            size="md"
            icon={ShoppingBag}
            onClick={() => navigate('/app/orders')}
          >
            My orders ({orders.length})
          </Button>
        </div>
      </Card>

      {/* Active Order (if any) */}
      {activeOrder && (
        <div className="space-y-3">
          <h2 className="font-fraunces text-xl text-plum">Current order</h2>
          <Card
            interactive
            onClick={() => navigate(`/app/orders/${activeOrder.id}`)}
            className="p-6 space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-xs text-plum-soft font-medium">Order #{activeOrder.id}</p>
                <h3 className="font-fraunces text-xl text-plum mt-0.5">
                  {activeOrder.title}
                </h3>
                <p className="text-sm text-plum-soft mt-0.5">
                  Tailor: {activeOrder.tailorName}
                </p>
              </div>
              <span className="self-start sm:self-center text-sm font-medium px-3 py-1 rounded-full bg-blush/50 text-plum">
                {activeOrder.status}
              </span>
            </div>

            {/* Simple Progress Bar */}
            <div className="space-y-1.5">
              <div className="h-2 rounded-full bg-cream overflow-hidden border border-plum/10">
                <div
                  className="h-full bg-rose-deep rounded-full transition-all"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-plum-soft">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  Expected: {activeOrder.estimatedDelivery}
                </span>
                <span className="text-rose-deep font-medium flex items-center gap-1">
                  View details <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Simple Quick Shortcuts */}
      <div className="space-y-3">
        <h2 className="font-fraunces text-xl text-plum">Quick links</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card
            interactive
            onClick={() => navigate('/app/wishlist')}
            className="p-5 flex items-center gap-4"
          >
            <div className="w-11 h-11 rounded-xl bg-blush/50 flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5 text-rose-deep" />
            </div>
            <div>
              <h3 className="font-medium text-plum">Saved designs</h3>
              <p className="text-sm text-plum-soft">{wishlistItems.length} saved</p>
            </div>
          </Card>

          <Card
            interactive
            onClick={() => navigate('/app/measurements')}
            className="p-5 flex items-center gap-4"
          >
            <div className="w-11 h-11 rounded-xl bg-peach/60 flex items-center justify-center shrink-0">
              <Ruler className="w-5 h-5 text-amber-800" />
            </div>
            <div>
              <h3 className="font-medium text-plum">My sizes</h3>
              <p className="text-sm text-plum-soft">Update measurements</p>
            </div>
          </Card>

          <Card
            interactive
            onClick={() => navigate('/app/group')}
            className="p-5 flex items-center gap-4"
          >
            <div className="w-11 h-11 rounded-xl bg-mint/60 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5 text-emerald-800" />
            </div>
            <div>
              <h3 className="font-medium text-plum">Wedding group</h3>
              <p className="text-sm text-plum-soft">Order with family</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
