import React from 'react';
import { Sparkles, Scissors, PackageCheck } from 'lucide-react';

const SIMPLE_STEPS = [
  {
    number: '1',
    title: 'Describe your outfit',
    description: 'Type what you want or pick a style, color, and fabric in a few clicks.',
    icon: Sparkles,
    bg: 'bg-blush/50',
  },
  {
    number: '2',
    title: 'Pick a tailor',
    description: 'Choose from verified tailors, share your sizes, and approve a simple quote.',
    icon: Scissors,
    bg: 'bg-mint/60',
  },
  {
    number: '3',
    title: 'Track & receive',
    description: 'Follow progress photos, chat anytime, and get your outfit delivered to your door.',
    icon: PackageCheck,
    bg: 'bg-sky/60',
  },
];

export const HowItWorksSection = () => {
  return (
    <section className="py-16 bg-white border-y border-plum/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-fraunces text-3xl sm:text-4xl text-plum font-normal">
            How it works
          </h2>
          <p className="text-base text-plum-soft mt-2">
            Three easy steps from idea to doorstep delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SIMPLE_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="p-6 rounded-2xl bg-cream border border-plum/10 space-y-4"
              >
                <div className={`w-11 h-11 rounded-xl ${step.bg} flex items-center justify-center`}>
                  <Icon className="w-5 h-5 text-plum" />
                </div>
                <h3 className="font-fraunces text-xl text-plum">
                  {step.number}. {step.title}
                </h3>
                <p className="text-sm text-plum-soft leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
