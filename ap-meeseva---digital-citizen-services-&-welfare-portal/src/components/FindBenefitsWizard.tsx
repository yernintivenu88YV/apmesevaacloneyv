import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Volume2,
  CheckCircle,
  AlertCircle,
  Check,
  RotateCcw,
  FileText,
  Clock,
  IndianRupee,
} from 'lucide-react';
import {
  SupportedLanguage,
  CitizenCategory,
  NeedCategory,
  UserEligibilityAnswers,
  ServiceOrScheme,
} from '../types';
import { TRANSLATIONS } from '../data/translations';
import { SCHEMES_AND_SERVICES } from '../data/schemesAndServices';
import { speech } from '../utils/speech';

interface FindBenefitsWizardProps {
  currentLang: SupportedLanguage;
  onApplyForScheme: (scheme: ServiceOrScheme) => void;
  onViewSchemeDetails: (scheme: ServiceOrScheme) => void;
  voiceEnabled: boolean;
}

export const FindBenefitsWizard: React.FC<FindBenefitsWizardProps> = ({
  currentLang,
  onApplyForScheme,
  onViewSchemeDetails,
  voiceEnabled,
}) => {
  const t = TRANSLATIONS[currentLang];
  const [step, setStep] = useState<number>(1);
  const [answers, setAnswers] = useState<UserEligibilityAnswers>({
    whoAreYou: '',
    whatHelp: '',
    annualIncome: '',
    landHoldingAcres: '',
    ageGroup: '',
    hasWhiteRationCard: true,
    socialCategory: '',
  });

  const [speakingCardId, setSpeakingCardId] = useState<string | null>(null);

  const citizenCategories: {
    id: CitizenCategory;
    icon: string;
    label: string;
    voiceDesc: string;
  }[] = [
    {
      id: 'farmer',
      icon: '👨‍🌾',
      label: t.cat_farmer,
      voiceDesc: t.cat_farmer_voice,
    },
    {
      id: 'woman',
      icon: '👩',
      label: t.cat_woman,
      voiceDesc: t.cat_woman_voice,
    },
    {
      id: 'senior',
      icon: '👴',
      label: t.cat_senior,
      voiceDesc: t.cat_senior_voice,
    },
    {
      id: 'student',
      icon: '🎓',
      label: t.cat_student,
      voiceDesc: t.cat_student_voice,
    },
    {
      id: 'worker',
      icon: '👷',
      label: t.cat_worker,
      voiceDesc: t.cat_worker_voice,
    },
    {
      id: 'disability',
      icon: '♿',
      label: t.cat_disability,
      voiceDesc: t.cat_disability_voice,
    },
    {
      id: 'family',
      icon: '👨‍👩‍👧',
      label: t.cat_family,
      voiceDesc: t.cat_family_voice,
    },
    {
      id: 'rural',
      icon: '🏠',
      label: t.cat_rural,
      voiceDesc: t.cat_rural_voice,
    },
  ];

  const needCategories: {
    id: NeedCategory;
    icon: string;
    label: string;
  }[] = [
    { id: 'agriculture', icon: '🌾', label: t.need_agriculture },
    { id: 'financial', icon: '💰', label: t.need_financial },
    { id: 'senior_citizen', icon: '👴', label: t.need_senior_citizen },
    { id: 'health', icon: '🏥', label: t.need_health },
    { id: 'education', icon: '🎓', label: t.need_education },
    { id: 'women_child', icon: '👩', label: t.need_women_child },
    { id: 'housing', icon: '🏠', label: t.need_housing },
    { id: 'certificates', icon: '📄', label: t.need_certificates },
    { id: 'land_property', icon: '📜', label: t.need_land_property },
    { id: 'disability_support', icon: '♿', label: t.need_disability_support },
  ];

  const speakText = (text: string, id?: string) => {
    if (!voiceEnabled) return;
    setSpeakingCardId(id || null);
    speech.speak(text, currentLang).then(() => {
      setSpeakingCardId(null);
    });
  };

  const handleSelectWho = (id: CitizenCategory, text: string) => {
    setAnswers((prev) => ({ ...prev, whoAreYou: id }));
    speakText(text, id);
  };

  const handleSelectNeed = (id: NeedCategory, text: string) => {
    setAnswers((prev) => ({ ...prev, whatHelp: id }));
    speakText(text, id);
  };

  // Filter schemes matching citizen profile
  const matchedSchemes = SCHEMES_AND_SERVICES.filter((item) => {
    let score = 0;
    if (answers.whoAreYou && item.targetAudience.includes(answers.whoAreYou as CitizenCategory)) {
      score += 3;
    }
    if (answers.whatHelp && item.category === answers.whatHelp) {
      score += 4;
    }
    // General match
    if (!answers.whatHelp && !answers.whoAreYou) {
      return item.isScheme;
    }
    return score > 0;
  });

  const displaySchemes = matchedSchemes.length > 0 ? matchedSchemes : SCHEMES_AND_SERVICES.slice(0, 4);

  const resetWizard = () => {
    setStep(1);
    setAnswers({
      whoAreYou: '',
      whatHelp: '',
      annualIncome: '',
      landHoldingAcres: '',
      ageGroup: '',
      hasWhiteRationCard: true,
      socialCategory: '',
    });
  };

  return (
    <div id="find-benefits-wizard-container" className="max-w-5xl mx-auto px-4 py-8">
      {/* Wizard Header Banner */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold text-xs sm:text-sm mb-2 border border-emerald-300 shadow-2xs">
          <Sparkles size={16} className="text-amber-500" />
          <span>{currentLang === 'te' ? 'సంక్షేమ పథకాల అసిస్టెంట్' : 'Welfare Schemes Assistant'}</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          {t.benefits_wizard_title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 font-medium mt-1 max-w-2xl mx-auto">
          {t.benefits_wizard_subtitle}
        </p>

        {/* 4-Step Progress Indicator */}
        <div className="flex items-center justify-center gap-2 sm:gap-4 mt-6">
          {[
            { num: 1, label: currentLang === 'te' ? 'మీరు ఎవరు?' : 'Identity' },
            { num: 2, label: currentLang === 'te' ? 'మీ అవసరం' : 'Need' },
            { num: 3, label: currentLang === 'te' ? 'అర్హత' : 'Eligibility' },
            { num: 4, label: currentLang === 'te' ? 'పథకాలు' : 'Results' },
          ].map((s) => (
            <div key={s.num} className="flex items-center gap-1.5 sm:gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                  step === s.num
                    ? 'bg-emerald-700 text-white shadow-md ring-2 ring-emerald-400'
                    : step > s.num
                    ? 'bg-emerald-100 text-emerald-900 font-bold'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                {step > s.num ? '✓' : s.num}
              </div>
              <span
                className={`text-xs font-semibold hidden sm:inline ${
                  step === s.num ? 'text-emerald-900 font-bold' : 'text-slate-500'
                }`}
              >
                {s.label}
              </span>
              {s.num < 4 && <div className="w-4 sm:w-8 h-0.5 bg-slate-200" />}
            </div>
          ))}
        </div>
      </div>

      {/* STEP 1: Who are you? */}
      {step === 1 && (
        <div id="step-1-who-are-you" className="animate-fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                {t.q_who_are_you}
              </h3>
              <button
                onClick={() =>
                  speakText(
                    currentLang === 'te'
                      ? 'మీరు ఎవరు? రైతు, మహిళ, వయోవృద్ధులు లేదా విద్యార్థి విభాగాలలో ఒకదాన్ని ఎంచుకోండి.'
                      : 'Who are you? Please select your category.'
                  )
                }
                className="p-2 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-xs font-bold flex items-center gap-1 border border-emerald-200"
              >
                <Volume2 size={16} />
                <span>{t.listen_btn}</span>
              </button>
            </div>
            <p className="text-sm text-slate-500 mb-6">{t.q_who_are_you_sub}</p>

            {/* Category Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {citizenCategories.map((cat) => (
                <button
                  key={cat.id}
                  id={`cat-btn-${cat.id}`}
                  onClick={() => handleSelectWho(cat.id, `${cat.label}. ${cat.voiceDesc}`)}
                  className={`p-4 sm:p-5 rounded-2xl border-2 text-center transition-all flex flex-col items-center justify-between gap-2 active:scale-95 group relative ${
                    answers.whoAreYou === cat.id
                      ? 'border-emerald-600 bg-emerald-50 shadow-md ring-2 ring-emerald-500/20'
                      : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-3xl sm:text-4xl group-hover:scale-110 transition-transform">
                    {cat.icon}
                  </div>
                  <span className="font-bold text-sm sm:text-base text-slate-900 leading-tight">
                    {cat.label}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-white/80 px-2 py-0.5 rounded-full border border-emerald-200">
                    <Volume2 size={12} />
                    <span className="truncate max-w-[90px]">{t.listen_btn}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Bottom Next Button */}
            <div className="mt-8 flex justify-end">
              <button
                id="step-1-next-btn"
                disabled={!answers.whoAreYou}
                onClick={() => setStep(2)}
                className={`px-8 py-3.5 rounded-2xl font-bold text-base flex items-center gap-2 transition-all ${
                  answers.whoAreYou
                    ? 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-md active:scale-95'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>{currentLang === 'te' ? 'తర్వాత ప్రశ్న' : 'Next Question'}</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: What help do you need? */}
      {step === 2 && (
        <div id="step-2-what-help" className="animate-fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                {t.q_what_help}
              </h3>
              <button
                onClick={() =>
                  speakText(
                    currentLang === 'te'
                      ? 'మీకు ఎలాంటి సహాయం కావాలి? వ్యవసాయం, ఆర్థిక సహాయం, పెన్షన్ లేదా ఆరోగ్య సహాయాన్ని ఎంచుకోండి.'
                      : 'What help do you need?'
                  )
                }
                className="p-2 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-xs font-bold flex items-center gap-1 border border-emerald-200"
              >
                <Volume2 size={16} />
                <span>{t.listen_btn}</span>
              </button>
            </div>
            <p className="text-sm text-slate-500 mb-6">{t.q_what_help_sub}</p>

            {/* Need Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {needCategories.map((need) => (
                <button
                  key={need.id}
                  id={`need-btn-${need.id}`}
                  onClick={() => handleSelectNeed(need.id, need.label)}
                  className={`p-4 rounded-2xl border-2 text-center transition-all flex flex-col items-center justify-center gap-2 active:scale-95 group ${
                    answers.whatHelp === need.id
                      ? 'border-emerald-600 bg-emerald-50 shadow-md ring-2 ring-emerald-500/20'
                      : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-3xl group-hover:scale-110 transition-transform">
                    {need.icon}
                  </div>
                  <span className="font-bold text-xs sm:text-sm text-slate-900 leading-snug">
                    {need.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Navigation buttons */}
            <div className="mt-8 flex items-center justify-between">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-3 rounded-2xl font-bold text-sm text-slate-600 hover:bg-slate-100 flex items-center gap-2 border border-slate-300"
              >
                <ArrowLeft size={16} />
                <span>{currentLang === 'te' ? 'వెనుకకు' : 'Back'}</span>
              </button>

              <button
                id="step-2-next-btn"
                disabled={!answers.whatHelp}
                onClick={() => setStep(3)}
                className={`px-8 py-3.5 rounded-2xl font-bold text-base flex items-center gap-2 transition-all ${
                  answers.whatHelp
                    ? 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-md active:scale-95'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>{currentLang === 'te' ? 'తర్వాత ప్రశ్న' : 'Next Question'}</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: Quick 2-Question Eligibility check */}
      {step === 3 && (
        <div id="step-3-eligibility-questions" className="animate-fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 space-y-6">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 border-b border-slate-100 pb-3">
              {currentLang === 'te'
                ? '3. అర్హత వివరాలు (సులభమైన ప్రశ్నలు)'
                : '3. Eligibility Verification (Simple Questions)'}
            </h3>

            {/* Income question */}
            <div>
              <label className="block font-bold text-sm sm:text-base text-slate-900 mb-2">
                {t.q_income}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'under_1lakh', label: currentLang === 'te' ? '₹1,20,000 లోపు (పేద కుటుంబం)' : 'Under ₹1.2 Lakh / year' },
                  { id: '1_to_2_5lakh', label: currentLang === 'te' ? '₹1.2 నుండి ₹2.5 లక్షలు' : '₹1.2 to ₹2.5 Lakh / year' },
                  { id: 'above_2_5lakh', label: currentLang === 'te' ? '₹2.5 లక్షల కంటే ఎక్కువ' : 'Above ₹2.5 Lakh / year' },
                ].map((inc) => (
                  <button
                    key={inc.id}
                    onClick={() => setAnswers((prev) => ({ ...prev, annualIncome: inc.id as any }))}
                    className={`p-3.5 rounded-xl border-2 text-left font-bold text-sm transition-all ${
                      answers.annualIncome === inc.id
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    {inc.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Land question if farmer */}
            {answers.whoAreYou === 'farmer' && (
              <div>
                <label className="block font-bold text-sm sm:text-base text-slate-900 mb-2">
                  {t.q_land}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'under_5acres', label: currentLang === 'te' ? '5 ఎకరాల లోపు (చిన్న/సన్నకారు రైతు)' : 'Under 5 Acres' },
                    { id: 'above_5acres', label: currentLang === 'te' ? '5 ఎకరాల కంటే ఎక్కువ' : 'Above 5 Acres' },
                    { id: 'none', label: currentLang === 'te' ? 'కౌలు రైతు (భూమి లేదు)' : 'Tenant Farmer (No land)' },
                  ].map((land) => (
                    <button
                      key={land.id}
                      onClick={() => setAnswers((prev) => ({ ...prev, landHoldingAcres: land.id as any }))}
                      className={`p-3.5 rounded-xl border-2 text-left font-bold text-sm transition-all ${
                        answers.landHoldingAcres === land.id
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-950 shadow-xs'
                          : 'border-slate-200 hover:border-slate-300 text-slate-700'
                      }`}
                    >
                      {land.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Ration card possession */}
            <div>
              <label className="block font-bold text-sm sm:text-base text-slate-900 mb-2">
                {t.q_ration}
              </label>
              <div className="flex gap-3">
                <button
                  onClick={() => setAnswers((prev) => ({ ...prev, hasWhiteRationCard: true }))}
                  className={`px-6 py-3 rounded-xl border-2 font-bold text-sm flex items-center gap-2 ${
                    answers.hasWhiteRationCard === true
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                      : 'border-slate-200'
                  }`}
                >
                  <CheckCircle size={16} className="text-emerald-600" />
                  <span>{currentLang === 'te' ? 'అవును, కార్డు ఉంది' : 'Yes, I have Rice Card'}</span>
                </button>
                <button
                  onClick={() => setAnswers((prev) => ({ ...prev, hasWhiteRationCard: false }))}
                  className={`px-6 py-3 rounded-xl border-2 font-bold text-sm ${
                    answers.hasWhiteRationCard === false
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  <span>{currentLang === 'te' ? 'లేదు' : 'No'}</span>
                </button>
              </div>
            </div>

            {/* Navigation buttons */}
            <div className="mt-8 flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => setStep(2)}
                className="px-6 py-3 rounded-2xl font-bold text-sm text-slate-600 hover:bg-slate-100 flex items-center gap-2 border border-slate-300"
              >
                <ArrowLeft size={16} />
                <span>{currentLang === 'te' ? 'వెనుకకు' : 'Back'}</span>
              </button>

              <button
                id="step-3-show-results-btn"
                onClick={() => {
                  setStep(4);
                  if (voiceEnabled) {
                    const foundCount = displaySchemes.length;
                    const msg =
                      currentLang === 'te'
                        ? `మీ అర్హతలను పరిశీలించాము. మీకు అందుబాటులో ఉన్న ${foundCount} ప్రభుత్వ సంక్షేమ పథకాలను కింద చూడవచ్చు.`
                        : `We have found ${foundCount} matching government schemes for you.`;
                    speech.speak(msg, currentLang);
                  }
                }}
                className="px-8 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-base shadow-md flex items-center gap-2 active:scale-95"
              >
                <Sparkles size={18} className="text-amber-400" />
                <span>{currentLang === 'te' ? 'నాకు వచ్చే పథకాలను చూడండి' : 'Show Matching Schemes'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 4: Recommended Schemes Result Cards */}
      {step === 4 && (
        <div id="step-4-matched-schemes-results" className="animate-fade-in space-y-6">
          {/* Results Summary Box */}
          <div className="p-4 sm:p-6 rounded-3xl bg-emerald-900 text-white shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-800 text-amber-300 font-bold text-xs mb-1">
                <CheckCircle size={14} />
                <span>{t.eligible_badge}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black">
                {currentLang === 'te'
                  ? `మీకు అందుబాటులో ఉన్న ${displaySchemes.length} పథకాలు`
                  : `Found ${displaySchemes.length} Government Schemes for you`}
              </h3>
              <p className="text-xs sm:text-sm text-emerald-200 mt-0.5">
                {currentLang === 'te'
                  ? 'చివరి అర్హత అధికారిక ప్రభుత్వ నిబంధనల ప్రకారం నిర్ణయించబడుతుంది.'
                  : 'Final eligibility will be determined according to official government rules.'}
              </p>
            </div>

            <button
              onClick={resetWizard}
              className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 border border-emerald-700 shrink-0"
            >
              <RotateCcw size={14} />
              <span>{currentLang === 'te' ? 'మళ్ళీ మొదటి నుండి తనిఖీ చేయండి' : 'Check Again'}</span>
            </button>
          </div>

          {/* Scheme Result Cards */}
          <div className="grid grid-cols-1 gap-5">
            {displaySchemes.map((scheme) => (
              <div
                key={scheme.id}
                id={`scheme-result-card-${scheme.id}`}
                className="bg-white rounded-3xl p-5 sm:p-7 shadow-md border-2 border-slate-200 hover:border-emerald-500 transition-all flex flex-col justify-between gap-4"
              >
                {/* Top Info Header */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold text-xs border border-emerald-300">
                        {scheme.badge?.[currentLang] || (scheme.isScheme ? 'Welfare Scheme' : 'MeeSeva Service')}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold text-xs">
                        ✓ {t.eligible_badge}
                      </span>
                    </div>

                    {/* Listen Audio Button */}
                    <button
                      onClick={() => speakText(scheme.voiceNarration[currentLang], scheme.id)}
                      className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center gap-1.5 border border-emerald-200"
                      title={t.listen_btn}
                    >
                      <Volume2 size={16} />
                      <span>{t.listen_btn}</span>
                    </button>
                  </div>

                  {/* Title */}
                  <h4 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    {scheme.name[currentLang]}
                  </h4>

                  {/* Benefit Amount Highlight */}
                  {scheme.benefitAmount && (
                    <div className="mt-2 p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 font-bold text-sm sm:text-base flex items-center gap-2">
                      <Sparkles size={18} className="text-amber-500 shrink-0" />
                      <span>{scheme.benefitAmount[currentLang]}</span>
                    </div>
                  )}

                  {/* Simple Explanation */}
                  <p className="text-sm sm:text-base text-slate-700 font-medium mt-3 leading-relaxed">
                    {scheme.simpleExplanation[currentLang]}
                  </p>

                  {/* Quick Metadata grid */}
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                    <div>
                      <span className="font-bold text-slate-800 block">{t.who_is_it_for}</span>
                      <span className="text-slate-600">{scheme.whoIsItFor[currentLang]}</span>
                    </div>
                    <div>
                      <span className="font-bold text-slate-800 block">{t.docs_required}:</span>
                      <span className="text-slate-600">
                        {scheme.documentsRequired.map((d) => d[currentLang]).join(', ')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Action Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-3 text-xs font-semibold text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{scheme.processingTime[currentLang]}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-emerald-700 font-bold">
                      {scheme.fee === 0 ? t.free_fee : `₹${scheme.fee}`}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    {/* Learn More */}
                    <button
                      onClick={() => onViewSchemeDetails(scheme)}
                      className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold text-xs sm:text-sm"
                    >
                      {t.learn_more}
                    </button>

                    {/* Apply Now */}
                    <button
                      id={`apply-scheme-btn-${scheme.id}`}
                      onClick={() => onApplyForScheme(scheme)}
                      className="flex-1 sm:flex-initial px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm shadow-md flex items-center justify-center gap-1.5 active:scale-95"
                    >
                      <span>{t.apply_now}</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
