import React, { useState } from 'react';
import { useAuth } from '../../store/useAuth';
import { useUI } from '../../store/useUI';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Ruler, CheckCircle2, Video, Package, Save } from 'lucide-react';

export const CustomerMeasurements = () => {
  const { user } = useAuth();
  const { addToast } = useUI();

  const [measurements, setMeasurements] = useState(
    user?.savedMeasurements || {
      bust: 36,
      waist: 29,
      hip: 39,
      shoulder: 14.5,
      blouseLength: 15,
      lehengaLength: 41,
      armhole: 16,
    }
  );

  const handleChange = (key, val) => {
    setMeasurements((prev) => ({ ...prev, [key]: val }));
  };

  const handleSave = () => {
    addToast({
      title: 'Measurements Updated',
      message: 'Saved securely to your Stitchly profile and linked to master tailors.',
      type: 'success'
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-fraunces text-2xl sm:text-3xl text-plum">
          Doorstep Measurement Profile
        </h1>
        <p className="text-xs sm:text-sm text-plum-soft mt-1">
          Precision 14-point tailoring profile. Backed by our 100% Free Doorstep Alteration Guarantee.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card variant="glass" className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-butter flex items-center justify-center shrink-0">
            <Package className="w-5 h-5 text-amber-800" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-plum">Doorstep Kit Status</h4>
            <p className="text-[11px] text-plum-soft">Tape Measure #TM-89 Delivered</p>
          </div>
        </Card>

        <Card variant="glass" className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-mint flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5 text-emerald-800" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-plum">Atelier Fit Status</h4>
            <p className="text-[11px] text-emerald-800 font-semibold">Verified by Senior Stylist</p>
          </div>
        </Card>

        <Card variant="glass" className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blush flex items-center justify-center shrink-0">
            <Video className="w-5 h-5 text-rose-deep" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-plum">Virtual Fitting Help</h4>
            <p className="text-[11px] text-plum-soft">10-Min Video Call Available</p>
          </div>
        </Card>
      </div>

      {/* Measurement Inputs Grid */}
      <Card variant="glass" className="p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-blush/40 pb-4">
          <h3 className="font-fraunces text-lg text-plum font-semibold">
            Saved Custom Dimensions (Inches)
          </h3>
          <span className="text-xs text-rose-deep font-semibold">
            Standard 2.5-Inch Internal Margin Included
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {Object.entries(measurements).map(([key, val]) => (
            <div key={key} className="space-y-1">
              <label className="text-[11px] font-bold uppercase tracking-wider text-plum capitalize">
                {key.replace(/([A-Z])/g, ' $1')}
              </label>
              <div className="relative thread-input rounded-xl border border-plum/20 bg-cream-100 overflow-hidden">
                <input
                  type="number"
                  step="0.5"
                  value={val}
                  onChange={(e) => handleChange(key, e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono font-bold text-plum bg-transparent focus:outline-none"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-plum-soft font-mono">
                  in
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-blush/40 flex justify-end">
          <Button
            variant="primary"
            size="md"
            icon={Save}
            onClick={handleSave}
            className="shadow-soft-blush"
          >
            Save Measurements
          </Button>
        </div>
      </Card>
    </div>
  );
};
