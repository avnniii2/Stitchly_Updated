import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../store/useAuth';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Stepper } from '../../components/Stepper';
import { NeedleIcon, ScissorsIcon, SparkleDoodle } from '../../components/Doodles';
import { Ruler, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';

export const OnboardingPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const isTailor = user?.role === 'tailor';

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#F9D5DC', '#D5EFE3', '#FFE2CF', '#E4DAF6']
      });
    } catch {}
  };

  const finishOnboarding = () => {
    triggerConfetti();
    if (isTailor) {
      navigate('/tailor');
    } else {
      navigate('/app');
    }
  };

  return (
    <div className="min-h-screen bg-cream atelier-grain flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="max-w-2xl w-full space-y-6">
        {/* Top Progress */}
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-blush mx-auto flex items-center justify-center shadow-soft mb-3">
            <NeedleIcon className="w-6 h-6 -rotate-12" color="#D9718A" />
          </div>
          <h2 className="font-fraunces text-2xl md:text-3xl text-plum">
            {isTailor ? 'Welcome to the Master Tailor Guild' : 'Welcome to Your Stitchly Atelier'}
          </h2>
          <p className="text-sm text-plum-soft mt-1">
            {isTailor 
              ? 'Your workshop profile is set up. Let’s configure your craft presence.'
              : 'Let’s personalize your custom ethnic wardrobe preferences.'}
          </p>
        </div>

        <Stepper
          steps={[
            { title: 'Welcome' },
            { title: isTailor ? 'Verification' : 'Measurements' },
            { title: 'Ready' }
          ]}
          currentStep={step}
        />

        {/* Step Card Content */}
        <Card variant="glass" className="p-6 md:p-8 relative">
          {step === 1 && (
            <div className="space-y-5 text-center">
              <div className="w-16 h-16 rounded-full bg-peach/50 mx-auto flex items-center justify-center">
                <SparkleDoodle className="w-8 h-8 text-rose-deep" />
              </div>
              <h3 className="font-fraunces text-xl md:text-2xl text-plum">
                Namaste, {user?.name}!
              </h3>
              <p className="text-sm text-plum-soft leading-relaxed max-w-md mx-auto">
                {isTailor ? (
                  <>
                    You have joined Stitchly’s network of verified heritage karigars from <strong>{user?.city || 'Jaipur'}</strong>. 
                    We connect you directly with clients seeking your specialization in <strong>{user?.primarySpecialty || 'Bespoke tailoring'}</strong>.
                  </>
                ) : (
                  <>
                    You now have access to our AI Ethnic Studio, curated regional fabric swatches, 
                    and master karigars from Jaipur, Lucknow, Chennai, and Delhi.
                  </>
                )}
              </p>

              <div className="pt-4 flex justify-center">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => setStep(2)}
                  icon={ArrowRight}
                  iconPosition="right"
                >
                  Continue Setup
                </Button>
              </div>
            </div>
          )}

          {step === 2 && !isTailor && (
            <div className="space-y-5">
              <div className="flex items-center gap-3 border-b border-blush/40 pb-4">
                <div className="w-10 h-10 rounded-xl bg-butter flex items-center justify-center">
                  <Ruler className="w-5 h-5 text-amber-800" />
                </div>
                <div>
                  <h3 className="font-fraunces text-lg text-plum">
                    Complimentary Measurement Kit
                  </h3>
                  <p className="text-xs text-plum-soft">
                    How would you like to provide your custom fit measurements?
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white border border-blush/60 shadow-xs hover:border-rose-deep cursor-pointer">
                  <span className="text-xs font-bold text-rose-deep uppercase">Option A</span>
                  <h4 className="text-sm font-semibold text-plum mt-1">Courier Me The Kit</h4>
                  <p className="text-xs text-plum-soft mt-1 leading-relaxed">
                    We will send a gold-stamped measuring tape, fabric swatches, and a video guide to your home.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-blush/60 shadow-xs hover:border-rose-deep cursor-pointer">
                  <span className="text-xs font-bold text-emerald-700 uppercase">Option B</span>
                  <h4 className="text-sm font-semibold text-plum mt-1">Book 10-Min Video Call</h4>
                  <p className="text-xs text-plum-soft mt-1 leading-relaxed">
                    Our fitting stylist guides you live over WhatsApp/Zoom to record all 14 points.
                  </p>
                </div>
              </div>

              <div className="pt-4 flex justify-between items-center">
                <Button variant="ghost" size="sm" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button variant="primary" size="md" onClick={() => setStep(3)}>
                  Next Step
                </Button>
              </div>
            </div>
          )}

          {step === 2 && isTailor && (
            <div className="space-y-5">
              <div className="flex items-center gap-3 border-b border-mint/50 pb-4">
                <div className="w-10 h-10 rounded-xl bg-mint flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-emerald-800" />
                </div>
                <div>
                  <h3 className="font-fraunces text-lg text-plum">
                    Workshop Verification Underway
                  </h3>
                  <p className="text-xs text-plum-soft">
                    Status: <span className="font-bold text-amber-700 uppercase">Application Pending Review</span>
                  </p>
                </div>
              </div>

              <p className="text-sm text-plum leading-relaxed">
                Thank you for submitting your craft credentials. Our artisan vetting team in {user?.city || 'Jaipur'} verifies workshop licenses, master certifications, and seam quality samples within 24 hours.
              </p>

              <div className="p-4 rounded-2xl bg-mint/20 border border-mint text-xs text-emerald-950 space-y-1.5">
                <p className="font-semibold">While you wait:</p>
                <p>• You can explore active orders and sample mock requests</p>
                <p>• Set up your daily stitching capacity and holiday calendar</p>
                <p>• Browse customer inspiration boards</p>
              </div>

              <div className="pt-4 flex justify-between items-center">
                <Button variant="ghost" size="sm" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button variant="mint" size="md" onClick={() => setStep(3)}>
                  Acknowledge & Continue
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5 text-center">
              <div className="w-16 h-16 rounded-full bg-mint/50 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-700" />
              </div>
              <h3 className="font-fraunces text-xl md:text-2xl text-plum">
                You’re All Set!
              </h3>
              <p className="text-sm text-plum-soft leading-relaxed max-w-md mx-auto">
                {isTailor 
                  ? 'Your master artisan workspace is ready. You can view demo orders, preview client measurement sheets, and track earnings.'
                  : 'Your atelier account is live. You can test the AI Studio, request tailor matches, and track custom orders.'}
              </p>

              <div className="pt-4 flex justify-center">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={finishOnboarding}
                  icon={ArrowRight}
                  iconPosition="right"
                  className="font-semibold"
                >
                  Enter My {isTailor ? 'Tailor Workshop' : 'Customer Atelier'}
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};
