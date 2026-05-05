import React, { useState, useEffect } from 'react';
import { getCases } from '../lib/mockData';
import { useAuth } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Filter, Plus, Eye, Calendar, User as UserIcon, Briefcase } from 'lucide-react';
import { clsx } from 'clsx';
import { format } from 'date-fns';
import { useTranslation } from 'react-i18next';

const CaseListPage = () => {
  const { user, isBroker, isInsurer } = useAuth();
  const navigate = useNavigate();
  const [cases, setCases] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const { t } = useTranslation();

  useEffect(() => {
    let data = getCases();
    if (isBroker) {
      data = data.filter(c => c.brokerId === user.id);
    }
    if (isInsurer) {
      data = data.filter(c => c.assignedCompany === user.company_name);
    }
    setCases(data);
  }, [user, isBroker, isInsurer]);

  const filteredCases = cases.filter(c => {
    const matchesSearch = c.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'Rejected': return 'bg-rose-50 text-rose-600 border-rose-100';
      case 'In Review': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'Sent': return 'bg-sky-50 text-sky-600 border-sky-100';
      case 'More Info Needed': return 'bg-indigo-50 text-indigo-600 border-indigo-100';
      default: return 'bg-slate-50 text-slate-500 border-slate-100';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{t('cases.title')}</h1>
          <p className="text-slate-400 mt-1">{t('cases.subtitle')}</p>
        </div>
        {isBroker && (
          <button 
            onClick={() => navigate('/cases/new')}
            className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-primary-500/20"
          >
            <Plus size={20} />
            <span>{t('cases.new_case')}</span>
          </button>
        )}
      </div>

      <div className="bg-white rounded-3xl p-4 shadow-soft border border-slate-100 flex flex-wrap gap-4 items-center">
        <div className="flex-1 min-w-[300px] relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder={t('cases.search_placeholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-transparent focus:border-primary-500/20 focus:bg-white rounded-xl py-3 pl-12 pr-4 outline-none transition-all text-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-slate-400" />
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-50 border border-transparent focus:border-primary-500/20 focus:bg-white rounded-xl py-3 px-4 outline-none transition-all text-sm font-medium text-slate-600"
          >
            <option value="All">{t('cases.all_statuses')}</option>
            <option value="Draft">{t('data.statuses.Draft')}</option>
            <option value="Sent">{t('data.statuses.Sent')}</option>
            <option value="In Review">{t('data.statuses.In Review')}</option>
            <option value="More Info Needed">{t('data.statuses.More Info Needed')}</option>
            <option value="Approved">{t('data.statuses.Approved')}</option>
            <option value="Rejected">{t('data.statuses.Rejected')}</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] shadow-soft border border-slate-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100">
              <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">{t('cases.table.id')}</th>
              <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">{t('cases.table.customer')}</th>
              <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">{t('cases.table.product')}</th>
              <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">{t('cases.table.status')}</th>
              <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">{t('cases.table.created')}</th>
              <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">{t('cases.table.action')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredCases.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-8 py-5">
                  <span className="text-sm font-bold text-slate-900 group-hover:text-primary-500 transition-colors">{c.id}</span>
                </td>
                <td className="px-8 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400">
                      <UserIcon size={14} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-700">{c.customerName}</p>
                      <p className="text-xs text-slate-400">{c.customerEmail}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <span className="text-sm text-slate-600 font-medium">{t(`data.products.${c.productType}`)}</span>
                </td>
                <td className="px-8 py-5">
                  <span className={clsx(
                    "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                    getStatusColor(c.status)
                  )}>
                    {t(`data.statuses.${c.status}`)}
                  </span>
                </td>
                <td className="px-8 py-5">
                  <div className="flex items-center gap-2 text-slate-400">
                    <Calendar size={14} />
                    <span className="text-xs font-medium">{format(new Date(c.createdAt), 'MMM dd, yyyy')}</span>
                  </div>
                </td>
                <td className="px-8 py-5 text-right">
                  <Link 
                    to={`/cases/${c.id}`}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 text-slate-400 hover:bg-primary-500 hover:text-white transition-all shadow-sm"
                  >
                    <Eye size={18} />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredCases.length === 0 && (
          <div className="p-20 text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-200 mx-auto mb-4">
              <Briefcase size={40} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">{t('cases.no_results.title')}</h3>
            <p className="text-slate-400">{t('cases.no_results.subtitle')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CaseListPage;
