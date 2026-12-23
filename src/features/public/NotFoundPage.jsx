import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/Button';
import { Home } from 'lucide-react';

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-6 text-center">
      <div className="max-w-md w-full rounded-2xl bg-white p-8 border border-plum/10 shadow-sm space-y-4">
        <p className="text-sm font-medium text-rose-deep">404</p>
        <h1 className="font-fraunces text-3xl text-plum">Page not found</h1>
        <p className="text-sm text-plum-soft">
          Sorry, we couldn’t find the page you’re looking for.
        </p>
        <div className="pt-2">
          <Button variant="primary" size="md" icon={Home} onClick={() => navigate('/')}>
            Go home
          </Button>
        </div>
      </div>
    </div>
  );
};
