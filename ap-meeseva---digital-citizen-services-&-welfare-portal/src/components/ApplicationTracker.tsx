import React, { useState } from 'react';
import {
  Search,
  CheckCircle,
  Clock,
  AlertCircle,
  Volume2,
  Download,
  Eye,
  ArrowRight,
  ShieldCheck,
  Building,
  User,
  Phone,
  FileText,
} from 'lucide-react';
import { SupportedLanguage, ApplicationRecord } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { INITIAL_APPLICATIONS } from '../data/meesevaCenters';
import { SCHEMES_AND_SERVICES } from '../data/schemesAndServices';
import { speech } from '../utils/speech';
import { CertificateViewerModal } from './CertificateViewerModal';
import { APGovEmblem, APDepartmentBadge } from './OfficialLogos';

interface ApplicationTrackerProps {
  currentLang: SupportedLanguage;
  applications: ApplicationRecord[];
  initialAppId?: string;
  onFileGrievance?: (appId: string) => void;
  voiceEnabled: boolean;
}

export const ApplicationTracker: React.FC<ApplicationTrackerProps> = ({
  currentLang,
  applications,
  initialAppId,
  onFileGrievance,
  voiceEnabled,
}) => {
  const t = TRANSLATIONS[currentLang];
  const allApps = [...applications, ...INITIAL_APPLICATIONS];

  const [searchId, setSearchId] = useState(initialAppId || 'AP-INC-2026-90412');
  const [activeApp, setActiveApp] = useState<ApplicationRecord | null>(() => {
    return allApps.find((a) => a.id === searchId) || allApps[0] || null;
  });

  const [isSearching, setIsSearching] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [certModalOpen, setCertModalOpen] = useState(false);

  const handleSearch = (query?: string) => {
    const idToFind = (query || searchId).trim().toUpperCase();
    if (!idToFind) return;

    setIsSearching(true);
    setErrorMessage(null);

    setTimeout(() => {
      const match = allApps.find(
        (a) =>
          a.id.toUpperCase() === idToFind ||
          a.id.includes(idToFind) ||
          a.mobileNumber.includes(idToFind)
      );

      if (match) {
        setActiveApp(match);
        if (voiceEnabled) {
          const currentStage = match.timeline.find((t) => t.current) || match.timeline[0];
          const spokenText =
            currentLang === 'te'
              ? `మీ దరఖాస్తు ${match.id} స్థితి: ${currentStage.title.te}. ${currentStage.description.te}`
              : `Your application status: ${currentStage.title.en}. ${currentStage.description.en}`;
          speech.speak(spokenText, currentLang);
        }
      } else {
        setErrorMessage(
          currentLang === 'te'
            ? 'ఈ నంబర్‌తో దరఖాస్తు కనుగొనబడలేదు. దయచేసి సరైన నంబర్ నమోదు చేయండి.'
            : 'No application found with this reference number. Please check and try again.'
        );
      }
      setIsSearching(false);
    }, 400);
  };

  const matchedScheme = activeApp
    ? SCHEMES_AND_SERVICES.find((s) => s.id === activeApp.serviceId)
    : null;

  return (
    <div id="application-tracker-container" className="max-w-4xl mx-auto px-4 py-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold text-xs sm:text-sm mb-2 border border-emerald-300">
          <Search size={15} />
          <span>{currentLang === 'te' ? 'లైవ్ స్టేటస్ ట్రాకర్' : 'Live Status Tracker'}</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          {t.track_title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 font-medium mt-1">
          {t.track_subtitle}
        </p>
      </div>

      {/* Search Bar with Quick Demo Chips */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-md border border-slate-200 space-y-3">
        <div className="flex flex-col sm:flex-row items-center gap-2">
          <div className="relative w-full">
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="e.g. AP-INC-2026-90412 or AP-RYTHU-2026-34812"
              className="w-full py-3 pl-4 pr-10 rounded-2xl border-2 border-slate-300 font-bold text-slate-900 focus:border-emerald-600 focus:outline-hidden"
            />
          </div>

          <button
            onClick={() => handleSearch()}
            disabled={isSearching}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 active:scale-95 shrink-0"
          >
            <Search size={18} />
            <span>{isSearching ? 'Searching...' : t.search_btn}</span>
          </button>
        </div>

        {/* Demo application sample quick buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          <span className="font-semibold text-slate-500">Quick Demo Records:</span>
          <button
            onClick={() => {
              setSearchId('AP-INC-2026-90412');
              handleSearch('AP-INC-2026-90412');
            }}
            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-900 font-bold border border-slate-200"
          >
            📄 Income Certificate (In Progress)
          </button>
          <button
            onClick={() => {
              setSearchId('AP-RYTHU-2026-34812');
              handleSearch('AP-RYTHU-2026-34812');
            }}
            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-900 font-bold border border-slate-200"
          >
            🌾 Rythu Bharosa (Approved & Credited)
          </button>
        </div>

        {errorMessage && (
          <p className="text-xs text-rose-600 font-bold mt-2">⚠️ {errorMessage}</p>
        )}
      </div>

      {/* Active Application Live Timeline Card */}
      {activeApp && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-slate-200 space-y-6">
          {/* Top Info Banner */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
            <div className="flex items-start gap-3.5">
              <APGovEmblem size={44} className="mt-1" />
              <div>
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-black text-xs border border-emerald-300">
                    {activeApp.id}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-black ${
                      activeApp.status === 'APPROVED'
                        ? 'bg-emerald-600 text-white'
                        : activeApp.status === 'REJECTED'
                        ? 'bg-rose-600 text-white'
                        : 'bg-amber-400 text-slate-950'
                    }`}
                  >
                    {activeApp.status === 'APPROVED'
                      ? '✓ APPROVED'
                      : activeApp.status === 'UNDER_REVIEW'
                      ? '⏳ IN PROGRESS'
                      : activeApp.status}
                  </span>
                  <APDepartmentBadge department="revenue" className="scale-90" />
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                  {matchedScheme?.name[currentLang] || activeApp.serviceId}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-medium mt-0.5">
                  Applicant: <strong className="text-slate-900">{activeApp.applicantName}</strong> •{' '}
                  {activeApp.village}, {activeApp.mandal}, {activeApp.district}
                </p>
              </div>
            </div>

            {/* Read aloud voice status */}
            <button
              onClick={() => {
                const currentStage = activeApp.timeline.find((t) => t.current) || activeApp.timeline[0];
                const spokenText =
                  currentLang === 'te'
                    ? `మీ దరఖాస్తు ${activeApp.id} స్థితి: ${currentStage.title.te}. ${currentStage.description.te}`
                    : `Your application status: ${currentStage.title.en}. ${currentStage.description.en}`;
                speech.speak(spokenText, currentLang);
              }}
              className="px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs sm:text-sm flex items-center gap-2 border border-emerald-200 shrink-0"
            >
              <Volume2 size={16} />
              <span>{t.listen_btn}</span>
            </button>
          </div>

          {/* 5-Stage Live Timeline */}
          <div className="space-y-6">
            <h4 className="font-black text-slate-900 text-base sm:text-lg flex items-center gap-2">
              <Clock size={18} className="text-emerald-700" />
              <span>{currentLang === 'te' ? 'దరఖాస్తు పురోగతి (5 దశల లైవ్ ట్రాకింగ్)' : '5-Stage Application Progress'}</span>
            </h4>

            <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
              {activeApp.timeline.map((stage, idx) => (
                <div key={idx} className="relative">
                  {/* Step Circle Indicator */}
                  <div
                    className={`absolute -left-6 sm:-left-8 top-1 w-6 sm:w-8 h-6 sm:h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                      stage.completed
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : stage.current
                        ? 'bg-amber-400 text-slate-950 ring-4 ring-amber-100 font-black animate-pulse'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {stage.completed ? '✓' : idx + 1}
                  </div>

                  <div
                    className={`p-4 rounded-2xl border transition-all ${
                      stage.current
                        ? 'bg-amber-50/80 border-amber-300 shadow-xs'
                        : stage.completed
                        ? 'bg-emerald-50/40 border-emerald-200'
                        : 'bg-slate-50/60 border-slate-200 text-slate-500'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h5 className="font-bold text-sm sm:text-base text-slate-900">
                        {stage.title[currentLang] || stage.title.en}
                      </h5>
                      <span className="text-xs font-semibold text-slate-500">{stage.date}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-700 font-medium mt-1 leading-relaxed">
                      {stage.description[currentLang] || stage.description.en}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Toolbar for Active Application */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-slate-100">
            {/* View certificate if approved or available */}
            <button
              onClick={() => setCertModalOpen(true)}
              className="px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow-md flex items-center gap-2 active:scale-95"
            >
              <Eye size={16} />
              <span>
                {currentLang === 'te'
                  ? 'డిజిటల్ సర్టిఫికేట్ చూడండి & డౌన్‌లోడ్'
                  : 'View & Download Digital Certificate'}
              </span>
            </button>

            {/* Grievance Escalation button */}
            {onFileGrievance && (
              <button
                onClick={() => onFileGrievance(activeApp.id)}
                className="px-5 py-3 rounded-xl border border-slate-300 hover:bg-rose-50 hover:border-rose-300 text-slate-700 hover:text-rose-700 font-bold text-xs sm:text-sm flex items-center gap-1.5"
              >
                <AlertCircle size={16} className="text-rose-600" />
                <span>
                  {currentLang === 'te' ? 'ఆలస్యంపై స్పందన ఫిర్యాదు చేయండి' : 'File Delay Grievance (Spandana)'}
                </span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Certificate Viewer Modal */}
      {activeApp && (
        <CertificateViewerModal
          isOpen={certModalOpen}
          onClose={() => setCertModalOpen(false)}
          applicationId={activeApp.id}
          applicantName={activeApp.applicantName}
          district={activeApp.district}
          mandal={activeApp.mandal}
          serviceName={matchedScheme?.name.en || 'INCOME & RESIDENCE CERTIFICATE'}
          currentLang={currentLang}
        />
      )}
    </div>
  );
};
