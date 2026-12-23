import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../store/useAuth';
import { useUI } from '../../store/useUI';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { NeedleIcon, ScissorsIcon } from '../../components/Doodles';
import {
  ArrowRight,
  User,
  Mail,
  Lock,
  FileUp,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';

export const SignupPage = () => {
  const { signup, isLoading, authError, clearError } = useAuth();
  const { addToast } = useUI();
  const navigate = useNavigate();

  const [role, setRole] = useState('customer');
  const [formData, setFormData] = useState({
    name: '',
    emailOrPhone: '',
    password: '',
    city: 'Jaipur',
    specialty: 'Bridal Lehengas & Zardozi',
  });
  const [kycFile, setKycFile] = useState(null);
  const [kycBase64, setKycBase64] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) setFieldErrors((prev) => ({ ...prev, [name]: null }));
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setKycFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setKycBase64(reader.result);
      addToast({ title: 'Document attached', message: file.name, type: 'success' });
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Enter your name';
    if (!formData.emailOrPhone.trim()) errs.emailOrPhone = 'Enter your email or phone';
    if (!formData.password || formData.password.length < 6) {
      errs.password = 'Use at least 6 characters';
    }
    if (role === 'tailor') {
      if (!formData.city.trim()) errs.city = 'Choose a city';
      if (!kycBase64) errs.kyc = 'Upload an ID or shop proof';
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    if (!validate()) return;
    try {
      await signup({
        name: formData.name,
        emailOrPhone: formData.emailOrPhone,
        password: formData.password,
        role,
        city: formData.city,
        specialty: formData.specialty,
        kycDocument: kycBase64,
      });
      addToast({ title: 'Account created!', type: 'success' });
      navigate('/onboarding', { replace: true });
    } catch {
      // handled in store
    }
  };

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center py-12 px-4">
      <div className="max-w-lg w-full space-y-6">
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-blush/70 flex items-center justify-center">
              <NeedleIcon className="w-5 h-5 -rotate-12" color="#D9718A" />
            </div>
            <span className="font-fraunces text-2xl font-semibold text-plum">Stitchly</span>
          </Link>
          <h1 className="font-fraunces text-2xl text-plum pt-2">Create account</h1>
          <p className="text-sm text-plum-soft">Choose how you want to use Stitchly.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Simple 2-option Role Picker */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRole('customer')}
              className={`p-4 rounded-2xl border-2 text-left transition-colors ${
                role === 'customer'
                  ? 'bg-[#FFF5F7] border-rose-deep'
                  : 'bg-white border-plum/10 hover:border-blush'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <NeedleIcon className="w-5 h-5" color="#D9718A" />
                {role === 'customer' && <CheckCircle className="w-4 h-4 text-rose-deep" />}
              </div>
              <p className="font-medium text-plum">Customer</p>
              <p className="text-xs text-plum-soft mt-0.5">Order custom outfits</p>
            </button>

            <button
              type="button"
              onClick={() => setRole('tailor')}
              className={`p-4 rounded-2xl border-2 text-left transition-colors ${
                role === 'tailor'
                  ? 'bg-[#F4FBF7] border-emerald-700'
                  : 'bg-white border-plum/10 hover:border-mint'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <ScissorsIcon className="w-5 h-5" color="#2E8B57" />
                {role === 'tailor' && <CheckCircle className="w-4 h-4 text-emerald-700" />}
              </div>
              <p className="font-medium text-plum">Tailor</p>
              <p className="text-xs text-plum-soft mt-0.5">Accept stitching orders</p>
            </button>
          </div>

          <Card className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-plum mb-1.5">Full name</label>
              <div className="relative thread-input rounded-xl border border-plum/20 bg-white overflow-hidden">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-plum-soft" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your name"
                  className="w-full pl-10 pr-4 py-2.5 text-sm text-plum focus:outline-none"
                />
              </div>
              {fieldErrors.name && (
                <p className="text-xs text-rose-deep mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-plum mb-1.5">Email or phone</label>
              <div className="relative thread-input rounded-xl border border-plum/20 bg-white overflow-hidden">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-plum-soft" />
                <input
                  type="text"
                  name="emailOrPhone"
                  value={formData.emailOrPhone}
                  onChange={handleInputChange}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-2.5 text-sm text-plum focus:outline-none"
                />
              </div>
              {fieldErrors.emailOrPhone && (
                <p className="text-xs text-rose-deep mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {fieldErrors.emailOrPhone}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-plum mb-1.5">Password</label>
              <div className="relative thread-input rounded-xl border border-plum/20 bg-white overflow-hidden">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-plum-soft" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="At least 6 characters"
                  className="w-full pl-10 pr-4 py-2.5 text-sm text-plum focus:outline-none"
                />
              </div>
              {fieldErrors.password && (
                <p className="text-xs text-rose-deep mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {fieldErrors.password}
                </p>
              )}
            </div>

            {role === 'tailor' && (
              <div className="space-y-4 pt-3 border-t border-plum/10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-plum mb-1.5">City</label>
                    <select
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 rounded-xl border border-plum/20 bg-white text-sm text-plum focus:outline-none"
                    >
                      <option value="Jaipur">Jaipur</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Lucknow">Lucknow</option>
                      <option value="Bengaluru">Bengaluru</option>
                      <option value="Mumbai">Mumbai</option>
                      <option value="Varanasi">Varanasi</option>
                      <option value="Kolkata">Kolkata</option>
                      <option value="Chennai">Chennai</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-plum mb-1.5">Specialty</label>
                    <select
                      name="specialty"
                      value={formData.specialty}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 rounded-xl border border-plum/20 bg-white text-sm text-plum focus:outline-none"
                    >
                      <option value="Bridal Lehengas & Zardozi">Bridal Lehengas</option>
                      <option value="Kanjeevaram Silk Blouses & Aari Work">Silk Blouses</option>
                      <option value="Chikankari & Bandhgala Sherwanis">Sherwanis & Kurtas</option>
                      <option value="Contemporary Fusion & Cape Anarkalis">Anarkalis & Fusion</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-plum mb-1.5">ID or shop document</label>
                  <label className="flex flex-col items-center justify-center border border-dashed border-emerald-500/60 bg-[#F4FBF7] rounded-xl p-4 cursor-pointer hover:bg-mint/30 transition-colors">
                    <FileUp className="w-5 h-5 text-emerald-700 mb-1" />
                    <span className="text-sm text-plum">
                      {kycFile ? kycFile.name : 'Click to upload file (PNG, JPG, PDF)'}
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.png,.jpg,.jpeg"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                  {fieldErrors.kyc && (
                    <p className="text-xs text-rose-deep mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {fieldErrors.kyc}
                    </p>
                  )}
                </div>
              </div>
            )}

            {authError && (
              <p className="text-sm text-rose-deep">{authError}</p>
            )}

            <Button
              type="submit"
              variant={role === 'tailor' ? 'mint' : 'primary'}
              size="md"
              isLoading={isLoading}
              icon={ArrowRight}
              iconPosition="right"
              className="w-full"
            >
              {role === 'tailor' ? 'Submit application' : 'Create account'}
            </Button>
          </Card>
        </form>

        <p className="text-center text-sm text-plum-soft">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-rose-deep hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};
