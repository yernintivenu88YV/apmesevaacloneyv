import React, { useState } from 'react';
import {
  Users,
  Building2,
  Phone,
  Mail,
  MapPin,
  Volume2,
  ShieldCheck,
  Search,
  Award,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { SupportedLanguage } from '../types';
import { AP_STATE_LEADERS, DISTRICT_REPRESENTATIVES } from '../data/representatives';
import { speech } from '../utils/speech';
import { APGovEmblem } from './OfficialLogos';

interface APLeadershipSectionProps {
  currentLang: SupportedLanguage;
  voiceEnabled: boolean;
}

export const APLeadershipSection: React.FC<APLeadershipSectionProps> = ({
  currentLang,
  voiceEnabled,
}) => {
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [repTypeFilter, setRepTypeFilter] = useState<'ALL' | 'MLA' | 'MP'>('ALL');

  const districts = ['All', 'NTR / Vijayawada', 'Visakhapatnam', 'Guntur', 'Tirupati', 'Kurnool'];

  const filteredReps = DISTRICT_REPRESENTATIVES.filter((rep) => {
    const matchesDistrict = selectedDistrict === 'All' || rep.district === selectedDistrict;
    const matchesType = repTypeFilter === 'ALL' || rep.type === repTypeFilter;
    const nameStr = rep.name[currentLang] || rep.name.en;
    const constStr = rep.constituency[currentLang] || rep.constituency.en;
    const matchesSearch =
      searchQuery.trim() === '' ||
      nameStr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      constStr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rep.district.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesDistrict && matchesType && matchesSearch;
  });

  return (
    <section
      id="section-ap-leadership"
      data-section-name="Andhra Pradesh Leadership & Representatives"
      className="space-y-8 scroll-mt-24"
    >
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-900 via-slate-900 to-emerald-950 text-white shadow-xl border-2 border-emerald-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <APGovEmblem size={56} variant="gold" />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300 bg-amber-500/20 px-2.5 py-0.5 rounded-full border border-amber-400/30">
                {currentLang === 'te'
                  ? 'ప్రజా ప్రతినిధుల సమాచారం'
                  : currentLang === 'hi'
                  ? 'जन प्रतिनिधि विवरण'
                  : 'AP State Government Leadership'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
              {currentLang === 'te'
                ? 'ఆంధ్రప్రదేశ్ ప్రభుత్వ నాయకత్వం & ప్రజా ప్రతినిధులు'
                : currentLang === 'hi'
                ? 'आंध्र प्रदेश शासन नेतृत्व एवं स्थानीय विधायक/सांसद'
                : 'Andhra Pradesh Leadership & Local MLAs / MPs Directory'}
            </h2>
            <p className="text-sm text-emerald-200 mt-1 max-w-2xl">
              {currentLang === 'te'
                ? 'గౌరవ ముఖ్యమంత్రి శ్రీ నారా చంద్రబాబు నాయుడు గారి పారదర్శక పాలన మరియు మీ నియోజకవర్గ ప్రజా ప్రతినిధుల సంప్రదింపు వివరాలు.'
                : 'Hon’ble CM Sri Nara Chandrababu Naidu’s citizen-first governance and direct contact desk for your local MLA & MP.'}
            </p>
          </div>
        </div>

        <button
          onClick={() =>
            speech.speak(
              currentLang === 'te'
                ? 'ఆంధ్రప్రదేశ్ ప్రభుత్వ నాయకత్వం విభాగం. గౌరవ ముఖ్యమంత్రి శ్రీ నారా చంద్రబాబు నాయుడు గారు మరియు మీ స్థానిక ఎమ్మెల్యే, ఎంపీల వివరాలు ఇక్కడ అందుబాటులో ఉన్నాయి.'
                : 'Andhra Pradesh Government Leadership section. Hon’ble Chief Minister Sri Nara Chandrababu Naidu and your local MLA and MP directory.',
              currentLang
            )
          }
          className="px-4 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-md shrink-0 active:scale-95 transition-all"
        >
          <Volume2 size={18} />
          <span>{currentLang === 'te' ? '🔊 వివరాలు వినండి' : '🔊 Listen Details'}</span>
        </button>
      </div>

      {/* 1. STATE EXECUTIVE LEADERSHIP (CM & DEPUTY CM) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {AP_STATE_LEADERS.map((leader) => (
          <div
            key={leader.id}
            id={`leader-card-${leader.id}`}
            className="rounded-3xl bg-white border-2 border-emerald-200/80 hover:border-emerald-500 shadow-lg p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-xl relative overflow-hidden"
          >
            {/* Top Accent Ribbon */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-amber-400 via-emerald-500 to-blue-600" />

            <div className="flex flex-col sm:flex-row gap-5 items-start">
              {/* Leader Photo with Official Gold Frame */}
              <div className="relative shrink-0 mx-auto sm:mx-0">
                <div className="w-32 h-36 sm:w-36 sm:h-44 rounded-2xl overflow-hidden border-4 border-amber-400 shadow-md bg-slate-100 flex items-center justify-center">
                  <img
                    src={leader.photoUrl}
                    alt={leader.name[currentLang]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback avatar if external image fails
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-amber-500 text-slate-950 p-1.5 rounded-xl shadow-md border-2 border-white">
                  <Award size={18} />
                </div>
              </div>

              {/* Leader Info */}
              <div className="flex-1 text-center sm:text-left space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-black border border-emerald-200">
                  <ShieldCheck size={14} className="text-emerald-600" />
                  <span>{leader.badge?.[currentLang]}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                  {leader.name[currentLang]}
                </h3>

                <p className="text-xs sm:text-sm font-bold text-amber-700">
                  {leader.designation[currentLang]}
                </p>

                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs text-slate-700">
                  <span className="font-bold text-slate-900 block mb-0.5">
                    {currentLang === 'te' ? 'శాఖల వివరాలు:' : 'Portfolios:'}
                  </span>
                  {leader.portfolio[currentLang]}
                </div>
              </div>
            </div>

            {/* Message Quote */}
            <div className="mt-5 p-4 rounded-2xl bg-emerald-950 text-emerald-50 text-xs sm:text-sm italic leading-relaxed border border-emerald-800/80 flex items-start gap-3">
              <span className="text-2xl text-amber-300 font-serif leading-none">“</span>
              <p className="flex-1">{leader.message[currentLang]}</p>
            </div>

            {/* Action Bar */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">
                Government of Andhra Pradesh
              </span>
              <button
                type="button"
                onClick={() =>
                  speech.speak(
                    `${leader.name[currentLang]}. ${leader.designation[currentLang]}. ${leader.message[currentLang]}`,
                    currentLang
                  )
                }
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 active:scale-95 transition-all"
              >
                <Volume2 size={15} />
                <span>{currentLang === 'te' ? 'సందేశం వినండి' : 'Listen Message'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 2. LOCAL MLA & MP REPRESENTATIVES DIRECTORY */}
      <div className="p-6 sm:p-7 rounded-3xl bg-slate-900 text-white shadow-xl border-2 border-slate-800 space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
              <Users className="text-amber-400" />
              <span>
                {currentLang === 'te'
                  ? 'మీ జిల్లా & నియోజకవర్గ ప్రజా ప్రతినిధులు (MLAs & MPs)'
                  : currentLang === 'hi'
                  ? 'स्थानीय विधायक एवं सांसद संपर्क विवरण'
                  : 'Find Your Local MLA & MP Representative Desk'}
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {currentLang === 'te'
                ? 'మీ మండల, పట్టణ సమస్యలపై ప్రజా ప్రతినిధుల క్యాంప్ కార్యాలయం మరియు ప్రజా సహాయ కేంద్రాలను నేరుగా సంప్రదించండి.'
                : 'Direct public grievance desk & contact directory for your local Member of Legislative Assembly (MLA) and Member of Parliament (MP).'}
            </p>
          </div>

          {/* Type Filter Buttons (ALL, MLA, MP) */}
          <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 shrink-0">
            {(['ALL', 'MLA', 'MP'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setRepTypeFilter(type)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
                  repTypeFilter === type
                    ? 'bg-amber-400 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {type === 'ALL'
                  ? currentLang === 'te'
                    ? 'అందరూ'
                    : 'ALL'
                  : type === 'MLA'
                  ? currentLang === 'te'
                    ? 'ఎమ్మెల్యే (MLA)'
                    : 'MLAs'
                  : currentLang === 'te'
                  ? 'ఎంపీ (MP)'
                  : 'MPs'}
              </button>
            ))}
          </div>
        </div>

        {/* Search & District Selector Filter Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Search Box */}
          <div className="sm:col-span-2 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                currentLang === 'te'
                  ? 'ఎమ్మెల్యే, ఎంపీ పేరు లేదా నియోజకవర్గం వెతకండి...'
                  : 'Search by Leader Name, Constituency, or District...'
              }
              className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-hidden focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
            />
          </div>

          {/* District Select Dropdown */}
          <div>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-hidden focus:border-amber-400"
            >
              {districts.map((d) => (
                <option key={d} value={d} className="bg-slate-900">
                  {d === 'All'
                    ? currentLang === 'te'
                      ? 'అన్ని జిల్లాలు (All Districts)'
                      : 'All Districts'
                    : d}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Representatives Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {filteredReps.length === 0 ? (
            <div className="col-span-2 p-8 text-center bg-slate-950 rounded-2xl border border-slate-800 text-slate-400">
              <p className="text-sm">
                {currentLang === 'te'
                  ? 'ఎలాంటి ఫలితాలు లభించలేదు. దయచేసి వేరే పేరు లేదా జిల్లాను ఎంచుకోండి.'
                  : 'No representatives found matching your search.'}
              </p>
            </div>
          ) : (
            filteredReps.map((rep) => (
              <div
                key={rep.id}
                id={`rep-card-${rep.id}`}
                className="p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-amber-400/60 transition-all flex flex-col justify-between gap-4 group"
              >
                <div className="flex items-start gap-4">
                  {/* Photo with Badge */}
                  <div className="relative shrink-0">
                    <div className="w-16 h-20 sm:w-20 sm:h-24 rounded-xl overflow-hidden bg-slate-800 border-2 border-slate-700">
                      <img
                        src={rep.photoUrl}
                        alt={rep.name[currentLang]}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span
                      className={`absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md text-[10px] font-black tracking-wider ${
                        rep.type === 'MP'
                          ? 'bg-blue-600 text-white'
                          : 'bg-emerald-600 text-white'
                      }`}
                    >
                      {rep.type}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wide">
                        {rep.district}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-bold">
                        {rep.party}
                      </span>
                    </div>

                    <h4 className="text-base sm:text-lg font-black text-white group-hover:text-amber-300 transition-colors">
                      {rep.name[currentLang]}
                    </h4>

                    <p className="text-xs font-semibold text-slate-300">
                      {rep.constituency[currentLang]}
                    </p>

                    <div className="text-xs text-slate-400 flex items-start gap-1.5 pt-1">
                      <MapPin size={13} className="text-slate-500 shrink-0 mt-0.5" />
                      <span className="truncate">{rep.address[currentLang]}</span>
                    </div>
                  </div>
                </div>

                {/* Contact & Voice Row */}
                <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold">
                    <Phone size={13} />
                    <span>{rep.phone}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        speech.speak(
                          `${rep.type} ${rep.name[currentLang]}. ${rep.constituency[currentLang]}. ఫోన్ నంబర్: ${rep.phone}`,
                          currentLang
                        )
                      }
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-amber-300 text-xs font-bold flex items-center gap-1"
                      title="Listen"
                    >
                      <Volume2 size={14} />
                    </button>
                    <a
                      href={`tel:${rep.phone.split('/')[0].trim()}`}
                      className="px-3 py-1 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs flex items-center gap-1"
                    >
                      <span>{currentLang === 'te' ? 'కాల్ చేయండి' : 'Call Office'}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};
