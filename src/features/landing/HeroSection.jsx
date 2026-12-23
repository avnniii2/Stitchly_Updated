import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/Button';
import { ArrowRight } from 'lucide-react';

export const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-16 sm:py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <h1 className="font-fraunces text-4xl sm:text-5xl text-plum font-normal leading-tight">
              Custom outfits,{' '}
              <span className="chalk-underline">made simple</span>.
            </h1>

            <p className="text-base sm:text-lg text-plum-soft leading-relaxed max-w-lg mx-auto lg:mx-0">
              Design your Indian ethnic or wedding outfit online, pick a trusted
              tailor, and track every step until delivery — with no shop visits.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/signup')}
                icon={ArrowRight}
                iconPosition="right"
                className="w-full sm:w-auto"
              >
                Design your outfit
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate('/tailors')}
                className="w-full sm:w-auto"
              >
                Browse tailors
              </Button>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-md rounded-3xl overflow-hidden bg-white border border-plum/10 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80"
                alt="Custom embroidered Indian ethnic outfit"
                className="w-full aspect-[4/4.3] object-cover object-top"
              />
              <div className="p-5 flex items-center justify-between">
                <div>
                  <p className="font-fraunces text-lg text-plum">
                    Royal Silk Lehenga
                  </p>
                  <p className="text-sm text-plum-soft">
                    Custom stitched in Jaipur
                  </p>
                </div>
                <span className="text-sm font-medium text-emerald-800 bg-mint/60 px-3 py-1 rounded-full">
                  4.9 ★
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
