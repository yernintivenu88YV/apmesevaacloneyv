import React, { useState } from 'react';
import {
  User,
  ShieldCheck,
  Phone,
  MapPin,
  FileText,
  Clock,
  Download,
  Eye,
  CheckCircle,
  AlertCircle,
  CreditCard,
  Building,
  Bell,
  Sparkles,
} from 'lucide-react';
import { SupportedLanguage, ApplicationRecord } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { INITIAL_APPLICATIONS } from '../data/meesevaCenters';
import { CertificateViewerModal } from './CertificateViewerModal';

interface MyDashboardProps {
  currentLang: SupportedLanguage;
  applications: ApplicationRecord[];
  onTrackApp: (appId: string) => void;
  onFindBenefits: () => void;
}

export const MyDashboard: React.FC<MyDashboardProps> = ({
  currentLang,
  applications,
  onTrackApp,
  onFindBenefits,
}) => {
  const t = TRANSLATIONS[currentLang];
  const allApps = [...applications, ...INITIAL_APPLICATIONS];
  const [selectedCertApp, setSelectedCertApp] = useState<ApplicationRecord | null>(null);

  const citizenProfile = {
    name: 'K. Appala Naidu (అప్పలనాయుడు)',
    aadhaarMasked: 'XXXX-XXXX-9120',
    phoneMasked: '94401 23890',
    district: 'Visakhapatnam',
    mandal: 'Anakapalli',
    village: 'Kasimkota',
    riceCardNo: 'WAP0481928014',
    pattadarPassbook: 'AP-PBB-49120 (2.40 Acres)',
    kycStatus: 'VERIFIED',
  };

  return (
    <div id="my-dashboard-container" className="max-w-6xl mx-auto px-4 py-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold text-xs sm:text-sm mb-2 border border-emerald-300">
          <User size={15} />
          <span>{currentLang === 'te' ? 'పౌర డిజిటల్ ప్రొఫైల్' : 'Citizen Digital Profile'}</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          {t.nav_dashboard}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 font-medium mt-1">
          {currentLang === 'te'
            ? 'మీ దరఖాస్తులు, ధ్రువీకరణ పత్రాలు మరియు సంక్షేమ పథకాల స్థితి.'
            : 'Your applications, digital certificates, and welfare entitlements.'}
        </p>
      </div>

      {/* Citizen Digital Smart ID Card */}
      <div className="bg-gradient-to-br from-emerald-800 to-teal-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-emerald-700/80 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-400 text-emerald-950 flex items-center justify-center font-black text-2xl shadow-lg border-2 border-amber-300">
              👨‍🌾
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl sm:text-2xl font-black text-white">{citizenProfile.name}</h3>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-700 text-emerald-100 font-bold text-xs border border-emerald-500">
                  <ShieldCheck size={13} />
                  <span>Aadhaar E-KYC</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-emerald-200 mt-1 flex items-center gap-2">
                <MapPin size={14} />
                <span>
                  {citizenProfile.village}, {citizenProfile.mandal}, {citizenProfile.district}
                </span>
              </p>
            </div>
          </div>

          {/* Key ID Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full md:w-auto text-xs bg-black/30 p-3.5 rounded-2xl border border-white/10">
            <div>
              <span className="text-emerald-300 font-bold block">Aadhaar No</span>
              <span className="font-mono text-white">{citizenProfile.aadhaarMasked}</span>
            </div>
            <div>
              <span className="text-emerald-300 font-bold block">Rice Card No</span>
              <span className="font-mono text-white">{citizenProfile.riceCardNo}</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-emerald-300 font-bold block">Land Passbook</span>
              <span className="text-white font-medium">{citizenProfile.pattadarPassbook}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2-Column Section: Active Applications & Downloaded Certificates */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Applications List (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <FileText size={20} className="text-emerald-700" />
              <span>{currentLang === 'te' ? 'మీ దరఖాస్తులు (Applications)' : 'My Applications'}</span>
            </h3>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              {allApps.length} Records
            </span>
          </div>

          <div className="space-y-4">
            {allApps.map((app) => (
              <div
                key={app.id}
                className="bg-white rounded-3xl p-5 shadow-sm border-2 border-slate-200 hover:border-emerald-500 transition-all flex flex-col justify-between gap-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-black text-emerald-900 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                        {app.id}
                      </span>
                      <span
                        className={`text-[11px] font-black px-2.5 py-0.5 rounded-full ${
                          app.status === 'APPROVED'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-amber-400 text-slate-950'
                        }`}
                      >
                        {app.status}
                      </span>
                    </div>

                    <h4 className="text-base sm:text-lg font-black text-slate-900">
                      {app.serviceId.replace(/_/g, ' ').toUpperCase()}
                    </h4>

                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                      Submitted on: {app.submittedAt} • Applicant: {app.applicantName}
                    </p>
                  </div>

                  <button
                    onClick={() => onTrackApp(app.id)}
                    className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-xs"
                  >
                    {currentLang === 'te' ? 'ట్రాక్ చేయండి' : 'Track Status'}
                  </button>
                </div>

                {/* Progress Mini Bar */}
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs flex items-center justify-between text-slate-600">
                  <span className="font-semibold">
                    Current Stage: {app.timeline.find((t) => t.current)?.title[currentLang] || 'Verified'}
                  </span>
                  <span className="text-emerald-700 font-bold">
                    {app.status === 'APPROVED' ? '100% Completed' : '60% Completed'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar: Digital Certificates & Alerts */}
        <div className="space-y-6">
          {/* Certificates Vault */}
          <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200 space-y-4">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Download size={18} className="text-emerald-700" />
              <span>{currentLang === 'te' ? 'డిజిటల్ సర్టిఫికెట్లు' : 'Digital Certificates'}</span>
            </h3>

            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                <div>
                  <div className="font-bold text-xs sm:text-sm text-emerald-950">
                    Income Certificate (ఆదాయ ధ్రువీకరణ)
                  </div>
                  <div className="text-[11px] text-emerald-800">AP-INC-2026-90412 • Valid till 2027</div>
                </div>

                <button
                  onClick={() => setSelectedCertApp(allApps[0])}
                  className="p-2 rounded-xl bg-emerald-700 text-white hover:bg-emerald-800"
                  title="View Certificate"
                >
                  <Eye size={16} />
                </button>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="font-bold text-xs sm:text-sm text-slate-900">
                    Rythu Bharosa Sanction Order
                  </div>
                  <div className="text-[11px] text-slate-500">AP-RYTHU-2026-34812 • Verified</div>
                </div>

                <button
                  onClick={() => setSelectedCertApp(allApps[1] || allApps[0])}
                  className="p-2 rounded-xl bg-slate-800 text-white hover:bg-slate-900"
                  title="View Sanction Order"
                >
                  <Eye size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Citizen Welfare Notice */}
          <div className="bg-amber-50 rounded-3xl p-5 border border-amber-200 space-y-2">
            <div className="flex items-center gap-2 text-amber-900 font-bold text-xs">
              <Bell size={16} />
              <span>{currentLang === 'te' ? 'ముఖ్యమైన సమాచారం' : 'Government Announcement'}</span>
            </div>
            <p className="text-xs text-amber-950 font-medium leading-relaxed">
              {currentLang === 'te'
                ? 'రైతు భరోసా 2వ విడత నిధుల జమ కోసం ఈ-క్రాప్ (e-Crop) నమోదు పూర్తి చేసుకోండి. మీ సచివాలయంలో సంప్రదించండి.'
                : 'Complete e-Crop registration at your Village Secretariat for the upcoming Rythu Bharosa installment credit.'}
            </p>
          </div>
        </div>
      </div>

      {/* Certificate Modal */}
      {selectedCertApp && (
        <CertificateViewerModal
          isOpen={!!selectedCertApp}
          onClose={() => setSelectedCertApp(null)}
          applicationId={selectedCertApp.id}
          applicantName={selectedCertApp.applicantName}
          district={selectedCertApp.district}
          mandal={selectedCertApp.mandal}
          serviceName="GOVERNMENT OF ANDHRA PRADESH ELECTRONIC CERTIFICATE"
          currentLang={currentLang}
        />
      )}
    </div>
  );
};
