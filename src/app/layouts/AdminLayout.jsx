import React from 'react';
import { Outlet, NavLink, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../store/useAuth';
import { Button } from '../../components/Button';
import { ToastContainer } from '../../components/Toast';
import { NotificationBell } from '../../components/NotificationBell';
import { NeedleIcon } from '../../components/Doodles';
import {
  Activity,
  UserCheck,
  AlertTriangle,
  Layers,
  Users,
  LogOut,
} from 'lucide-react';

export const AdminLayout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Overview', path: '/admin', icon: Activity, end: true },
    { label: 'Approvals', path: '/admin/verification', icon: UserCheck },
    { label: 'Disputes', path: '/admin/disputes', icon: AlertTriangle },
    { label: 'Catalog', path: '/admin/catalog', icon: Layers },
    { label: 'Users', path: '/admin/users', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-[#F6F9FD] flex flex-col font-sans text-plum">
      <header className="bg-white border-b border-sky sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/admin" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-sky flex items-center justify-center">
              <NeedleIcon className="w-5 h-5 -rotate-12" color="#4B77BE" />
            </div>
            <span className="font-fraunces text-xl font-semibold text-plum">
              Stitchly Admin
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
                        ? 'bg-sky text-blue-950 font-semibold'
                        : 'text-plum-soft hover:text-plum hover:bg-[#F6F9FD]'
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
            <NotificationBell theme="admin" />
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

        <div className="md:hidden border-t border-sky/60 bg-[#F6F9FD] overflow-x-auto no-scrollbar">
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
                        ? 'bg-blue-700 text-white'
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
