import React, { useState } from 'react';
import {
  Search,
  Volume2,
  Filter,
  ArrowRight,
  Sparkles,
  Building,
  Clock,
  IndianRupee,
  FileText,
  CheckCircle,
} from 'lucide-react';
import { SupportedLanguage, ServiceOrScheme, NeedCategory } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { SCHEMES_AND_SERVICES } from '../data/schemesAndServices';
import { speech } from '../utils/speech';
import { APDepartmentBadge, APGovEmblem } from './OfficialLogos';

interface ServicesExplorerProps {
  currentLang: SupportedLanguage;
  onSelectScheme: (scheme: ServiceOrScheme) => void;
  onApplyScheme: (scheme: ServiceOrScheme) => void;
  voiceEnabled: boolean;
}

export const ServicesExplorer: React.FC<ServicesExplorerProps> = ({
  currentLang,
  onSelectScheme,
  onApplyScheme,
  voiceEnabled,
}) => {
  const t = TRANSLATIONS[currentLang];
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [filterType, setFilterType] = useState<'all' | 'schemes' | 'certificates'>('all');

  const categories: { id: string; label: string; icon: string }[] = [
    { id: 'all', label: currentLang === 'te' ? 'అన్నీ (All Services)' : 'All Services', icon: '✨' },
    { id: 'agriculture', label: t.need_agriculture, icon: '🌾' },
    { id: 'certificates', label: t.need_certificates, icon: '📄' },
    { id: 'health', label: t.need_health, icon: '🏥' },
    { id: 'senior_citizen', label: t.need_senior_citizen, icon: '👴' },
    { id: 'financial', label: t.need_financial, icon: '💰' },
    { id: 'land_property', label: t.need_land_property, icon: '📜' },
    { id: 'housing', label: t.need_housing, icon: '🏠' },
    { id: 'women_child', label: t.need_women_child, icon: '👩' },
  ];

  const formatDepartment = (dept: any) => {
    if (!dept) return 'Government Service';
    if (typeof dept === 'object' && dept[currentLang]) return dept[currentLang];
    if (typeof dept === 'string') return dept.replace(/_/g, ' ').toUpperCase();
    return String(dept);
  };

  const filteredServices = SCHEMES_AND_SERVICES.filter((item) => {
    const deptStr = typeof item.department === 'object' ? item.department.en : String(item.department);
    const matchesSearch =
      !searchQuery ||
      item.name.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.name.te.includes(searchQuery) ||
      deptStr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.keywords && item.keywords.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase())));

    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;

    const matchesType =
      filterType === 'all' ||
      (filterType === 'schemes' && item.isScheme) ||
      (filterType === 'certificates' && !item.isScheme);

    return matchesSearch && matchesCategory && matchesType;
  });

  const handleSpeakItem = (item: ServiceOrScheme) => {
    const text = `${item.name[currentLang]}. ${item.simpleExplanation[currentLang]}`;
    speech.speak(text, currentLang);
  };

  return (
    <div id="services-explorer-container" className="max-w-6xl mx-auto px-4 py-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold text-xs sm:text-sm mb-2 border border-emerald-300">
          <FileText size={15} />
          <span>{currentLang === 'te' ? 'సేవల డైరెక్టరీ' : 'All AP Services & Schemes'}</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          {t.services_title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 font-medium mt-1">
          {t.services_subtitle}
        </p>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-md border border-slate-200 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search size={20} className="absolute left-4 top-3.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              currentLang === 'te'
                ? 'సర్వీస్ పేరు, శాఖ లేదా పథకం పేరుతో శోధించండి...'
                : 'Search services, certificates, or departments...'
            }
            className="w-full py-3.5 pl-12 pr-4 rounded-2xl border-2 border-slate-300 font-medium text-slate-900 focus:border-emerald-600 focus:outline-hidden"
          />
        </div>

        {/* Type Toggle Chips (All / Schemes / Certificates) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                filterType === 'all'
                  ? 'bg-white text-emerald-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {currentLang === 'te' ? 'అన్నీ (All)' : 'All Services'}
            </button>
            <button
              onClick={() => setFilterType('schemes')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                filterType === 'schemes'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {currentLang === 'te' ? '🌟 సంక్షేమ పథకాలు (Schemes)' : '🌟 Welfare Schemes'}
            </button>
            <button
              onClick={() => setFilterType('certificates')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                filterType === 'certificates'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {currentLang === 'te' ? '📄 సర్టిఫికెట్లు (Certificates)' : '📄 Certificates & Revenue'}
            </button>
          </div>

          <span className="text-xs font-semibold text-slate-500">
            Showing <strong>{filteredServices.length}</strong> services
          </span>
        </div>

        {/* Category horizontal scroll bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin pt-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 border transition-all shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-emerald-100 text-emerald-950 border-emerald-400 shadow-2xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            id={`service-card-${service.id}`}
            className="bg-white rounded-3xl p-5 sm:p-6 shadow-md border-2 border-slate-200 hover:border-emerald-500 transition-all flex flex-col justify-between gap-4"
          >
            <div>
              {/* Header Badges with Official AP Department Crest */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-900 font-bold text-[11px] border border-emerald-300">
                    {service.badge?.[currentLang] || (service.isScheme ? 'Welfare Scheme' : 'Certificate')}
                  </span>
                  <APDepartmentBadge
                    department={
                      typeof service.department === 'object' && service.department !== null
                        ? String((service.department as any).en || '')
                        : String(service.department || 'revenue')
                    }
                    className="scale-90 origin-left"
                  />
                </div>

                <button
                  onClick={() => handleSpeakItem(service)}
                  className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1 border border-emerald-200"
                  title={t.listen_btn}
                >
                  <Volume2 size={14} />
                  <span className="hidden sm:inline">{t.listen_btn}</span>
                </button>
              </div>

              {/* Title */}
              <h3
                onClick={() => onSelectScheme(service)}
                className="text-lg sm:text-xl font-black text-slate-900 hover:text-emerald-800 cursor-pointer tracking-tight"
              >
                {service.name[currentLang]}
              </h3>

              {/* Benefit Amount */}
              {service.benefitAmount && (
                <div className="mt-2 text-xs sm:text-sm font-bold text-emerald-900 bg-emerald-50 p-2 rounded-xl border border-emerald-200 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-amber-500 shrink-0" />
                  <span>{service.benefitAmount[currentLang]}</span>
                </div>
              )}

              {/* Simple explanation */}
              <p className="text-xs sm:text-sm text-slate-600 font-medium mt-2 leading-relaxed line-clamp-2">
                {service.simpleExplanation[currentLang]}
              </p>
            </div>

            {/* Bottom Meta & Action */}
            <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
              <div className="flex items-center gap-3 text-xs font-semibold text-slate-500">
                <span className="flex items-center gap-1">
                  <Clock size={13} />
                  <span>{service.processingTime[currentLang]}</span>
                </span>
                <span>•</span>
                <span className="text-emerald-700 font-bold">
                  {service.fee === 0 ? t.free_fee : `₹${service.fee}`}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onSelectScheme(service)}
                  className="px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 border border-slate-300"
                >
                  {t.learn_more}
                </button>

                <button
                  onClick={() => onApplyScheme(service)}
                  className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-xs flex items-center gap-1"
                >
                  <span>{t.apply_now}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
