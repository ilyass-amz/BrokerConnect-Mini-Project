import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCases, updateCaseStatus, getMessages, addMessage, getUsers } from '../lib/mockData';
import { useAuth } from '../contexts/AuthContext';
import { 
  ArrowLeft, 
  Send, 
  FileText, 
  MessageCircle, 
  History, 
  Code, 
  Copy, 
  CheckCircle2,
  AlertCircle,
  Clock,
  ExternalLink,
  File,
  Download
} from 'lucide-react';
import { clsx } from 'clsx';
import { format } from 'date-fns';
import { useTranslation } from 'react-i18next';

const CaseDetailPage = () => {
  const { id } = useParams();
  const { user, isInsurer, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [caseData, setCaseData] = useState(null);
  const [activeTab, setActiveTab] = useState('Details');
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const data = getCases().find(c => c.id === id);
    if (data) {
      setCaseData(data);
      setMessages(getMessages(id));
    }
  }, [id]);

  const handleStatusChange = (newStatus) => {
    updateCaseStatus(id, newStatus);
    setCaseData({ ...caseData, status: newStatus });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    const msg = addMessage({ caseId: id, senderId: user.id, text: newMessage });
    setMessages([...messages, msg]);
    setNewMessage('');
  };

  const hdnData = useMemo(() => {
    if (!caseData) return null;
    return {
      messageType: "ApplicationRequest",
      schemaVersion: "1.0",
      caseId: caseData.id,
      productType: t(`data.products.${caseData.productType}`),
      sender: {
        role: "Broker",
        company: "Demo Broker Office" // This would ideally come from the broker who created the case
      },
      receiver: {
        role: "InsurerOrBank",
        company: caseData.assignedCompany
      },
      customer: {
        name: caseData.customerName,
        email: caseData.customerEmail
      },
      status: caseData.status,
      createdAt: caseData.createdAt
    };
  }, [caseData]);

  const copyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(hdnData, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const caseDocuments = useMemo(() => {
    if (!caseData) return [];
    // Mocking documents for the case
    return [
      {
        id: `doc-${caseData.id}-1`,
        name: `${caseData.productType.replace(/\s+/g, '_')}_Application.pdf`,
        size: '2.4 MB',
        date: caseData.createdAt,
        type: 'Application'
      },
      {
        id: `doc-${caseData.id}-2`,
        name: `ID_Verification.pdf`,
        size: '1.1 MB',
        date: caseData.createdAt,
        type: 'KYC'
      }
    ];
  }, [caseData]);

  if (!caseData) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
    </div>
  );

  const tabs = [
    { key: 'Details', name: t('case_detail.tabs.details'), icon: FileText },
    { key: 'Messages', name: t('case_detail.tabs.messages'), icon: MessageCircle },
    { key: 'Documents', name: t('case_detail.tabs.documents'), icon: History },
    ...(isAdmin ? [{ key: 'HDN Preview', name: t('case_detail.tabs.json'), icon: Code }] : []),
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-400 hover:text-primary-500 transition-colors font-bold text-xs uppercase tracking-widest"
      >
        <ArrowLeft size={16} />
        {t('case_detail.back')}
      </button>

      <div className="flex flex-wrap justify-between items-start gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-4xl font-black text-slate-900">{caseData.id}</h1>
            <span className={clsx(
              "px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
              caseData.status === 'Approved' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
              caseData.status === 'Rejected' ? 'bg-rose-50 text-rose-600 border-rose-100' :
              'bg-amber-50 text-amber-600 border-amber-100'
            )}>
              {t(`data.statuses.${caseData.status}`)}
            </span>
          </div>
          <p className="text-slate-400 font-medium">{t(`data.products.${caseData.productType}`)} for {caseData.customerName}</p>
        </div>

        <div className="flex items-center gap-3">
          {isBroker && caseData.status === 'Draft' && (
            <button 
              onClick={() => handleStatusChange('Sent')}
              className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-primary-500/20"
            >
              <Send size={18} />
              {t('case_detail.submit')}
            </button>
          )}
          {isInsurer && (
            <div className="flex gap-2">
              <button 
                onClick={() => handleStatusChange('Approved')}
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-emerald-500/20"
              >
                <CheckCircle2 size={18} />
                {t('case_detail.approve')}
              </button>
              <button 
                onClick={() => handleStatusChange('Rejected')}
                className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-rose-500/20"
              >
                <AlertCircle size={18} />
                {t('case_detail.reject')}
              </button>
            </div>
          )}
          <button className="bg-white border border-slate-100 text-slate-600 p-3 rounded-2xl hover:bg-slate-50 transition-all">
            <ExternalLink size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-[2rem] shadow-soft border border-slate-100 overflow-hidden">
            <div className="flex border-b border-slate-100">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={clsx(
                    "flex-1 flex items-center justify-center gap-2 py-5 text-xs font-bold uppercase tracking-widest transition-all relative",
                    activeTab === tab.key ? "text-primary-500" : "text-slate-400 hover:text-slate-600"
                  )}
                >
                  <tab.icon size={16} />
                  <span>{tab.name}</span>
                  {activeTab === tab.key && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-500 rounded-full" />
                  )}
                </button>
              ))}
            </div>

            <div className="p-10">
              {activeTab === 'Details' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">{t('case_detail.fields.email')}</p>
                      <p className="text-slate-700 font-semibold">{caseData.customerEmail}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">{t('case_detail.fields.company')}</p>
                      <p className="text-slate-700 font-semibold">{caseData.assignedCompany}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">{t('case_detail.fields.created')}</p>
                      <p className="text-slate-700 font-semibold">{format(new Date(caseData.createdAt), 'PPP')}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">{t('case_detail.fields.updated')}</p>
                      <p className="text-slate-700 font-semibold">{format(new Date(caseData.updatedAt), 'PPP p')}</p>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-slate-50">
                    <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-widest">{t('case_detail.fields.description')}</h3>
                    <p className="text-slate-500 leading-relaxed bg-slate-50 p-6 rounded-2xl border border-slate-100">
                      {caseData.description || t('case_detail.fields.no_description')}
                    </p>
                  </div>

                  {/* Audit Trail Section */}
                  <div className="pt-8 border-t border-slate-50">
                    <h3 className="text-sm font-bold text-slate-900 mb-6 uppercase tracking-widest">{t('case_detail.audit_trail.title')}</h3>
                    <div className="space-y-4">
                      {[
                        { status: 'Draft', date: caseData.createdAt, actor: 'Broker' },
                        ...(caseData.status !== 'Draft' ? [{ status: 'Sent', date: caseData.updatedAt, actor: 'Broker' }] : []),
                        ...(caseData.status === 'Approved' || caseData.status === 'Rejected' ? [{ status: caseData.status, date: caseData.updatedAt, actor: 'Insurer' }] : [])
                      ].map((log, i) => (
                        <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center">
                              <History size={14} className="text-slate-400" />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-900">{t(`data.statuses.${log.status}`)}</p>
                              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{log.actor}</p>
                            </div>
                          </div>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{format(new Date(log.date), 'MMM dd, p')}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'Messages' && (
                <div className="space-y-6">
                  <div className="space-y-6 max-h-[500px] overflow-auto pr-4 custom-scrollbar">
                    {messages.length > 0 ? messages.map((m) => {
                      const isMe = m.senderId === user.id;
                      const sender = getUsers().find(u => u.id === m.senderId);
                      
                      return (
                        <div key={m.id} className={clsx(
                          "flex gap-4",
                          isMe ? "flex-row-reverse" : "flex-row"
                        )}>
                          {/* Avatar */}
                          <div className="w-10 h-10 rounded-full bg-slate-100 flex-shrink-0 border border-slate-200 overflow-hidden shadow-sm">
                            <img 
                              src={`https://ui-avatars.com/api/?name=${sender?.name || 'User'}&background=random&size=64`} 
                              alt={sender?.name} 
                            />
                          </div>

                          {/* Message Content */}
                          <div className={clsx(
                            "flex flex-col gap-1.5 max-w-[75%]",
                            isMe ? "items-end" : "items-start"
                          )}>
                            <div className="flex items-center gap-2 px-1">
                              <span className="text-[10px] font-bold text-slate-900 uppercase tracking-widest">{sender?.name}</span>
                              <span className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">• {format(new Date(m.timestamp), 'p')}</span>
                            </div>
                            <div className={clsx(
                              "p-4 rounded-2xl text-sm font-medium leading-relaxed shadow-sm",
                              isMe 
                                ? "bg-primary-500 text-white rounded-tr-none" 
                                : "bg-white text-slate-700 rounded-tl-none border border-slate-100"
                            )}>
                              {m.text}
                            </div>
                          </div>
                        </div>
                      );
                    }) : (
                      <div className="text-center py-10">
                        <p className="text-slate-400 text-sm">{t('case_detail.messages.no_messages')}</p>
                      </div>
                    )}
                  </div>
                  
                  {!isAdmin ? (
                    <form onSubmit={handleSendMessage} className="pt-6 border-t border-slate-50 flex gap-4">
                      <input 
                        type="text" 
                        placeholder={t('case_detail.messages.placeholder')}
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        className="flex-1 bg-slate-50 border border-transparent focus:border-primary-500/20 focus:bg-white rounded-2xl py-4 px-6 outline-none transition-all text-sm"
                      />
                      <button 
                        type="submit"
                        className="bg-primary-500 text-white p-4 rounded-2xl hover:bg-primary-600 transition-all shadow-lg shadow-primary-500/20"
                      >
                        <Send size={20} />
                      </button>
                    </form>
                  ) : (
                    <div className="pt-6 border-t border-slate-50 text-center">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-50 py-3 rounded-xl border border-dashed border-slate-200">
                        {t('case_detail.messages.admin_view_only')}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'HDN Preview' && isAdmin && (
                <div className="relative group">
                  <pre className="bg-slate-900 text-sky-300 p-8 rounded-2xl overflow-auto text-xs leading-relaxed font-mono shadow-2xl">
                    {JSON.stringify(hdnData, null, 2)}
                  </pre>
                  <button 
                    onClick={copyJson}
                    className="absolute top-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-xl text-[10px] font-bold flex items-center gap-2 hover:bg-white/20 transition-all uppercase tracking-widest"
                  >
                    {copied ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                    <span>{copied ? t('case_detail.json.copied') : t('case_detail.json.copy')}</span>
                  </button>
                </div>
              )}

              {activeTab === 'Documents' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest">{t('case_detail.documents.title')}</h3>
                    {(isBroker && caseData.status === 'Draft') && (
                      <button className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all shadow-md flex items-center gap-2">
                        <Plus size={14} />
                        Upload Document
                      </button>
                    )}
                  </div>

                  {caseDocuments.length > 0 ? (
                    <div className="divide-y divide-slate-50 border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                      {caseDocuments.map((doc) => (
                        <div key={doc.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-500 flex items-center justify-center border border-sky-100">
                              <File size={20} />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-900">{doc.name}</p>
                              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{doc.type} • {doc.size}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                              {format(new Date(doc.date), 'MMM dd, yyyy')}
                            </span>
                            <button className="w-9 h-9 rounded-xl bg-white border border-slate-100 text-slate-400 hover:text-primary-500 hover:border-primary-100 transition-all flex items-center justify-center">
                              <Download size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-20 text-center">
                      <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 mx-auto mb-4">
                        <History size={32} />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest">{t('case_detail.documents.title')}</h3>
                      <p className="text-slate-400 text-xs mt-1">{t('case_detail.documents.no_docs')}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-white rounded-[2rem] p-8 shadow-soft border border-slate-100">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">{t('case_detail.workflow.title')}</h3>
            <div className="space-y-6">
              {[
                { label: t('case_detail.workflow.steps.draft'), date: caseData.createdAt, done: true },
                { label: t('case_detail.workflow.steps.sent'), date: caseData.createdAt, done: caseData.status !== 'Draft' },
                { label: t('case_detail.workflow.steps.review'), date: caseData.updatedAt, done: ['In Review', 'Approved', 'Rejected', 'More Info Needed'].includes(caseData.status) },
                { label: t('case_detail.workflow.steps.decision'), date: null, done: ['Approved', 'Rejected'].includes(caseData.status) }
              ].map((step, i, arr) => (
                <div key={i} className="flex gap-4 relative">
                  {i !== arr.length - 1 && (
                    <div className={clsx(
                      "absolute left-3 top-8 bottom-[-1.5rem] w-0.5",
                      step.done ? "bg-primary-500" : "bg-slate-100"
                    )}></div>
                  )}
                  <div className={clsx(
                    "w-6 h-6 rounded-full flex items-center justify-center z-10 shrink-0",
                    step.done ? "bg-primary-500 text-white" : "bg-slate-100 text-slate-300"
                  )}>
                    {step.done ? <CheckCircle2 size={12} /> : <div className="w-1.5 h-1.5 bg-current rounded-full"></div>}
                  </div>
                  <div>
                    <p className={clsx(
                      "text-xs font-bold uppercase tracking-widest",
                      step.done ? "text-slate-900" : "text-slate-300"
                    )}>{step.label}</p>
                    {step.date && (
                      <p className="text-[10px] text-slate-400 mt-1">{format(new Date(step.date), 'MMM dd, p')}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-primary-600 rounded-[2rem] p-8 text-white shadow-xl shadow-primary-500/20 relative overflow-hidden group flex flex-col items-center text-center">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
            <Clock className="mb-4 opacity-50" size={32} />
            <h3 className="text-lg font-bold mb-2">{t('case_detail.support.title')}</h3>
            <p className="text-white/70 text-xs leading-relaxed">
              {t('case_detail.support.text')}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CaseDetailPage;
