import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../store/useAuth';
import { orderService } from '../../services/orders';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import {
  Inbox,
  Kanban,
  Sliders,
  Truck,
  TrendingUp,
  FileCheck2,
  ArrowRight,
} from 'lucide-react';

export const TailorDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const load = async () => {
      if (!user) return;
      const list = await orderService.getOrdersByTailor(user.id);
      setOrders(list);
    };
    load();
    window.addEventListener('storage', load);
    return () => window.removeEventListener('storage', load);
  }, [user]);

  const activeOrder = orders.find((o) => o.status !== 'Delivered') || orders[0];
  const newRequests = orders.filter((o) => o.status === 'Requested').length;

  return (
    <div className="space-y-8">
      {/* Simple Welcome Banner */}
      <Card variant="mint" className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-fraunces text-2xl sm:text-3xl text-plum">
            Hi, {user?.name || 'Master Tailor'}
          </h1>
          <p className="text-sm text-plum-soft">
            {user?.city || 'Jaipur'} · {user?.primarySpecialty || 'Custom Tailoring'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="mint" size="md" icon={Inbox} onClick={() => navigate('/tailor/inbox')}>
            Requests ({newRequests})
          </Button>
          <Button variant="secondary" size="md" icon={Kanban} onClick={() => navigate('/tailor/orders')}>
            Orders
          </Button>
        </div>
      </Card>

      {/* Clean Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5 space-y-1">
          <p className="text-sm text-plum-soft">Active orders</p>
          <p className="font-fraunces text-3xl text-plum">{orders.length}</p>
        </Card>
        <Card className="p-5 space-y-1">
          <p className="text-sm text-plum-soft">Monthly capacity</p>
          <p className="font-fraunces text-3xl text-emerald-800">4 / 6</p>
        </Card>
        <Card className="p-5 space-y-1">
          <p className="text-sm text-plum-soft">Rating</p>
          <p className="font-fraunces text-3xl text-plum">4.9 ★</p>
        </Card>
      </div>

      {/* Current Order */}
      {activeOrder && (
        <div className="space-y-3">
          <h2 className="font-fraunces text-xl text-plum">Current order</h2>
          <Card
            interactive
            onClick={() => navigate('/tailor/orders')}
            className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <p className="text-xs text-plum-soft font-medium">#{activeOrder.id}</p>
              <h3 className="font-fraunces text-xl text-plum mt-0.5">{activeOrder.title}</h3>
              <p className="text-sm text-plum-soft mt-0.5">
                Customer: {activeOrder.customerName} · Due: {activeOrder.estimatedDelivery}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium px-3 py-1 rounded-full bg-mint text-emerald-950">
                {activeOrder.status}
              </span>
              <ArrowRight className="w-4 h-4 text-plum-soft" />
            </div>
          </Card>
        </div>
      )}

      {/* Simple Tools Links */}
      <div className="space-y-3">
        <h2 className="font-fraunces text-xl text-plum">More tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Pricing & dates', desc: 'Rates and days off', path: '/tailor/pricing', icon: Sliders },
            { label: 'Shipping', desc: 'Pack and dispatch', path: '/tailor/dispatch', icon: Truck },
            { label: 'Reports', desc: 'Sales and ratings', path: '/tailor/analytics', icon: TrendingUp },
            { label: 'Verification', desc: 'Account KYC status', path: '/tailor/kyc', icon: FileCheck2 },
          ].map((tool) => {
            const Icon = tool.icon;
            return (
              <Card
                key={tool.path}
                interactive
                onClick={() => navigate(tool.path)}
                className="p-5 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-mint/60 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-emerald-800" />
                </div>
                <div>
                  <p className="font-medium text-sm text-plum">{tool.label}</p>
                  <p className="text-xs text-plum-soft">{tool.desc}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};
