import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../store/useAuth';
import { orderService } from '../../services/orders';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';
import { ArrowRight, Star, Sparkles } from 'lucide-react';

export const CustomerOrders = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    try {
      const list = await orderService.getOrders({ userId: user?.id, role: 'customer' });
      setOrders(list);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
    window.addEventListener('storage', loadOrders);
    return () => window.removeEventListener('storage', loadOrders);
  }, [user]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-fraunces text-2xl sm:text-3xl text-plum">My orders</h1>
          <p className="text-sm text-plum-soft mt-1">
            Click any order to check progress, photos, or chat with your tailor.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          icon={Sparkles}
          onClick={() => navigate('/app/studio')}
        >
          New outfit
        </Button>
      </div>

      {loading ? (
        <p className="text-sm text-plum-soft py-8">Loading orders...</p>
      ) : orders.length === 0 ? (
        <EmptyState
          title="No orders yet"
          description="Design your first custom outfit and send it to a verified tailor."
          actionLabel="Design an outfit"
          onAction={() => navigate('/app/studio')}
        />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const isDelivered = order.status === 'Delivered';
            return (
              <Card
                key={order.id}
                interactive
                onClick={() => navigate(`/app/orders/${order.id}`)}
                className="p-6 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-plum-soft font-medium">#{order.id}</span>
                      <span
                        className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                          isDelivered
                            ? 'bg-mint/70 text-emerald-950'
                            : 'bg-blush/60 text-plum'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <h2 className="font-fraunces text-xl text-plum mt-1">
                      {order.title}
                    </h2>
                    <p className="text-sm text-plum-soft mt-0.5">
                      Tailor: {order.tailorName} ({order.tailorCity})
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-base font-semibold text-plum">{order.amount}</p>
                    <p className="text-xs text-plum-soft">
                      {isDelivered ? `Delivered ${order.deliveredDate || ''}` : `Est. ${order.estimatedDelivery}`}
                    </p>
                  </div>
                </div>

                {isDelivered && order.review && (
                  <div className="flex items-center gap-2 text-sm text-plum-soft pt-2 border-t border-plum/10">
                    <Star className="w-4 h-4 text-amber-500 fill-amber-500 shrink-0" />
                    <span className="truncate">{order.review}</span>
                  </div>
                )}

                <div className="flex items-center justify-end text-sm text-rose-deep font-medium pt-1">
                  Open order <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
