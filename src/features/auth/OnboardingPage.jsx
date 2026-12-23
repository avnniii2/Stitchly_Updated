import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../store/useAuth';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Stepper } from '../../components/Stepper';
import { CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

const COLORS = [
  { id: 'pastel', label: 'Soft Pastels', swatch: '#F9D5DC' },
  { id: 'jewel', label: 'Deep Jewel Tones', swatch: '#881337' },
  { id: 'earthy', label: 'Warm & Earthy', swatch: '#D97706' },
  { id: 'ivory', label: 'Ivory & Gold', swatch: '#FFF1B8' },
];

const OCCASIONS = [
  { id: 'sangeet', label: 'Sangeet & Mehendi' },
  { id: 'wedding', label: 'Wedding' },
  { id: 'festive', label: 'Festivals & Puja' },
  { id: 'reception', label: 'Party & Reception' },
];

export const OnboardingPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedColor, setSelectedColor] = useState('pastel');
  const [selectedOccasion, setSelectedOccasion] = useState('sangeet');

  const isTailor = user?.role === 'tailor';

  const finishOnboarding = () => {
    try {
      localStorage.setItem(
        'stitchly_user_preferences',
        JSON.stringify({ color: selectedColor, occasion: selectedOccasion })
      );
    } catch {}
    navigate(isTailor ? '/tailor' : '/app');
  };

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4">
      <div className="max-w-lg w-full space-y-6">
        <div className="text-center space-y-1">
          <h1 className="font-fraunces text-3xl text-plum">
            Welcome, {user?.name?.split(' ')[0] || 'friend'}!
          </h1>
          <p className="text-sm text-plum-soft">
            {isTailor ? 'Quick setup for your tailor profile.' : 'A quick 2-step setup before you start.'}
          </p>
        </div>

        <Stepper
          steps={[
            { title: 'Welcome' },
            { title: isTailor ? 'Review' : 'Style' },
            { title: 'Done' },
          ]}
          currentStep={step}
        />

        <Card className="p-6 sm:p-8">
          {step === 1 && (
            <div className="space-y-5 text-center">
              <p className="text-base text-plum leading-relaxed">
                {isTailor
                  ? 'You can view customer requests, send quotes, and update order progress right from your dashboard.'
                  : 'Design outfits, choose a trusted tailor, and track your order from start to finish — all in one place.'}
              </p>
              <Button variant="primary" size="md" onClick={() => setStep(2)} icon={ArrowRight} iconPosition="right">
                Continue
              </Button>
            </div>
          )}

          {step === 2 && !isTailor && (
            <div className="space-y-6">
              <div className="space-y-2.5">
                <p className="text-sm font-medium text-plum">What colors do you like?</p>
                <div className="grid grid-cols-2 gap-2.5">
                  {COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedColor(c.id)}
                      className={`p-3 rounded-xl border text-left flex items-center gap-2.5 text-sm transition-colors ${
                        selectedColor === c.id
                          ? 'border-rose-deep bg-[#FFF5F7] font-medium'
                          : 'border-plum/10 bg-white hover:bg-cream'
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full border border-plum/15 shrink-0" style={{ backgroundColor: c.swatch }} />
                      <span>{c.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-sm font-medium text-plum">What are you shopping for?</p>
                <div className="grid grid-cols-2 gap-2.5">
                  {OCCASIONS.map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => setSelectedOccasion(o.id)}
                      className={`p-3 rounded-xl border text-left text-sm transition-colors ${
                        selectedOccasion === o.id
                          ? 'border-rose-deep bg-[#FFF5F7] font-medium'
                          : 'border-plum/10 bg-white hover:bg-cream'
                      }`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <Button variant="ghost" size="sm" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button variant="primary" size="md" onClick={() => setStep(3)}>
                  Save & continue
                </Button>
              </div>
            </div>
          )}

          {step === 2 && isTailor && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-emerald-700 shrink-0" />
                <div>
                  <h2 className="font-medium text-plum">Account under review</h2>
                  <p className="text-sm text-plum-soft">
                    You can already explore the dashboard while our team checks your documents.
                  </p>
                </div>
              </div>
              <div className="flex justify-between pt-2">
                <Button variant="ghost" size="sm" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button variant="mint" size="md" onClick={() => setStep(3)}>
                  Continue
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5 text-center">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h2 className="font-fraunces text-2xl text-plum">You’re all set!</h2>
              <Button variant="primary" size="lg" onClick={finishOnboarding} icon={ArrowRight} iconPosition="right">
                Go to Dashboard
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};
