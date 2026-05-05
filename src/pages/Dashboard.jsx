import React, { useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getCases } from '../lib/mockData';
import StatCard from '../components/StatCard';
import { 
  Briefcase, 
  Clock, 
  AlertCircle, 
  FileCheck,
  ChevronRight,
  TrendingUp,
  Filter
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { format, subDays, isSameDay } from 'date-fns';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Dashboard = () => {
  const { user, isBroker, isInsurer } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const cases = useMemo(() => {
    let data = getCases();
    if (isBroker) {
      data = data.filter(c => c.brokerId === user.id);
    }
    if (isInsurer) {
      data = data.filter(c => c.assignedCompany === user.company_name);
    }
    return data;
  }, [user, isBroker, isInsurer]);

  // Statistics
  const stats = useMemo(() => {
    return {
      total: cases.length,
      draft: cases.filter(c => c.status === 'Draft').length,
      sent: cases.filter(c => c.status === 'Sent').length,
      inReview: cases.filter(c => c.status === 'In Review').length,
      moreInfo: cases.filter(c => c.status === 'More Info Needed').length,
      approved: cases.filter(c => c.status === 'Approved').length,
      rejected: cases.filter(c => c.status === 'Rejected').length,
    };
  }, [cases]);

  // Chart Data: Last 7 days volume
  const chartData = useMemo(() => {
    return Array.from({ length: 7 }).map((_, i) => {
      const date = subDays(new Date(), 6 - i);
      const dayName = format(date, 'EEE');
      const count = cases.filter(c => isSameDay(new Date(c.createdAt), date)).length;
      return { name: dayName, count };
    });
  }, [cases]);

  // Status Distribution Data
  const statusData = useMemo(() => {
    const counts = cases.reduce((acc, c) => {
      acc[c.status] = (acc[c.status] || 0) + 1;
      return acc;
    }, {});

    return Object.keys(counts).map(status => ({
      name: t(`data.statuses.${status}`),
      value: counts[status]
    }));
  }, [cases, t]);

  const COLORS = ['#F49221', '#79A3CC', '#10B981', '#F59E0B', '#EF4444', '#6366F1'];

  const recentCases = useMemo(() => {
    return [...cases].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
  }, [cases]);

  return (
    <div className="space-y-8 pb-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t('dashboard.title')}</h1>
          <p className="text-slate-500 font-medium">{t('dashboard.welcome_msg', { name: user?.name })}</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-slate-200 text-slate-600 px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm">
            <Filter size={16} />
            {t('dashboard.filter')}
          </button>
          <button 
            onClick={() => navigate('/cases')}
            className="bg-primary-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-primary-600 transition-all shadow-lg shadow-primary-500/20"
          >
            {t('dashboard.view_all')}
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            title={t('dashboard.total_cases')} 
            value={stats.total} 
            subtitle={t('dashboard.total_cases_subtitle')} 
            icon={Briefcase}
            colorClass="border-primary-400"
            iconColor="text-primary-500"
            onClick={() => navigate('/cases')}
          />
          <StatCard 
            title={t('data.statuses.Draft')} 
            value={stats.draft} 
            subtitle={t('dashboard.drafts_subtitle')} 
            icon={AlertCircle}
            colorClass="border-slate-300"
            iconColor="text-slate-400"
            onClick={() => navigate('/cases')}
          />
          <StatCard 
            title={t('data.statuses.Sent')} 
            value={stats.sent} 
            subtitle={t('dashboard.pending_subtitle')} 
            icon={Clock}
            colorClass="border-sky-400"
            iconColor="text-sky-500"
            onClick={() => navigate('/cases')}
          />
          <StatCard 
            title={t('data.statuses.In Review')} 
            value={stats.inReview} 
            subtitle={t('dashboard.pending_subtitle')} 
            icon={Clock}
            colorClass="border-amber-400"
            iconColor="text-amber-500"
            onClick={() => navigate('/cases')}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard 
            title={t('data.statuses.More Info Needed')} 
            value={stats.moreInfo} 
            subtitle={t('dashboard.pending_subtitle')} 
            icon={AlertCircle}
            colorClass="border-indigo-400"
            iconColor="text-indigo-500"
            onClick={() => navigate('/cases')}
          />
          <StatCard 
            title={t('data.statuses.Approved')} 
            value={stats.approved} 
            subtitle={t('dashboard.approved_subtitle')} 
            icon={FileCheck}
            colorClass="border-emerald-400"
            iconColor="text-emerald-500"
            onClick={() => navigate('/cases')}
          />
          <StatCard 
            title={t('data.statuses.Rejected')} 
            value={stats.rejected} 
            subtitle={t('dashboard.rejected_subtitle')} 
            icon={AlertCircle}
            colorClass="border-rose-400"
            iconColor="text-rose-500"
            onClick={() => navigate('/cases')}
          />
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white rounded-[2rem] p-8 shadow-soft border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900">{t('dashboard.activity_volume')}</h3>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-widest mt-1">{t('dashboard.last_7_days')}</p>
            </div>
            <div className="flex items-center gap-2 text-emerald-500 bg-emerald-50 px-3 py-1 rounded-full text-xs font-bold">
              <TrendingUp size={14} />
              {t('dashboard.vs_prev_week')}
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F49221" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#F49221" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 500}}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 500}}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="count" 
                  stroke="#F49221" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorCount)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Breakdown Bar Chart */}
        <div className="bg-white rounded-[2rem] p-8 shadow-soft border border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 mb-2">{t('dashboard.status_distribution')}</h3>
          <p className="text-xs text-slate-400 font-medium uppercase tracking-widest mb-8">{t('dashboard.by_case_status')}</p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData} layout="vertical" margin={{ left: -20 }}>
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false}
                  tick={{fill: '#64748b', fontSize: 10, fontWeight: 700}}
                  width={100}
                />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Cases Table */}
      <div className="bg-white rounded-[2rem] shadow-soft border border-slate-100 overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">{t('dashboard.recent_activity')}</h3>
            <p className="text-sm text-slate-400 font-medium">{t('dashboard.recent_activity_subtitle')}</p>
          </div>
          <button 
            onClick={() => navigate('/cases')}
            className="text-primary-500 font-bold text-sm flex items-center gap-1 hover:underline"
          >
            {t('dashboard.view_all_link')} <ChevronRight size={16} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t('dashboard.table.id_client')}</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t('dashboard.table.product')}</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t('dashboard.table.status')}</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t('dashboard.table.date')}</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">{t('dashboard.table.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {recentCases.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-5">
                    <div>
                      <p className="text-xs font-bold text-primary-500 mb-0.5">{c.id}</p>
                      <p className="text-sm font-bold text-slate-900">{c.customerName}</p>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="text-sm text-slate-600 font-medium">{t(`data.products.${c.productType}`)}</span>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                      c.status === 'Approved' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                      c.status === 'Rejected' ? 'bg-rose-50 text-rose-600 border-rose-100' :
                      c.status === 'Draft' ? 'bg-slate-100 text-slate-600 border-slate-200' :
                      'bg-amber-50 text-amber-600 border-amber-100'
                    }`}>
                      {t(`data.statuses.${c.status}`)}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-sm text-slate-400 font-medium">
                    {format(new Date(c.createdAt), 'dd MMM yyyy')}
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button 
                      onClick={() => navigate(`/cases/${c.id}`)}
                      className="w-8 h-8 rounded-lg bg-slate-50 text-slate-400 hover:bg-primary-500 hover:text-white transition-all flex items-center justify-center ml-auto shadow-sm"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

