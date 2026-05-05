import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Briefcase, MessageSquare, FileText, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(email, password);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  const featureCards = [
    { title: t('common.cases'), desc: t('login.features.cases'), icon: Briefcase },
    { title: t('common.messages'), desc: t('login.features.messages'), icon: MessageSquare },
    { title: 'DOCUMENTS', desc: t('login.features.documents'), icon: FileText },
  ];

  return (
    <div className="app-bg min-h-screen w-full flex items-center justify-center p-4">
      {/* Animated Ripples */}
      <div className="ripple-effect top-1/4 left-1/4 w-96 h-96 opacity-20"></div>
      <div className="ripple-effect bottom-1/4 right-1/4 w-[500px] h-[500px] opacity-10" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 px-8">
        
        {/* Left Side: Branding & Info */}
        <div className="text-slate-800 space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center shadow-xl">
               <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-primary-500 font-bold text-2xl">B</div>
            </div>
            <div className="flex items-baseline gap-2">
              <h1 className="text-4xl font-extrabold tracking-tight">BrokerConnect</h1>
              <span className="text-xs font-bold tracking-widest text-primary-500 uppercase bg-primary-50 px-2 py-0.5 rounded-md border border-primary-100">Mini</span>
            </div>
          </div>

          <div className="space-y-4 max-w-lg">
            <h2 className="text-5xl font-bold leading-tight text-slate-900">
              Simplifiez vos flux de communication Assurance, Courtage et Banque.
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              Une plateforme robuste pour vos workflows HDN, la gestion de dossiers et le pilotage de performance en temps réel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 mb-12 lg:mb-0">
            {featureCards.map((card, i) => (
              <div key={i} className="bg-white/90 backdrop-blur-xl border border-white/20 rounded-2xl p-6 transition-all hover:shadow-lg group flex flex-col items-center text-center">
                <card.icon className="mb-4 text-accent opacity-60 group-hover:opacity-100 transition-opacity" size={24} />
                <h3 className="text-xs font-bold tracking-widest mb-2 text-slate-900">{card.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="flex justify-center lg:justify-end">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={error ? { opacity: 1, y: 0, x: [0, -5, 5, -5, 5, 0] } : { opacity: 1, y: 0 }}
            transition={error ? { x: { duration: 0.4 } } : {}}
            className="login-card bg-white/90 backdrop-blur-xl rounded-[2.5rem] p-8 w-full max-w-md shadow-[0_20px_60px_rgba(13,42,61,0.1)] border border-white/20 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#79A3CC] to-[#F49221]"></div>
            <div className="text-center mb-6">
              <p className="text-[10px] font-bold tracking-[0.3em] text-primary-400 uppercase mb-1">{t('login.title')}</p>
              <h3 className="text-2xl font-bold text-slate-900">{t('common.welcome')}</h3>
              <p className="text-xs text-slate-400 mt-1">{t('login.subtitle')}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold tracking-widest text-slate-400 uppercase ml-1">{t('common.email')}</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary-500 transition-colors" size={16} />
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="rabie@broker.com"
                    className="w-full bg-slate-50 border-2 border-transparent focus:border-primary-500/20 focus:bg-white rounded-xl py-3 pl-11 pr-4 outline-none transition-all text-slate-700 font-medium text-sm"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold tracking-widest text-slate-400 uppercase ml-1">{t('common.password')}</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary-500 transition-colors" size={16} />
                  <input 
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-50 border-2 border-transparent focus:border-primary-500/20 focus:bg-white rounded-xl py-3 pl-11 pr-11 outline-none transition-all text-slate-700 font-medium text-sm"
                    required
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500 transition-colors"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-red-50 border border-red-100 text-red-500 text-[11px] font-bold p-3 rounded-xl text-center"
                >
                  {error}
                </motion.div>
              )}

              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-accent to-[#e67e22] hover:opacity-90 text-white font-bold py-4 rounded-xl shadow-[0_10px_20px_rgba(244,146,33,0.25)] transition-all active:scale-95 text-base"
              >
                {t('common.login')}
              </button>
            </form>

            <div className="mt-6 p-5 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-[10px] font-bold tracking-widest text-slate-300 uppercase mb-3">{t('login.demo_accounts')}</p>
              <div className="space-y-2 text-xs text-slate-500 font-medium">
                {[
                  { email: 'admin@demo.local', pass: 'Password123!' },
                  { email: 'broker@demo.local', pass: 'Password123!' },
                  { email: 'insurer@demo.local', pass: 'Password123!' },
                ].map((demo, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setEmail(demo.email);
                      setPassword(demo.pass);
                      setError('');
                    }}
                    className="w-full flex justify-between border-b border-slate-100 last:border-0 pb-2 last:pb-0 hover:text-primary-500 transition-colors"
                  >
                    <span>{demo.email}</span>
                    <span className="text-slate-300 group-hover:text-primary-300">{demo.pass}</span>
                  </button>
                ))}
              </div>
            </div>


          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
