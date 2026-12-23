import React from 'react';
import { Outlet, NavLink, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../store/useAuth';
import { Button } from '../../components/Button';
import { ToastContainer } from '../../components/Toast';
import { NotificationBell } from '../../components/NotificationBell';
import { ScissorsIcon } from '../../components/Doodles';
import {
  Home,
  Inbox,
  Kanban,
  Award,
  Wallet,
  LogOut,
  AlertTriangle,
} from 'lucide-react';

export const TailorLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Home', path: '/tailor', icon: Home, end: true },
    { label: 'Requests', path: '/tailor/inbox', icon: Inbox },
    { label: 'Orders', path: '/tailor/orders', icon: Kanban },
    { label: 'Portfolio', path: '/tailor/portfolio', icon: Award },
    { label: 'Earnings', path: '/tailor/earnings', icon: Wallet },
  ];

  const isPendingKyc = user?.kycStatus === 'pending' || !user?.verified;

  return (
    <div className="min-h-screen bg-[#F6FBF8] flex flex-col font-sans text-plum">
      {isPendingKyc && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-sm text-amber-900">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
            <span className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              Your account verification is under review.
            </span>
            <Link to="/tailor/kyc" className="underline font-medium whitespace-nowrap">
              View status
            </Link>
          </div>
        </div>
      )}

      <header className="bg-white border-b border-mint sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/tailor" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-mint flex items-center justify-center">
              <ScissorsIcon className="w-5 h-5 -rotate-45" color="#2E8B57" />
            </div>
            <span className="font-fraunces text-xl font-semibold text-plum">
              Stitchly
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) =>
                    `px-3.5 py-2 text-sm font-medium rounded-lg flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-mint text-emerald-950 font-semibold'
                        : 'text-plum-soft hover:text-plum hover:bg-[#F6FBF8]'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <NotificationBell theme="tailor" />
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              icon={LogOut}
              className="hidden sm:inline-flex"
            >
              Sign out
            </Button>
          </div>
        </div>

        <div className="md:hidden border-t border-mint/60 bg-[#F6FBF8] overflow-x-auto no-scrollbar">
          <nav className="px-3 py-2 flex items-center gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) =>
                    `px-3 py-1.5 text-sm font-medium rounded-lg flex items-center gap-1.5 whitespace-nowrap ${
                      isActive
                        ? 'bg-emerald-700 text-white'
                        : 'text-plum-soft hover:text-plum hover:bg-white'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        <Outlet />
      </main>

      <ToastContainer />
    </div>
  );
};
