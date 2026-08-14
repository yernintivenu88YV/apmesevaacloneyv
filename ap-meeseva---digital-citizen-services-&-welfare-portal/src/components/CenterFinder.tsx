import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  ExternalLink,
  Search,
  Navigation,
  CheckCircle,
  Building,
  User,
  ShieldCheck,
} from 'lucide-react';
import { SupportedLanguage, MeeSevaCenter } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { MEESEVA_CENTERS } from '../data/meesevaCenters';
import { speech } from '../utils/speech';

interface CenterFinderProps {
  currentLang: SupportedLanguage;
  voiceEnabled: boolean;
}

export const CenterFinder: React.FC<CenterFinderProps> = ({ currentLang, voiceEnabled }) => {
  const t = TRANSLATIONS[currentLang];
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const districts = [
    'All',
    'Visakhapatnam',
    'NTR District (Vijayawada)',
    'Guntur',
    'Tirupati',
    'Kurnool',
    'YSR Kadapa',
  ];

  const filteredCenters = MEESEVA_CENTERS.filter((c) => {
    const matchesDistrict =
      selectedDistrict === 'All' || c.district.toLowerCase().includes(selectedDistrict.toLowerCase());
    const matchesQuery =
      !searchQuery ||
      c.name.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.name.te.includes(searchQuery) ||
      c.villageTown.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.pincode.includes(searchQuery);
    return matchesDistrict && matchesQuery;
  });

  return (
    <div id="center-finder-container" className="max-w-6xl mx-auto px-4 py-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold text-xs sm:text-sm mb-2 border border-emerald-300">
          <MapPin size={15} />
          <span>{currentLang === 'te' ? 'అధికారిక సేవా కేంద్రాలు' : 'Official MeeSeva Centers'}</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          {t.centers_title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 font-medium mt-1">
          {t.centers_subtitle}
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-md border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* District Selector */}
        <div className="w-full md:w-auto flex-1">
          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
            {t.select_district}
          </label>
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="w-full p-3 rounded-2xl border-2 border-slate-300 font-bold text-slate-900 bg-white focus:border-emerald-600 focus:outline-hidden"
          >
            {districts.map((d) => (
              <option key={d} value={d}>
                {d === 'All' ? (currentLang === 'te' ? 'అన్ని జిల్లాలు (All Districts)' : 'All Districts') : d}
              </option>
            ))}
          </select>
        </div>

        {/* Text Search */}
        <div className="w-full md:w-auto flex-1">
          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
            {currentLang === 'te' ? 'మండలం / గ్రామం / పిన్‌కోడ్' : 'Mandal / Village / Pincode'}
          </label>
          <div className="relative">
            <Search size={18} className="absolute left-3.5 top-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by area or pincode..."
              className="w-full py-3 pl-10 pr-4 rounded-2xl border-2 border-slate-300 font-medium text-slate-900 focus:border-emerald-600 focus:outline-hidden"
            />
          </div>
        </div>

        {/* GPS Find Near Me */}
        <div className="w-full md:w-auto self-end">
          <button
            onClick={() => {
              if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                  () => {
                    setSelectedDistrict('Visakhapatnam');
                    if (voiceEnabled) {
                      speech.speak(
                        currentLang === 'te'
                          ? 'మీ ప్రస్తుత లొకేషన్ ఆధారంగా దగ్గరలోని మీ సేవ కేంద్రాలను చూపుతున్నాము.'
                          : 'Showing nearest MeeSeva centers based on your location.',
                        currentLang
                      );
                    }
                  },
                  () => {
                    setSelectedDistrict('Visakhapatnam');
                  }
                );
              }
            }}
            className="w-full md:w-auto px-6 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 active:scale-95"
          >
            <Navigation size={18} />
            <span>{t.find_near_me}</span>
          </button>
        </div>
      </div>

      {/* Centers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredCenters.map((center) => (
          <div
            key={center.id}
            id={`center-card-${center.id}`}
            className="bg-white rounded-3xl p-6 shadow-md border-2 border-slate-200 hover:border-emerald-500 transition-all flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-black text-xs border border-emerald-300">
                  {center.centerCode}
                </span>
                <span className="text-xs font-bold text-emerald-800 bg-slate-100 px-2.5 py-1 rounded-lg">
                  📍 {center.distanceKm} km away
                </span>
              </div>

              <h3 className="text-xl font-black text-slate-900 tracking-tight">
                {center.name[currentLang] || center.name.en}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 font-medium mt-2 flex items-start gap-2">
                <MapPin size={16} className="text-emerald-700 shrink-0 mt-0.5" />
                <span>{center.address}</span>
              </p>

              {/* Operator details */}
              <div className="mt-3 p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
                <div className="flex items-center gap-2 text-slate-700">
                  <User size={14} className="text-emerald-700" />
                  <span className="font-bold">Operator:</span>
                  <span>{center.operatorName}</span>
                </div>

                <div className="flex items-center gap-2 text-slate-700">
                  <Clock size={14} className="text-emerald-700" />
                  <span className="font-bold">Timings:</span>
                  <span>{center.workingHours[currentLang]}</span>
                </div>
              </div>

              {/* Available services chips */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {center.availableServices.slice(0, 3).map((srv, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-semibold bg-emerald-50 text-emerald-900 px-2 py-0.5 rounded-md border border-emerald-200"
                  >
                    ✓ {srv}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions: Call & Google Maps */}
            <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
              <a
                href={`tel:${center.phoneNumber.split('/')[0].trim()}`}
                className="flex-1 px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 border border-emerald-200"
              >
                <Phone size={15} />
                <span>Call Center</span>
              </a>

              <a
                href={center.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-xs"
              >
                <ExternalLink size={15} />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
