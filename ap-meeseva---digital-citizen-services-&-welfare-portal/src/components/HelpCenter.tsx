import React, { useState } from 'react';
import {
  HelpCircle,
  PhoneCall,
  AlertCircle,
  CheckCircle,
  Volume2,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Sparkles,
  Send,
  Building,
} from 'lucide-react';
import { SupportedLanguage, GrievanceRecord } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { FREQUENT_FAQS, INITIAL_GRIEVANCES } from '../data/meesevaCenters';
import { speech } from '../utils/speech';

interface HelpCenterProps {
  currentLang: SupportedLanguage;
  voiceEnabled: boolean;
  onNavigateToWizard: () => void;
}

export const HelpCenter: React.FC<HelpCenterProps> = ({
  currentLang,
  voiceEnabled,
  onNavigateToWizard,
}) => {
  const t = TRANSLATIONS[currentLang];
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [grievances, setGrievances] = useState<GrievanceRecord[]>(INITIAL_GRIEVANCES);

  // Spandana form state
  const [citizenName, setCitizenName] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('Revenue Department (రెవెన్యూ శాఖ)');
  const [district, setDistrict] = useState('Guntur');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [grievanceSuccessId, setGrievanceSuccessId] = useState<string | null>(null);

  const handleSubmitGrievance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!citizenName || !phone || !description) {
      alert('Please enter your Name, Phone Number, and Grievance Details.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const gId = `SPN-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const newRec: GrievanceRecord = {
        grievanceId: gId,
        citizenName,
        phone,
        department,
        district,
        subject: subject || 'Citizen Service Request',
        description,
        status: 'REGISTERED',
        submittedDate: new Date().toISOString().split('T')[0],
      };

      setGrievances([newRec, ...grievances]);
      setGrievanceSuccessId(gId);
      setIsSubmitting(false);

      if (voiceEnabled) {
        speech.speak(
          currentLang === 'te'
            ? `స్పందన ఫిర్యాదు నమోదైంది. మీ ఫిర్యాదు సంఖ్య ${gId}. 48 గంటల్లో పరిష్కారం లభిస్తుంది.`
            : `Spandana Grievance registered successfully. Your grievance ID is ${gId}.`,
          currentLang
        );
      }
    }, 1000);
  };

  const handleSpeakFaq = (idx: number) => {
    const faq = FREQUENT_FAQS[idx];
    const text = `${faq.q[currentLang]}. ${faq.a[currentLang]}`;
    speech.speak(text, currentLang);
  };

  return (
    <div id="help-center-container" className="max-w-5xl mx-auto px-4 py-8 space-y-10 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold text-xs sm:text-sm mb-2 border border-emerald-300">
          <HelpCircle size={15} />
          <span>{t.nav_help}</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          {t.help_title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 font-medium mt-1">
          {t.help_subtitle}
        </p>
      </div>

      {/* Flagship "I don't know what to do" Card */}
      <div className="bg-gradient-to-br from-emerald-800 to-teal-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border-2 border-emerald-700">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-bold text-xs">
            <Sparkles size={14} />
            <span>AI Digital Guide</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white">
            {currentLang === 'te'
              ? 'నాకు ఏమి చేయాలో అర్థం కావడం లేదు (I don’t know what to do)'
              : 'Don’t know which government scheme or certificate you need?'}
          </h3>
          <p className="text-sm sm:text-base text-emerald-100 font-medium max-w-xl">
            {currentLang === 'te'
              ? 'చింతించకండి! 3 సులభమైన ప్రశ్నలకు సమాధానం ఇవ్వండి లేదా మైక్రోఫోన్‌లో మాట్లాడండి. మేము మీకు సరైన మార్గం చూపిస్తాము.'
              : 'Answer 3 simple questions and our inclusive assistant will match the right services for you.'}
          </p>
        </div>

        <button
          onClick={onNavigateToWizard}
          className="px-8 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-emerald-950 font-black text-base sm:text-lg shadow-lg active:scale-95 shrink-0 transition-transform"
        >
          {currentLang === 'te' ? '🌟 నాకు సహాయం చేయండి' : '🌟 Guide Me Step-by-Step'}
        </button>
      </div>

      {/* Direct Toll-Free Helplines Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-lg space-y-4">
        <h3 className="font-black text-lg sm:text-xl text-amber-400 flex items-center gap-2">
          <PhoneCall size={20} />
          <span>{currentLang === 'te' ? 'ఉచిత ప్రభుత్వ టోల్ ఫ్రీ సహాయ కేంద్రాలు' : 'Official Emergency & Citizen Toll-Free Numbers'}</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href="tel:1902"
            className="p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center gap-3 transition-colors"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black text-xl">
              1902
            </div>
            <div>
              <div className="font-bold text-white">స్పందన (Spandana)</div>
              <div className="text-xs text-slate-400">ప్రజా ఫిర్యాదుల పరిష్కార వేదిక</div>
            </div>
          </a>

          <a
            href="tel:104"
            className="p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center gap-3 transition-colors"
          >
            <div className="w-12 h-12 rounded-xl bg-rose-500 text-white flex items-center justify-center font-black text-xl">
              104
            </div>
            <div>
              <div className="font-bold text-white">ఆరోగ్యశ్రీ (Health)</div>
              <div className="text-xs text-slate-400">ఉచిత వైద్య సహాయం 24x7</div>
            </div>
          </a>

          <a
            href="tel:1905"
            className="p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center gap-3 transition-colors"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-black text-xl">
              1905
            </div>
            <div>
              <div className="font-bold text-white">రైతు భరోసా (RBK)</div>
              <div className="text-xs text-slate-400">రైతుల సలహాలు & సహాయం</div>
            </div>
          </a>
        </div>
      </div>

      {/* Spandana Grievance Redressal Form */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-bold text-xs mb-1">
            <AlertCircle size={14} />
            <span>Spandana Public Grievance</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900">
            {currentLang === 'te'
              ? 'స్పందన ప్రజా ఫిర్యాదు నమోదు (Grievance Redressal)'
              : 'Register a Complaint / Grievance on Spandana'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            {currentLang === 'te'
              ? 'మీ సేవ లేదా ప్రభుత్వ సర్వీసులలో ఏవైనా సమస్యలు లేదా ఆలస్యం జరిగితే ఇక్కడ ఫిర్యాదు చేయండి. జిల్లా కలెక్టరేట్ ద్వారా పరిష్కరించబడుతుంది.'
              : 'Directly escalate any service delays or administrative bottlenecks to the District Collectorate.'}
          </p>
        </div>

        {grievanceSuccessId ? (
          <div className="p-6 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-center space-y-3">
            <CheckCircle size={40} className="text-emerald-600 mx-auto" />
            <h4 className="text-xl font-black text-emerald-950">
              {currentLang === 'te' ? 'ఫిర్యాదు విజయవంతంగా నమోదైంది!' : 'Grievance Registered Successfully!'}
            </h4>
            <p className="text-sm font-bold text-emerald-900">
              Grievance ID: <span className="text-emerald-700 font-black">{grievanceSuccessId}</span>
            </p>
            <p className="text-xs text-emerald-800">
              {currentLang === 'te'
                ? 'సంబంధిత తహసీల్దార్ లేదా నోడల్ అధికారి 48 గంటల్లో చర్య తీసుకుంటారు.'
                : 'Assigned to Mandal Officer. Expected resolution in 48-72 hours.'}
            </p>
            <button
              onClick={() => setGrievanceSuccessId(null)}
              className="px-5 py-2 rounded-xl bg-emerald-700 text-white font-bold text-xs"
            >
              Submit Another Grievance
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmitGrievance} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  {t.applicant_name} *
                </label>
                <input
                  type="text"
                  required
                  value={citizenName}
                  onChange={(e) => setCitizenName(e.target.value)}
                  placeholder="e.g. K. Ramanayya"
                  className="w-full p-3 rounded-xl border border-slate-300 font-medium text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  {t.mobile_number} *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98480*****"
                  className="w-full p-3 rounded-xl border border-slate-300 font-medium text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  {t.department} *
                </label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 font-medium text-slate-900 bg-white"
                >
                  <option>Revenue Department (రెవెన్యూ శాఖ)</option>
                  <option>Civil Supplies / Ration (పౌర సరఫరాల శాఖ)</option>
                  <option>Agriculture / Rythu Bharosa (వ్యవసాయ శాఖ)</option>
                  <option>Health & Family Welfare (వైద్య ఆరోగ్య శాఖ)</option>
                  <option>Panchayat Raj & Rural Development (పంచాయతీ రాజ్)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  {t.district} *
                </label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 font-medium text-slate-900 bg-white"
                >
                  <option>Visakhapatnam</option>
                  <option>Guntur</option>
                  <option>NTR District (Vijayawada)</option>
                  <option>Tirupati</option>
                  <option>Kurnool</option>
                  <option>YSR Kadapa</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                ఫిర్యాదు విషయం (Subject)
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Delay in issuing income certificate"
                className="w-full p-3 rounded-xl border border-slate-300 font-medium text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                ఫిర్యాదు పూర్తి వివరాలు (Description) *
              </label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain the problem in detail..."
                className="w-full p-3 rounded-xl border border-slate-300 font-medium text-slate-900"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-sm shadow-md flex items-center gap-2"
              >
                <Send size={16} />
                <span>{isSubmitting ? 'Registering...' : 'స్పందనలో నమోదు చేయండి (Submit)'}</span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Frequently Asked Questions with Voice */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 space-y-4">
        <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-4">
          {currentLang === 'te' ? 'తరచుగా అడిగే ప్రశ్నలు (FAQs)' : 'Frequently Asked Questions'}
        </h3>

        <div className="space-y-3">
          {FREQUENT_FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="border border-slate-200 rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full p-4 text-left font-bold text-sm sm:text-base text-slate-900 hover:bg-slate-50 flex items-center justify-between gap-3"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-emerald-700 font-black">Q{idx + 1}.</span>
                    <span>{faq.q[currentLang]}</span>
                  </span>
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>

                {isOpen && (
                  <div className="p-4 bg-emerald-50/50 border-t border-slate-200 text-xs sm:text-sm text-slate-700 font-medium space-y-2">
                    <p className="leading-relaxed">{faq.a[currentLang]}</p>
                    <button
                      onClick={() => handleSpeakFaq(idx)}
                      className="px-3 py-1.5 rounded-lg bg-white hover:bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center gap-1.5 border border-emerald-200 shadow-2xs"
                    >
                      <Volume2 size={14} />
                      <span>{t.listen_btn}</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
