import React, { useState } from 'react';
import { Outlet, Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../store/useAuth';
import { useUI } from '../../store/useUI';
import { Button } from '../../components/Button';
import { Modal } from '../../components/Modal';
import { Drawer } from '../../components/Drawer';
import { ToastContainer } from '../../components/Toast';
import { NeedleIcon } from '../../components/Doodles';
import { Menu, ArrowRight, User, LogOut, Check } from 'lucide-react';

export const PublicLayout = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const {
    activeModal,
    modalData,
    closeModal,
    activeDrawer,
    drawerData,
    closeDrawer,
  } = useUI();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const getDashboardPath = () => {
    if (!user) return '/app';
    if (user.role === 'admin') return '/admin';
    if (user.role === 'tailor') return '/tailor';
    return '/app';
  };

  const navLinks = [
    { label: 'How it works', path: '/how-it-works' },
    { label: 'Tailors', path: '/tailors' },
    { label: 'Inspiration', path: '/inspiration' },
  ];

  return (
    <div className="min-h-screen bg-cream flex flex-col font-sans text-plum">
      {/* Clean Simple Navbar */}
      <header className="sticky top-0 z-40 bg-white border-b border-plum/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 focus:outline-none">
            <div className="w-9 h-9 rounded-xl bg-blush/70 flex items-center justify-center">
              <NeedleIcon className="w-5 h-5 -rotate-12" color="#D9718A" />
            </div>
            <span className="font-fraunces text-xl font-semibold text-plum">
              Stitchly
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blush/40 text-plum'
                      : 'text-plum-soft hover:text-plum hover:bg-cream'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated && user ? (
              <>
                <Button
                  variant="blush"
                  size="sm"
                  onClick={() => navigate(getDashboardPath())}
                  icon={User}
                >
                  Open Dashboard
                </Button>
                <button
                  onClick={async () => {
                    await logout();
                    navigate('/');
                  }}
                  title="Sign out"
                  aria-label="Sign out"
                  className="p-2 rounded-lg text-plum-soft hover:text-plum hover:bg-cream transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-3.5 py-2 text-sm font-medium text-plum hover:text-rose-deep transition-colors"
                >
                  Log in
                </Link>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate('/signup')}
                >
                  Get Started
                </Button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 rounded-lg border border-plum/15 text-plum"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      {/* Mobile Drawer */}
      <Drawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        title="Stitchly"
        subtitle="Custom outfits made simple"
      >
        <div className="flex flex-col gap-2 py-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-plum hover:text-rose-deep py-3 border-b border-plum/10 flex items-center justify-between"
            >
              <span>{link.label}</span>
              <ArrowRight className="w-4 h-4 text-plum-soft" />
            </Link>
          ))}

          <div className="pt-6 flex flex-col gap-3">
            {isAuthenticated && user ? (
              <>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate(getDashboardPath());
                  }}
                  className="w-full"
                >
                  Open Dashboard
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={async () => {
                    await logout();
                    setMobileMenuOpen(false);
                    navigate('/');
                  }}
                  className="w-full"
                >
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate('/signup');
                  }}
                  className="w-full"
                >
                  Get Started
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate('/login');
                  }}
                  className="w-full"
                >
                  Log in
                </Button>
              </>
            )}
          </div>
        </div>
      </Drawer>

      {/* How-It-Works Step Preview Modal */}
      <Modal
        isOpen={activeModal === 'how-it-works-step'}
        onClose={closeModal}
        title={modalData?.modalContent?.headline || modalData?.title}
        subtitle={modalData?.subtitle}
      >
        <div className="space-y-4">
          <p className="text-sm text-plum leading-relaxed">
            {modalData?.modalContent?.details || modalData?.description}
          </p>
          <div className="pt-2 flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={closeModal}>
              Close
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                closeModal();
                navigate('/signup');
              }}
            >
              Get Started
            </Button>
          </div>
        </div>
      </Modal>

      {/* Feature Detail Drawer */}
      <Drawer
        isOpen={activeDrawer === 'feature-detail'}
        onClose={closeDrawer}
        title={drawerData?.title}
        subtitle={drawerData?.tagline}
      >
        {drawerData && (
          <div className="space-y-5">
            <p className="text-sm text-plum leading-relaxed">
              {drawerData.description}
            </p>
            <div className="space-y-2.5">
              {drawerData.details?.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-sm text-plum">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <Button
              variant="primary"
              size="md"
              onClick={() => {
                closeDrawer();
                navigate('/signup');
              }}
              className="w-full"
            >
              Try it now
            </Button>
          </div>
        )}
      </Drawer>

      {/* Inspiration Detail Drawer */}
      <Drawer
        isOpen={activeDrawer === 'inspiration-detail'}
        onClose={closeDrawer}
        title={drawerData?.title}
        subtitle={drawerData?.silhouette || 'Outfit look'}
      >
        {drawerData && (
          <div className="space-y-5">
            <div className="rounded-2xl overflow-hidden border border-plum/10 aspect-[4/5]">
              <img
                src={drawerData.image}
                alt={drawerData.title}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-sm text-plum leading-relaxed">
              {drawerData.description}
            </p>
            <Button
              variant="primary"
              size="md"
              onClick={() => {
                closeDrawer();
                navigate('/signup');
              }}
              className="w-full"
            >
              Recreate this look
            </Button>
          </div>
        )}
      </Drawer>

      <ToastContainer />
    </div>
  );
};
