import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SEED_USERS } from '../../data/seed';
import { Button } from '../../components/Button';
import { MapPin, Star } from 'lucide-react';

export const TailorSpotlightSection = () => {
  const navigate = useNavigate();
  const tailors = SEED_USERS.filter((u) => u.role === 'tailor' && u.verified).slice(0, 3);

  return (
    <section className="py-16 bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-fraunces text-3xl sm:text-4xl text-plum font-normal">
              Trusted tailors
            </h2>
            <p className="text-base text-plum-soft mt-2">
              Verified local experts ready to stitch your outfit.
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={() => navigate('/tailors')}>
            View all tailors
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tailors.map((tailor) => (
            <div
              key={tailor.id}
              onClick={() => navigate('/tailors')}
              className="cursor-pointer rounded-2xl bg-white p-6 border border-plum/10 hover:border-rose-deep/40 shadow-sm transition-colors space-y-4"
            >
              <div className="flex items-center gap-3.5">
                <img
                  src={tailor.avatar}
                  alt={tailor.name}
                  className="w-12 h-12 rounded-xl object-cover border border-plum/10"
                />
                <div className="min-w-0">
                  <h3 className="font-fraunces text-lg text-plum truncate">
                    {tailor.name}
                  </h3>
                  <p className="text-sm text-plum-soft flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    {tailor.city}
                  </p>
                </div>
              </div>

              <p className="text-sm text-plum-soft">
                {tailor.primarySpecialty}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-plum/10 text-sm">
                <span className="flex items-center gap-1 font-medium text-plum">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  {tailor.rating || '4.9'}
                </span>
                <span className="text-rose-deep font-medium">View profile →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
