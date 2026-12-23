import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../../components/Button';
import { NeedleIcon } from '../../components/Doodles';
import { ArrowRight } from 'lucide-react';

export const CtaFooterSection = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-white border-t border-plum/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="rounded-3xl bg-cream border border-blush p-8 sm:p-12 text-center space-y-5">
          <h2 className="font-fraunces text-3xl sm:text-4xl text-plum font-normal">
            Ready to start?
          </h2>
          <p className="text-base text-plum-soft max-w-md mx-auto">
            Create your first custom outfit in minutes and get matched with a verified tailor.
          </p>
          <div className="pt-2">
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate('/signup')}
              icon={ArrowRight}
              iconPosition="right"
            >
              Get started free
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-plum/10 pt-8 text-sm text-plum-soft">
        <div className="flex items-center gap-2">
          <NeedleIcon className="w-4 h-4 -rotate-12" color="#D9718A" />
          <span className="font-fraunces text-base text-plum font-semibold">Stitchly</span>
          <span>• © {new Date().getFullYear()}</span>
        </div>

        <div className="flex items-center gap-6">
          <Link to="/how-it-works" className="hover:text-plum transition-colors">
            How it works
          </Link>
          <Link to="/tailors" className="hover:text-plum transition-colors">
            Tailors
          </Link>
          <Link to="/inspiration" className="hover:text-plum transition-colors">
            Inspiration
          </Link>
          <Link to="/login" className="hover:text-plum transition-colors">
            Log in
          </Link>
        </div>
      </div>
    </footer>
  );
};
