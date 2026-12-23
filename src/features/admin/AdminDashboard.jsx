import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { UserCheck, AlertTriangle, Flag, Layers, Users } from 'lucide-react';

const ORDER_FLOW_DATA = [
  { day: 'Mon', orders: 24 },
  { day: 'Tue', orders: 32 },
  { day: 'Wed', orders: 28 },
  { day: 'Thu', orders: 45 },
  { day: 'Fri', orders: 52 },
  { day: 'Sat', orders: 68 },
  { day: 'Sun', orders: 60 },
];

export const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-fraunces text-2xl sm:text-3xl text-plum">
            Admin overview
          </h1>
          <p className="text-sm text-plum-soft mt-1">
            A quick look at orders, tailor approvals, and platform activity.
          </p>
        </div>

        <Button
          variant="sky"
          size="md"
          icon={UserCheck}
          onClick={() => navigate('/admin/verification')}
        >
          Review approvals
        </Button>
      </div>

      {/* 4 Clean Numbers */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card variant="sky" className="p-5 space-y-1">
          <p className="text-sm text-plum-soft">Active orders</p>
          <p className="font-fraunces text-3xl text-plum">184</p>
        </Card>
        <Card variant="sky" className="p-5 space-y-1">
          <p className="text-sm text-plum-soft">Pending KYC</p>
          <p className="font-fraunces text-3xl text-amber-800">1</p>
        </Card>
        <Card variant="sky" className="p-5 space-y-1">
          <p className="text-sm text-plum-soft">Monthly sales</p>
          <p className="font-fraunces text-3xl text-blue-900">₹38.4L</p>
        </Card>
        <Card variant="sky" className="p-5 space-y-1">
          <p className="text-sm text-plum-soft">Fit success</p>
          <p className="font-fraunces text-3xl text-emerald-800">98.8%</p>
        </Card>
      </div>

      {/* Simple Chart */}
      <Card className="p-6 space-y-4">
        <h2 className="font-fraunces text-xl text-plum">Orders this week</h2>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={ORDER_FLOW_DATA} margin={{ top: 10, right: 10, left: -16, bottom: 0 }}>
              <defs>
                <linearGradient id="orderGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4B77BE" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#4B77BE" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5F1FC" />
              <XAxis dataKey="day" tick={{ fill: '#4A3F5C', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8A7F9C', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', borderRadius: '12px', border: '1px solid #D8E8F8' }} />
              <Area type="monotone" dataKey="orders" stroke="#4B77BE" strokeWidth={2} fillOpacity={1} fill="url(#orderGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Simple Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Approvals', desc: 'Verify new tailors', path: '/admin/verification', icon: UserCheck },
          { label: 'Disputes', desc: 'Resolve order issues', path: '/admin/disputes', icon: AlertTriangle },
          { label: 'Moderation', desc: 'Check flagged items', path: '/admin/moderation', icon: Flag },
          { label: 'Catalog', desc: 'Edit outfits & prices', path: '/admin/catalog', icon: Layers },
          { label: 'Users', desc: 'Manage all accounts', path: '/admin/users', icon: Users },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Card
              key={item.path}
              interactive
              onClick={() => navigate(item.path)}
              className="p-5 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-sky/70 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-blue-800" />
              </div>
              <div>
                <p className="font-medium text-sm text-plum">{item.label}</p>
                <p className="text-xs text-plum-soft">{item.desc}</p>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
