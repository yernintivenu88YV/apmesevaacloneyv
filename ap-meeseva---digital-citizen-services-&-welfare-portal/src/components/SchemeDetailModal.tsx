import React, { useState } from 'react';
import {
  X,
  Volume2,
  CheckCircle,
  Clock,
  IndianRupee,
  FileText,
  Building,
  ArrowRight,
  Sparkles,
  HelpCircle,
  ShieldCheck,
} from 'lucide-react';
import { SupportedLanguage, ServiceOrScheme } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { speech } from '../utils/speech';
import { APGovEmblem, APDepartmentBadge } from './OfficialLogos';

interface SchemeDetailModalProps {
  scheme: ServiceOrScheme | null;
  isOpen: boolean;
  onClose: () => void;
  currentLang: SupportedLanguage;
  onApply: (scheme: ServiceOrScheme) => void;
  voiceEnabled: boolean;
}

export const SchemeDetailModal: React.FC<SchemeDetailModalProps> = ({
  scheme,
  isOpen,
  onClose,
  currentLang,
  onApply,
  voiceEnabled,
}) => {
  const [viewMode, setViewMode] = useState<'simple' | 'official'>('simple');
  const [isSpeaking, setIsSpeaking] = useState(false);

  if (!isOpen || !scheme) return null;

  const t = TRANSLATIONS[currentLang];

  const handleSpeak = () => {
    const textToSpeak =
      viewMode === 'simple'
        ? scheme.voiceNarration[currentLang]
        : `${scheme.name[currentLang]}. ${scheme.officialDescription[currentLang]}`;
    setIsSpeaking(true);
    speech.speak(textToSpeak, currentLang).then(() => setIsSpeaking(false));
  };

  const handleApplyClick = () => {
    speech.stop();
    onClose();
    onApply(scheme);
  };

  return (
    <div
      id="scheme-detail-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-fade-in overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scheme-modal-title"
    >
      <div
        id="scheme-detail-modal-content"
        className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full p-6 sm:p-8 border border-slate-200 relative my-8"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors"
          aria-label="Close"
        >
          <X size={22} />
        </button>

        {/* Top Badges & Department */}
        <div className="flex flex-wrap items-center gap-2 pr-10 mb-3">
          <APGovEmblem size={32} />
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold text-xs border border-emerald-300">
            {scheme.badge?.[currentLang] || (scheme.isScheme ? 'Welfare Scheme' : 'MeeSeva Service')}
          </span>
          <APDepartmentBadge
            department={typeof scheme.department === 'object' && scheme.department ? String((scheme.department as any).en || '') : String(scheme.department || 'revenue')}
            className="scale-90"
          />
        </div>

        {/* Title & Listen Bar */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2
              id="scheme-modal-title"
              className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight"
            >
              {scheme.name[currentLang]}
            </h2>
            {scheme.benefitAmount && (
              <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-50 text-emerald-900 font-bold text-sm border border-emerald-200">
                <Sparkles size={16} className="text-amber-500" />
                <span>{scheme.benefitAmount[currentLang]}</span>
              </div>
            )}
          </div>

          {/* Listen Button */}
          <button
            onClick={handleSpeak}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 border transition-all shrink-0 ${
              isSpeaking
                ? 'bg-amber-400 text-emerald-950 border-amber-500 animate-pulse'
                : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-200'
            }`}
          >
            <Volume2 size={18} />
            <span>{isSpeaking ? (currentLang === 'te' ? 'చదువుతున్నాము...' : 'Speaking...') : t.listen_btn}</span>
          </button>
        </div>

        {/* Simple vs Official Mode Toggle */}
        <div className="mt-4 flex items-center justify-between bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setViewMode('simple')}
            className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              viewMode === 'simple'
                ? 'bg-white text-emerald-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>😊</span>
            <span>{currentLang === 'te' ? 'సులభమైన వివరణ (Simple Language)' : 'Simple Explanation'}</span>
          </button>

          <button
            onClick={() => setViewMode('official')}
            className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              viewMode === 'official'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>🏛️</span>
            <span>{currentLang === 'te' ? 'అధికారిక గెజిట్ వివరాలు (Official)' : 'Official Description'}</span>
          </button>
        </div>

        {/* Main Content Area */}
        <div className="mt-5 space-y-5 text-sm sm:text-base">
          {/* Explanation Text */}
          <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 text-slate-800 leading-relaxed font-medium">
            {viewMode === 'simple'
              ? scheme.simpleExplanation[currentLang]
              : scheme.officialDescription[currentLang]}
          </div>

          {/* 4 Detail Blocks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Who is it for */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="font-bold text-slate-900 block mb-1 text-sm">
                👥 {t.who_is_it_for}
              </span>
              <p className="text-xs sm:text-sm text-slate-700 font-medium">
                {scheme.whoIsItFor[currentLang]}
              </p>
            </div>

            {/* Benefit Details */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="font-bold text-slate-900 block mb-1 text-sm">
                💰 {t.what_benefit}
              </span>
              <p className="text-xs sm:text-sm text-slate-700 font-medium">
                {(scheme.whatBenefit || scheme.whatBenefitWillIGet)?.[currentLang] || scheme.benefitAmount?.[currentLang]}
              </p>
            </div>
          </div>

          {/* Eligibility Criteria Checklist */}
          <div>
            <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <ShieldCheck size={18} className="text-emerald-700" />
              <span>{t.am_i_eligible}</span>
            </h4>
            <div className="space-y-1.5 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              {scheme.eligibilityCriteria.map((crit, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                  <CheckCircle size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span>{crit[currentLang]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Required Documents */}
          <div>
            <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <FileText size={18} className="text-emerald-700" />
              <span>{t.docs_required}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {scheme.documentsRequired.map((doc, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-800"
                >
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span>{doc[currentLang]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* How to Apply Step-by-Step */}
          <div>
            <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <HelpCircle size={18} className="text-emerald-700" />
              <span>{t.how_to_apply}</span>
            </h4>
            <div className="space-y-2">
              {(scheme.howToApplySteps || scheme.applicationSteps || []).map((step, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3 text-xs sm:text-sm text-slate-700"
                >
                  <span className="w-6 h-6 rounded-full bg-emerald-700 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{step[currentLang]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Fee & SLA Delivery Timeline */}
          <div className="flex flex-wrap items-center justify-between p-4 rounded-2xl bg-emerald-900 text-white gap-3">
            <div className="flex items-center gap-2">
              <Clock size={18} className="text-amber-400" />
              <div>
                <span className="text-xs text-emerald-200 block">{t.processing_time}</span>
                <span className="font-bold text-sm sm:text-base">
                  {scheme.processingTime[currentLang]}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <IndianRupee size={18} className="text-amber-400" />
              <div>
                <span className="text-xs text-emerald-200 block">{t.service_fee}</span>
                <span className="font-bold text-sm sm:text-base">
                  {scheme.fee === 0 ? t.free_fee : `₹${scheme.fee} (MeeSeva User Charge)`}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
          <button
            onClick={onClose}
            className="px-5 py-3 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold text-sm"
          >
            {t.cancel_btn}
          </button>

          <button
            id="scheme-modal-apply-btn"
            onClick={handleApplyClick}
            className="px-8 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-base shadow-lg flex items-center gap-2 active:scale-95"
          >
            <span>{t.apply_now}</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
