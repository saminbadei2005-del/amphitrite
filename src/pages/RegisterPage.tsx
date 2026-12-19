import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Phone, Lock, User, LogIn, KeyRound, CheckCircle2 } from 'lucide-react';
import type { ConfirmationResult } from 'firebase/auth';
import { useAuth } from '../context/AuthContext';
import { AmphitriteBackdrop } from '../components/AmphitriteBackdrop';
import { TopNav } from '../components/TopNav';
import { SiteFooterLinks } from '../components/SiteFooterLinks';

type AuthMode = 'login' | 'signup' | 'phone' | 'reset';

export function RegisterPage() {
  const {
    user,
    loginWithGoogle,
    loginWithEmail,
    registerWithEmail,
    sendResetEmail,
    startPhoneSignIn,
    logout,
    formatAuthError,
  } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<AuthMode>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [smsCode, setSmsCode] = useState('');
  const [confirmObj, setConfirmObj] = useState<ConfirmationResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleGoogle = async () => {
    setMessage(null);
    setSubmitting(true);
    try {
      await loginWithGoogle();
      navigate('/profile');
    } catch (err) {
      setMessage({ type: 'err', text: formatAuthError(err) });
    } finally {
      setSubmitting(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    if (!email.includes('@')) {
      setMessage({ type: 'err', text: 'لطفاً یک ایمیل معتبر وارد کنید.' });
      return;
    }
    if (mode !== 'reset' && password.length < 6) {
      setMessage({ type: 'err', text: 'رمز عبور باید حداقل ۶ کاراکتر باشد.' });
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'signup') {
        if (name.trim().length < 2) {
          setMessage({ type: 'err', text: 'لطفاً نام خود را وارد کنید.' });
          setSubmitting(false);
          return;
        }
        await registerWithEmail(name, email, password, phone);
        navigate('/profile');
      } else if (mode === 'login') {
        await loginWithEmail(email, password);
        navigate('/profile');
      } else if (mode === 'reset') {
        await sendResetEmail(email);
        setMessage({ type: 'ok', text: 'لینک بازیابی رمز عبور به ایمیل شما ارسال شد.' });
      }
    } catch (err) {
      setMessage({ type: 'err', text: formatAuthError(err) });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSendSms = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    if (!phone.startsWith('+')) {
      setMessage({ type: 'err', text: 'شماره را با کد کشور وارد کنید (مثال: +989123456789).' });
      return;
    }
    setSubmitting(true);
    try {
      const confirmation = await startPhoneSignIn(phone, 'recaptcha-container');
      setConfirmObj(confirmation);
      setMessage({ type: 'ok', text: 'کد تأیید پیامکی ارسال شد. لطفاً کد را وارد کنید.' });
    } catch (err) {
      setMessage({ type: 'err', text: formatAuthError(err) });
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifySms = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmObj) return;
    setSubmitting(true);
    setMessage(null);
    try {
      await confirmObj.confirm(smsCode.trim());
      navigate('/profile');
    } catch (err) {
      setMessage({ type: 'err', text: formatAuthError(err) });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AmphitriteBackdrop>
      <TopNav />

      <main dir="rtl" className="flex-1 w-full max-w-[540px] mx-auto px-4 sm:px-6 pt-4 pb-12">
        <div className="amp-card-border rounded-[30px] p-6 sm:p-8 shadow-md space-y-5">
          <div className="text-center space-y-1.5">
            <img
              src="/amphitrite/assets/extracted/logo-amphitrite.png"
              alt="Amphitrite"
              className="w-16 h-auto mx-auto object-contain"
            />
            <h1 className="amp-font-display text-3xl sm:text-4xl text-[#1D3251]">
              {user ? 'حساب کاربری فعال' : 'ورود و ثبت‌نام'}
            </h1>
            <p className="text-sm text-[#355D82]">
              {user
                ? 'شما هم‌اکنون وارد حساب Amphitrite خود شده‌اید.'
                : 'به جامعه علاقه‌مندان به دنیای زیر آب بپیوندید'}
            </p>
          </div>

          {user ? (
            <div className="text-center space-y-4">
              <div className="inline-flex items-center gap-2 text-[#1A5932] font-bold text-sm bg-[#E1F3E6] px-4 py-2 rounded-full">
                <CheckCircle2 className="w-4 h-4" />
                <span>{user.email || user.phoneNumber || user.displayName}</span>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  to="/profile"
                  className="px-6 py-2.5 rounded-full bg-[#1D3251] text-[#FCEED4] font-bold text-sm"
                >
                  مشاهده پروفایل
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="px-6 py-2.5 rounded-full border-2 border-[#982522] text-[#982522] font-bold text-sm hover:bg-[#982522] hover:text-[#FCEED4] cursor-pointer"
                >
                  خروج از حساب
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Mode Switcher */}
              <div className="grid grid-cols-3 rounded-full border border-[#6F808B] p-1 bg-[#FDF4E4] text-xs sm:text-sm font-bold">
                <button
                  type="button"
                  onClick={() => { setMode('signup'); setMessage(null); }}
                  className={`py-2 rounded-full cursor-pointer transition-colors ${mode === 'signup' ? 'bg-[#1D3251] text-[#FCEED4]' : 'text-[#1D3251]'}`}
                >
                  ثبت‌نام
                </button>
                <button
                  type="button"
                  onClick={() => { setMode('login'); setMessage(null); }}
                  className={`py-2 rounded-full cursor-pointer transition-colors ${mode === 'login' ? 'bg-[#1D3251] text-[#FCEED4]' : 'text-[#1D3251]'}`}
                >
                  ورود
                </button>
                <button
                  type="button"
                  onClick={() => { setMode('phone'); setMessage(null); }}
                  className={`py-2 rounded-full cursor-pointer transition-colors ${mode === 'phone' ? 'bg-[#1D3251] text-[#FCEED4]' : 'text-[#1D3251]'}`}
                >
                  شماره تلفن
                </button>
              </div>

              {message && (
                <div
                  className={`p-3 rounded-2xl text-xs sm:text-sm font-semibold leading-relaxed border ${
                    message.type === 'ok'
                      ? 'bg-[#E1F3E6] text-[#1A5932] border-[#1A5932]/30'
                      : 'bg-[#FBE2DD] text-[#8E110F] border-[#8E110F]/30'
                  }`}
                >
                  {message.text}
                </div>
              )}

              {/* Primary Google Sign-In Button (Pre-configured by Firebase) */}
              <button
                type="button"
                disabled={submitting}
                onClick={handleGoogle}
                className="w-full h-12 rounded-full border-2 border-[#1D3251] bg-[#FDF8EF] text-[#1D3251] font-bold text-sm flex items-center justify-center gap-2.5 hover:bg-[#1D3251] hover:text-[#FCEED4] transition-colors cursor-pointer disabled:opacity-60"
              >
                <LogIn className="w-4 h-4" />
                <span>ادامه با حساب Google</span>
              </button>

              <div className="flex items-center gap-3 text-xs text-[#355D82]">
                <div className="h-[1px] flex-1 bg-[#6F808B]/40" />
                <span>یا با ایمیل / تلفن</span>
                <div className="h-[1px] flex-1 bg-[#6F808B]/40" />
              </div>

              {mode === 'phone' ? (
                <div className="space-y-3">
                  {!confirmObj ? (
                    <form onSubmit={handleSendSms} className="space-y-3">
                      <label className="block">
                        <span className="text-xs font-bold text-[#1D3251] block mb-1">
                          شماره تلفن همراه (با کد کشور)
                        </span>
                        <div className="relative flex items-center">
                          <Phone className="w-4 h-4 text-[#355D82] absolute right-3.5" />
                          <input
                            type="tel"
                            dir="ltr"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+989123456789"
                            className="w-full h-11 rounded-full border border-[#6F808B] bg-[#FDF8EF] pr-10 pl-4 text-sm focus:outline-none focus:border-[#982522]"
                          />
                        </div>
                      </label>
                      <div id="recaptcha-container" />
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full h-11 rounded-full bg-[#982522] text-[#FCEED4] font-bold text-sm hover:bg-[#7A1B18] cursor-pointer disabled:opacity-60"
                      >
                        ارسال کد تأیید پیامکی
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleVerifySms} className="space-y-3">
                      <input
                        type="text"
                        dir="ltr"
                        value={smsCode}
                        onChange={(e) => setSmsCode(e.target.value)}
                        placeholder="کد ۶ رقمی"
                        className="w-full h-11 rounded-full border border-[#6F808B] bg-[#FDF8EF] px-4 text-center text-base tracking-widest focus:outline-none focus:border-[#982522]"
                      />
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full h-11 rounded-full bg-[#982522] text-[#FCEED4] font-bold text-sm cursor-pointer"
                      >
                        تأیید و ورود
                      </button>
                    </form>
                  )}
                </div>
              ) : (
                <form onSubmit={handleEmailSubmit} className="space-y-3">
                  {mode === 'signup' && (
                    <label className="block">
                      <span className="text-xs font-bold text-[#1D3251] block mb-1">نام نمایشی</span>
                      <div className="relative flex items-center">
                        <User className="w-4 h-4 text-[#355D82] absolute right-3.5" />
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="مثلاً سارا یا BlueDream"
                          className="w-full h-11 rounded-full border border-[#6F808B] bg-[#FDF8EF] pr-10 pl-4 text-sm focus:outline-none focus:border-[#982522]"
                        />
                      </div>
                    </label>
                  )}

                  <label className="block">
                    <span className="text-xs font-bold text-[#1D3251] block mb-1">ایمیل</span>
                    <div className="relative flex items-center">
                      <Mail className="w-4 h-4 text-[#355D82] absolute right-3.5" />
                      <input
                        type="email"
                        dir="ltr"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-11 rounded-full border border-[#6F808B] bg-[#FDF8EF] pr-10 pl-4 text-sm focus:outline-none focus:border-[#982522]"
                      />
                    </div>
                  </label>

                  {mode === 'signup' && (
                    <label className="block">
                      <span className="text-xs font-bold text-[#1D3251] block mb-1">
                        شماره تلفن (اختیاری)
                      </span>
                      <div className="relative flex items-center">
                        <Phone className="w-4 h-4 text-[#355D82] absolute right-3.5" />
                        <input
                          type="tel"
                          dir="ltr"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="09..."
                          className="w-full h-11 rounded-full border border-[#6F808B] bg-[#FDF8EF] pr-10 pl-4 text-sm focus:outline-none focus:border-[#982522]"
                        />
                      </div>
                    </label>
                  )}

                  {mode !== 'reset' && (
                    <label className="block">
                      <span className="text-xs font-bold text-[#1D3251] block mb-1">رمز عبور</span>
                      <div className="relative flex items-center">
                        <Lock className="w-4 h-4 text-[#355D82] absolute right-3.5" />
                        <input
                          type="password"
                          dir="ltr"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="حداقل ۶ کاراکتر"
                          className="w-full h-11 rounded-full border border-[#6F808B] bg-[#FDF8EF] pr-10 pl-4 text-sm focus:outline-none focus:border-[#982522]"
                        />
                      </div>
                    </label>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full h-11 rounded-full bg-[#982522] text-[#FCEED4] font-bold text-sm hover:bg-[#7A1B18] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {submitting
                      ? 'لطفاً صبر کنید...'
                      : mode === 'signup'
                      ? 'ساخت حساب کاربری'
                      : mode === 'login'
                      ? 'ورود به حساب'
                      : 'ارسال لینک بازیابی'}
                  </button>

                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => setMode('reset')}
                      className="flex items-center gap-1.5 text-xs font-bold text-[#355D82] hover:text-[#982522] mx-auto cursor-pointer"
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>رمز عبور را فراموش کرده‌اید؟</span>
                    </button>
                  )}
                </form>
              )}
            </>
          )}
        </div>
      </main>

      <SiteFooterLinks />
    </AmphitriteBackdrop>
  );
}
