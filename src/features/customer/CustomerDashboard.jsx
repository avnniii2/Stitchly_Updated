import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../store/useAuth';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { TapeMeasure } from '../../components/TapeMeasure';
import { Modal } from '../../components/Modal';
import { NeedleIcon, ScissorsIcon, SparkleDoodle, PinIcon } from '../../components/Doodles';
import { 
  Sparkles, 
  ShoppingBag, 
  Ruler, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  Camera, 
  Calendar,
  Star,
  ExternalLink
} from 'lucide-react';
import { motion } from 'framer-motion';

export const CustomerDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedOrderModal, setSelectedOrderModal] = useState(null);

  const activeOrder = user?.orders?.find(o => o.status.includes('Progress')) || {
    id: 'ST-8921',
    title: 'Mulberry Silk Zari Lehenga',
    occasion: "Sister's Sangeet",
    color: 'Rose Gold & Wine',
    amount: '₹18,500',
    tailorName: 'Master Rahmatullah Khan',
    tailorCity: 'Jaipur',
    status: 'In Progress (Embroidery)',
    estimatedDelivery: '04 Oct 2026',
    timeline: [
      { title: 'AI Concept Finalized', date: '18 Sep', done: true },
      { title: 'Doorstep Swatches Approved', date: '20 Sep', done: true },
      { title: 'Fabric Cut & Basted', date: '22 Sep', done: true },
      { title: 'Hand Zari & Mukaish Work', date: 'Live now', active: true },
      { title: 'Atelier Fit & Quality Check', date: '01 Oct', done: false },
      { title: 'Express Delivery to Doorstep', date: '04 Oct', done: false },
    ]
  };

  const pastOrders = user?.orders?.filter(o => o.status === 'Delivered') || [];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-blush/40 via-peach/30 to-cream border border-blush/60 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-soft">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/80 border border-blush text-[11px] font-semibold text-rose-deep uppercase tracking-wider">
            <SparkleDoodle className="w-3.5 h-3.5" color="#D9718A" />
            <span>Personal Atelier Hub</span>
          </div>
          <h1 className="font-fraunces text-2xl sm:text-3xl text-plum">
            Welcome back, {user?.name || 'Priya'}!
          </h1>
          <p className="text-xs sm:text-sm text-plum-soft">
            Your custom bridal lehenga is currently on the embroidery frame in Jaipur.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="primary"
            size="md"
            icon={Sparkles}
            onClick={() => navigate('/app/studio')}
            className="shadow-soft-blush text-xs sm:text-sm"
          >
            Open AI Studio
          </Button>
          <Button
            variant="secondary"
            size="md"
            icon={Ruler}
            onClick={() => navigate('/app/measurements')}
            className="text-xs sm:text-sm"
          >
            My Measurements
          </Button>
        </div>
      </div>

      {/* Grid: Active Order + Quick Stats / Measurements */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Active Order Spotlight Card */}
        <div className="lg:col-span-8">
          <Card variant="blush" className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-blush/50 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-rose-deep">
                  Active Commission • Order #{activeOrder.id}
                </span>
                <h3 className="font-fraunces text-xl sm:text-2xl text-plum mt-0.5">
                  {activeOrder.title}
                </h3>
                <p className="text-xs text-plum-soft">
                  Occasion: {activeOrder.occasion} • Palette: {activeOrder.color}
                </p>
              </div>

              <div className="text-left sm:text-right">
                <span className="text-xs text-plum-soft block">Est. Delivery</span>
                <span className="text-sm font-bold text-plum flex items-center sm:justify-end gap-1">
                  <Calendar className="w-3.5 h-3.5 text-rose-deep" />
                  {activeOrder.estimatedDelivery}
                </span>
              </div>
            </div>

            {/* Tape Measure Progress */}
            <div className="space-y-2">
              <TapeMeasure 
                progress={65} 
                label="Craft Progress • Hand Zari & Mukaish Work" 
              />
              <p className="text-[11px] text-plum-soft flex items-center justify-between">
                <span>Matched Tailor: <strong className="text-plum">{activeOrder.tailorName}</strong> ({activeOrder.tailorCity})</span>
                <span className="font-semibold text-rose-deep">Stage 4 of 6</span>
              </p>
            </div>

            {/* Stage Milestone Circles */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-2">
              {activeOrder.timeline.map((step, idx) => (
                <div 
                  key={idx} 
                  className={`p-2.5 rounded-xl border text-center flex flex-col justify-between ${
                    step.done 
                      ? 'bg-mint/40 border-mint text-emerald-950' 
                      : step.active 
                      ? 'bg-blush/40 border-rose-deep ring-2 ring-blush text-plum font-semibold' 
                      : 'bg-cream-100 border-plum/10 text-plum-soft/70'
                  }`}
                >
                  <span className="text-[10px] font-bold block mb-1">
                    {step.done ? '✓ Done' : step.active ? '● Live' : `0${idx + 1}`}
                  </span>
                  <span className="text-[10px] leading-tight line-clamp-2">
                    {step.title}
                  </span>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-blush/40">
              <span className="text-xs text-plum-soft">
                Total atelier investment: <strong className="text-plum">{activeOrder.amount}</strong>
              </span>

              <Button
                variant="primary"
                size="sm"
                icon={Camera}
                onClick={() => setSelectedOrderModal(activeOrder)}
                className="w-full sm:w-auto"
              >
                View Workshop Photo Milestones
              </Button>
            </div>
          </Card>
        </div>

        {/* Sidebar: Saved Measurements & Tailor Match Info */}
        <div className="lg:col-span-4 space-y-6">
          {/* Saved Measurements Summary */}
          <Card variant="glass" className="p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-blush/40 pb-3">
              <div className="flex items-center gap-2">
                <Ruler className="w-4 h-4 text-rose-deep" />
                <h4 className="font-fraunces text-base text-plum font-semibold">
                  Saved Measurements
                </h4>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-mint text-emerald-950">
                Verified
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-cream-100 p-2.5 rounded-xl border border-plum/5">
                <span className="text-plum-soft block text-[10px]">Bust</span>
                <span className="font-mono font-bold text-plum text-sm">36.0 in</span>
              </div>
              <div className="bg-cream-100 p-2.5 rounded-xl border border-plum/5">
                <span className="text-plum-soft block text-[10px]">Waist</span>
                <span className="font-mono font-bold text-plum text-sm">29.0 in</span>
              </div>
              <div className="bg-cream-100 p-2.5 rounded-xl border border-plum/5">
                <span className="text-plum-soft block text-[10px]">Hip</span>
                <span className="font-mono font-bold text-plum text-sm">39.0 in</span>
              </div>
              <div className="bg-cream-100 p-2.5 rounded-xl border border-plum/5">
                <span className="text-plum-soft block text-[10px]">Shoulder</span>
                <span className="font-mono font-bold text-plum text-sm">14.5 in</span>
              </div>
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate('/app/measurements')}
              className="w-full text-xs"
            >
              Update or Request Tape Kit
            </Button>
          </Card>

          {/* Doorstep Swatches Status */}
          <Card variant="glass" className="p-5 border-dashed border-rose-deep/30 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-rose-deep uppercase tracking-wider">
              <SparkleDoodle className="w-3.5 h-3.5" color="#D9718A" />
              <span>Doorstep Swatch Box</span>
            </div>
            <p className="text-xs text-plum-soft leading-relaxed">
              Box #SW-4192 delivered and approved on 20 Sep. 3 mulberry silk fabric swatches stored in your profile.
            </p>
          </Card>
        </div>

      </div>

      {/* Delivered / Past Orders History */}
      <div className="space-y-4">
        <h3 className="font-fraunces text-xl text-plum">
          Past Atelier Creations
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card variant="glass" className="p-5 flex flex-col justify-between space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-mint text-emerald-950">
                  Delivered • Order #ST-7430
                </span>
                <h4 className="font-fraunces text-base text-plum font-semibold mt-1.5">
                  Raw Silk Princess Cut Blouse
                </h4>
                <p className="text-xs text-plum-soft">
                  Tailored by Meenakshi Sundaram (Bengaluru)
                </p>
              </div>
              <span className="text-xs font-bold text-plum">₹4,200</span>
            </div>

            <div className="bg-cream-100 p-3 rounded-xl border border-plum/5 text-xs text-plum-soft italic">
              "The fit on the armholes and princess dart was utterly flawless. Zero alterations needed!"
              <div className="flex text-amber-500 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-current" />
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center pt-2 text-xs">
              <span className="text-plum-soft">Delivered on 24 Aug 2026</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/app/studio')}
                className="text-rose-deep text-xs font-semibold"
              >
                Re-order silhouette
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Milestone Photo Modal */}
      <Modal
        isOpen={Boolean(selectedOrderModal)}
        onClose={() => setSelectedOrderModal(null)}
        title="Live Workshop Milestones"
        subtitle={`Order #${selectedOrderModal?.id} • Master Rahmatullah Khan, Jaipur`}
        maxWidth="max-w-2xl"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl overflow-hidden border border-blush relative aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&auto=format&fit=crop&q=80"
                alt="Embroidery Frame"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-3">
                <span className="text-xs text-white font-medium">Stage 4: Hand Zardozi on Karchob Frame</span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden border border-blush relative aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500&auto=format&fit=crop&q=80"
                alt="Chalk Marking"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-3">
                <span className="text-xs text-white font-medium">Stage 3: 32-Kali Tailor Chalk Pattern</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-cream-100 border border-plum/10 text-xs text-plum-soft space-y-1.5">
            <div className="flex items-center gap-1.5 text-plum font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Tailor Note from Master Rahmatullah:</span>
            </div>
            <p>
              "The zari dabka gold threads have been hand-tested against the rose silk base. The basting drape aligns with your 29-inch waist specification with 2.5-inch hidden internal margins."
            </p>
          </div>

          <div className="pt-2 flex justify-end">
            <Button variant="primary" size="sm" onClick={() => setSelectedOrderModal(null)}>
              Done
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  );
};
