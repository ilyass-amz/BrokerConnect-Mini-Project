import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveCase } from '../lib/mockData';
import { useAuth } from '../contexts/AuthContext';
import { 
  ArrowLeft, 
  Save, 
  Send, 
  User, 
  Mail, 
  Briefcase, 
  FileText,
  AlertCircle
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

const CreateCasePage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    productType: 'Home Insurance',
    description: '',
    assignedCompany: 'Safe Guard Insurance' // Default company
  });

  const PRODUCTS = [
    'Home Insurance', 
    'Auto Insurance', 
    'Life Insurance', 
    'Health Insurance', 
    'Business Liability',
    'Mortgage' // Added Mortgage as requested
  ];

  const handleSubmit = (status) => {
    if (!formData.customerName || !formData.customerEmail) {
      alert('Please fill in required fields');
      return;
    }

    const newCase = {
      ...formData,
      status: status,
      brokerId: user.id,
      data: {} // Empty data object for now
    };

    saveCase(newCase);
    navigate('/cases');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-400 hover:text-primary-500 transition-colors font-bold text-xs uppercase tracking-widest"
      >
        <ArrowLeft size={16} />
        {t('case_detail.back')}
      </button>

      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-slate-900">{t('cases.new_case')}</h1>
          <p className="text-slate-400 font-medium mt-1">Initialize a new insurance or banking application.</p>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-soft border border-slate-100 overflow-hidden">
        <div className="p-10 space-y-10">
          
          {/* Customer Information Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-50">
              <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-500 flex items-center justify-center">
                <User size={20} />
              </div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Customer Information</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Full Name *</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input 
                    type="text" 
                    placeholder="e.g. John Doe"
                    value={formData.customerName}
                    onChange={(e) => setFormData({...formData, customerName: e.target.value})}
                    className="w-full bg-slate-50 border border-transparent focus:border-primary-500/20 focus:bg-white rounded-2xl py-4 pl-12 pr-6 outline-none transition-all text-sm font-medium"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address *</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    value={formData.customerEmail}
                    onChange={(e) => setFormData({...formData, customerEmail: e.target.value})}
                    className="w-full bg-slate-50 border border-transparent focus:border-primary-500/20 focus:bg-white rounded-2xl py-4 pl-12 pr-6 outline-none transition-all text-sm font-medium"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Product Details Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-50">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-500 flex items-center justify-center">
                <Briefcase size={20} />
              </div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Product & Assignment</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Product Type</label>
                <div className="relative">
                  <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <select 
                    value={formData.productType}
                    onChange={(e) => setFormData({...formData, productType: e.target.value})}
                    className="w-full bg-slate-50 border border-transparent focus:border-primary-500/20 focus:bg-white rounded-2xl py-4 pl-12 pr-6 outline-none transition-all text-sm font-medium appearance-none"
                  >
                    {PRODUCTS.map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Assign to Provider</label>
                <div className="relative">
                  <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <select 
                    value={formData.assignedCompany}
                    onChange={(e) => setFormData({...formData, assignedCompany: e.target.value})}
                    className="w-full bg-slate-50 border border-transparent focus:border-primary-500/20 focus:bg-white rounded-2xl py-4 pl-12 pr-6 outline-none transition-all text-sm font-medium appearance-none"
                  >
                    <option value="Safe Guard Insurance">Safe Guard Insurance</option>
                    <option value="Global Risk">Global Risk</option>
                    <option value="HealthFirst">HealthFirst</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Description Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-50">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center">
                <FileText size={20} />
              </div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Case Description</h3>
            </div>
            
            <div className="space-y-2">
              <textarea 
                rows="4"
                placeholder="Describe the client's needs or special requirements..."
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full bg-slate-50 border border-transparent focus:border-primary-500/20 focus:bg-white rounded-2xl py-6 px-6 outline-none transition-all text-sm font-medium resize-none"
              ></textarea>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-10 flex flex-wrap gap-4 border-t border-slate-50">
            <button 
              onClick={() => handleSubmit('Draft')}
              className="bg-white border border-slate-200 text-slate-600 px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm flex-1 min-w-[200px] justify-center"
            >
              <Save size={20} />
              Save as Draft
            </button>
            <button 
              onClick={() => handleSubmit('Sent')}
              className="bg-primary-500 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-primary-600 transition-all shadow-lg shadow-primary-500/20 flex-1 min-w-[200px] justify-center"
            >
              <Send size={20} />
              Submit to Insurer
            </button>
          </div>

          <div className="flex items-center gap-2 text-slate-400 bg-slate-50/50 p-4 rounded-2xl border border-slate-100/50">
            <AlertCircle size={14} />
            <p className="text-[10px] font-bold uppercase tracking-widest">Note: Submitting will notify the insurer immediately.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateCasePage;
