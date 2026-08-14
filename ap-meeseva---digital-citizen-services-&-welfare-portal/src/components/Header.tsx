import React from 'react';
import {
  Volume2,
  VolumeX,
  Languages,
  Eye,
  Sparkles,
  Search,
  FileText,
  MapPin,
  HelpCircle,
  User,
  Sliders,
  Menu,
  X,
  Compass,
} from 'lucide-react';
import { SupportedLanguage, AccessibilitySettings } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { speech } from '../utils/speech';
import { APGovEmblem, MeeSevaOfficialLogo } from './OfficialLogos';

interface HeaderProps {
  currentLang: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
  accessibility: AccessibilitySettings;
  onAccessibilityChange: (newSettings: Partial<AccessibilitySettings>) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onOpenAccessibilityModal: () => void;
  onOpenWelcomeVoice: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLang,
  onLanguageChange,
  accessibility,
  onAccessibilityChange,
  activeTab,
  onTabChange,
  onOpenAccessibilityModal,
  onOpenWelcomeVoice,
}) => {
  const t = TRANSLATIONS[currentLang];
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const handleVoiceToggle = () => {
    const next = !accessibility.voiceGuidance;
    onAccessibilityChange({ voiceGuidance: next });
    speech.setVoiceEnabled(next);
    if (next) {
      const msg =
        currentLang === 'te'
          ? 'వాయిస్ సహాయం ప్రారంభించబడింది.'
          : currentLang === 'hi'
          ? 'आवाज़ सहायता चालू कर दी गई है।'
          : 'Voice guidance enabled.';
      speech.speak(msg, currentLang);
    } else {
      speech.stop();
    }
  };

  const handleLanguageSelect = (lang: SupportedLanguage) => {
    onLanguageChange(lang);
    if (accessibility.voiceGuidance) {
      const confirmMsg =
        lang === 'te'
          ? 'తెలుగు భాష ఎంచుకోబడింది.'
          : lang === 'hi'
          ? 'हिन्दी भाषा चुनी गई है।'
          : 'English language selected.';
      speech.speak(confirmMsg, lang);
    }
  };

  const toggleSeniorMode = () => {
    const next = !accessibility.seniorMode;
    onAccessibilityChange({ seniorMode: next });
    if (next && accessibility.voiceGuidance) {
      const msg =
        currentLang === 'te'
          ? 'వయోవృద్ధుల మోడ్ ఆన్ చేయబడింది. పెద్ద అక్షరాలు మరియు సులభమైన వివరాలు అందుబాటులో ఉన్నాయి.'
          : currentLang === 'hi'
          ? 'वरिष्ठ नागरिक मोड चालू किया गया है।'
          : 'Senior friendly mode enabled.';
      speech.speak(msg, currentLang);
    }
  };

  const toggleSimpleLanguage = () => {
    const next = !accessibility.simpleLanguageMode;
    onAccessibilityChange({ simpleLanguageMode: next });
  };

  return (
    <header
      id="ap-meeseva-header"
      className={`sticky top-0 z-40 border-b transition-colors ${
        accessibility.highContrast
          ? 'bg-black text-white border-yellow-400'
          : 'bg-white text-slate-800 border-slate-200 shadow-xs'
      }`}
    >
      {/* Top Utility & Accessibility Bar */}
      <div
        className={`px-4 sm:px-8 py-3.5 border-b flex flex-wrap items-center justify-between gap-4 transition-colors ${
          accessibility.highContrast
            ? 'bg-black border-yellow-400 text-yellow-300'
            : 'bg-white border-gray-200 text-[#1A202C] shadow-xs'
        }`}
      >
        <div
          id="meeseva-brand-logo"
          onClick={() => onTabChange('home')}
          className="flex items-center gap-3.5 cursor-pointer select-none group"
        >
          {/* Authentic Official MeeSeva Logo from AP Government with Emblem & Smile Avatar */}
          <div className="relative group-hover:scale-105 transition-transform shrink-0 drop-shadow-xs">
            <MeeSevaOfficialLogo height={56} showTagline={false} />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 leading-none">
                <span className="text-xl sm:text-2xl font-black text-emerald-800 tracking-tight font-sans">
                  మీ సేవ
                </span>
                <span className="text-xl sm:text-2xl font-black tracking-tight uppercase">
                  <span className="text-emerald-700">mee</span>
                  <span className="text-orange-600">seva</span>
                </span>
              </div>
              <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-900 border border-emerald-300">
                OFFICIAL PORTAL
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-gray-600 font-bold uppercase tracking-wider mt-0.5">
              <span className="text-emerald-800 font-bold">ఆంధ్రప్రదేశ్ ప్రభుత్వం</span>
              <span className="text-gray-300">•</span>
              <span className="text-orange-600 font-bold">సులభంగా, వేగంగా</span>
            </div>
          </div>
        </div>

        {/* Quick Accessibility & Language Controls */}
        <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
          {/* Segmented Multilingual Selector */}
          <div className="flex bg-gray-100 rounded-xl p-1 border border-gray-200">
            <button
              id="lang-btn-te"
              onClick={() => handleLanguageSelect('te')}
              className={`px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                currentLang === 'te'
                  ? 'bg-white shadow-xs text-emerald-800'
                  : 'text-gray-600 hover:bg-gray-200/70'
              }`}
              title="తెలుగు (Telugu)"
            >
              తెలుగు
            </button>
            <button
              id="lang-btn-en"
              onClick={() => handleLanguageSelect('en')}
              className={`px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                currentLang === 'en'
                  ? 'bg-white shadow-xs text-emerald-800'
                  : 'text-gray-600 hover:bg-gray-200/70'
              }`}
              title="English"
            >
              English
            </button>
            <button
              id="lang-btn-hi"
              onClick={() => handleLanguageSelect('hi')}
              className={`px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                currentLang === 'hi'
                  ? 'bg-white shadow-xs text-emerald-800'
                  : 'text-gray-600 hover:bg-gray-200/70'
              }`}
              title="हिन्दी (Hindi)"
            >
              हिन्दी
            </button>
          </div>

          <div className="flex items-center gap-2.5 border-l pl-3 sm:pl-4 border-gray-300">
            {/* Voice Assistant Toggle */}
            <button
              id="voice-toggle-btn"
              onClick={handleVoiceToggle}
              className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full font-bold text-xs sm:text-sm border transition-all ${
                accessibility.voiceGuidance
                  ? 'bg-orange-100 text-orange-700 border-orange-300 shadow-xs'
                  : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200'
              }`}
              title={accessibility.voiceGuidance ? t.voice_on : t.voice_off}
              aria-label="Toggle Voice Assistant"
            >
              <span className="text-base">🔊</span>
              <span className="hidden sm:inline">
                {accessibility.voiceGuidance ? 'Voice Active' : 'Voice Assistant'}
              </span>
            </button>

            {/* Live Cursor Assistive Scanner Toggle Button */}
            <button
              id="live-cursor-toggle-btn"
              onClick={() => {
                const next = !accessibility.liveCursor;
                onAccessibilityChange({ liveCursor: next });
                if (next && accessibility.voiceGuidance) {
                  const msg =
                    currentLang === 'te'
                      ? 'స్మార్ట్ లైవ్ కర్సర్ ప్రారంభించబడింది. ఎంచుకోవడానికి "అవును" లేదా "YES" అని చెప్పండి.'
                      : currentLang === 'hi'
                      ? 'स्मार्ट लाइव कर्सर चालू हो गया है। चयन के लिए "हाँ" बोलें।'
                      : 'Live auto cursor enabled. Speak "Yes" or "Avunu" to select.';
                  speech.speak(msg, currentLang);
                }
              }}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-1.5 border shadow-2xs ${
                accessibility.liveCursor
                  ? 'bg-amber-400 text-slate-950 border-amber-500 ring-2 ring-amber-300'
                  : 'bg-amber-100/70 hover:bg-amber-200/80 text-amber-950 border-amber-300'
              }`}
              title={t.live_cursor_desc || 'Smart Live Cursor: auto-moves cursor, speak Yes to select'}
              aria-label="Toggle Live Auto Cursor"
            >
              <span>🎯</span>
              <span className="hidden lg:inline">
                {accessibility.liveCursor ? 'Live Cursor: ON' : 'Live Auto Cursor'}
              </span>
            </button>

            {/* Accessibility Settings Round Button */}
            <button
              id="accessibility-modal-trigger"
              onClick={onOpenAccessibilityModal}
              className="w-10 h-10 flex items-center justify-center border-2 border-gray-300 rounded-full text-base sm:text-lg hover:border-emerald-600 hover:bg-emerald-50 text-gray-700 transition-colors shadow-2xs"
              title="Accessibility Settings (Text Size, Contrast)"
              aria-label="Accessibility Settings"
            >
              ♿
            </button>

            {/* Senior Mode Toggle Button */}
            <button
              id="senior-mode-btn"
              onClick={toggleSeniorMode}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 border ${
                accessibility.seniorMode
                  ? 'bg-emerald-800 text-white border-emerald-900 shadow-xs'
                  : 'bg-gray-900 text-white border-gray-900 hover:bg-black'
              }`}
              title={t.senior_mode_desc}
            >
              <span>👴</span>
              <span className="hidden md:inline">
                {accessibility.seniorMode ? 'Senior: ON' : 'Senior Mode'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Sub-Bar */}
      <div className="bg-[#F7F9FC] border-b border-gray-200 px-4 sm:px-8 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <nav className="flex items-center gap-1.5 overflow-x-auto py-0.5 text-xs sm:text-sm font-bold scrollbar-none">
            <button
              id="nav-home-btn"
              onClick={() => onTabChange('home')}
              className={`px-3.5 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                activeTab === 'home'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-gray-600 hover:text-emerald-800 hover:bg-white'
              }`}
            >
              {t.nav_home}
            </button>

            <button
              id="nav-find-benefits-btn"
              onClick={() => onTabChange('find_benefits')}
              className={`px-3.5 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
                activeTab === 'find_benefits'
                  ? 'bg-emerald-700 text-white shadow-xs font-bold'
                  : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200/80'
              }`}
            >
              <Sparkles size={14} className="text-amber-500" />
              <span>{t.nav_find_benefits}</span>
            </button>

            <button
              id="nav-services-btn"
              onClick={() => onTabChange('services')}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                activeTab === 'services'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-gray-600 hover:text-emerald-800 hover:bg-white'
              }`}
            >
              {t.nav_services}
            </button>

            <button
              id="nav-track-btn"
              onClick={() => onTabChange('track')}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                activeTab === 'track'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-gray-600 hover:text-emerald-800 hover:bg-white'
              }`}
            >
              {t.nav_track}
            </button>

            <button
              id="nav-centers-btn"
              onClick={() => onTabChange('centers')}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1 ${
                activeTab === 'centers'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-gray-600 hover:text-emerald-800 hover:bg-white'
              }`}
            >
              <MapPin size={14} />
              <span>{t.nav_centers}</span>
            </button>

            <button
              id="nav-leaders-btn"
              onClick={() => onTabChange('leaders')}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
                activeTab === 'leaders'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-gray-600 hover:text-emerald-800 hover:bg-white'
              }`}
            >
              <span>🏛️</span>
              <span>{t.nav_leaders}</span>
            </button>

            <button
              id="nav-help-btn"
              onClick={() => onTabChange('help')}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1 ${
                activeTab === 'help'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-gray-600 hover:text-emerald-800 hover:bg-white'
              }`}
            >
              <HelpCircle size={14} />
              <span>{t.nav_help}</span>
            </button>

            <button
              id="nav-dashboard-btn"
              onClick={() => onTabChange('dashboard')}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
                activeTab === 'dashboard'
                  ? 'bg-gray-900 text-white font-bold'
                  : 'text-gray-700 hover:bg-white border border-gray-200'
              }`}
            >
              <User size={14} />
              <span>{t.nav_dashboard}</span>
            </button>
          </nav>

          {/* Mobile menu hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-white"
              aria-label="Open navigation menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer-menu"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg"
        >
          <button
            onClick={() => {
              onTabChange('home');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold flex items-center gap-2 ${
              activeTab === 'home' ? 'bg-emerald-100 text-emerald-900 font-bold' : 'text-slate-700'
            }`}
          >
            <span>🏠</span>
            <span>{t.nav_home}</span>
          </button>

          <button
            onClick={() => {
              onTabChange('find_benefits');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold flex items-center gap-2 ${
              activeTab === 'find_benefits'
                ? 'bg-emerald-600 text-white font-bold'
                : 'bg-emerald-50 text-emerald-900'
            }`}
          >
            <span>🌟</span>
            <span>{t.nav_find_benefits}</span>
          </button>

          <button
            onClick={() => {
              onTabChange('services');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold flex items-center gap-2 ${
              activeTab === 'services' ? 'bg-emerald-100 text-emerald-900' : 'text-slate-700'
            }`}
          >
            <span>📄</span>
            <span>{t.nav_services}</span>
          </button>

          <button
            onClick={() => {
              onTabChange('track');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold flex items-center gap-2 ${
              activeTab === 'track' ? 'bg-emerald-100 text-emerald-900' : 'text-slate-700'
            }`}
          >
            <span>🔍</span>
            <span>{t.nav_track}</span>
          </button>

          <button
            onClick={() => {
              onTabChange('centers');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold flex items-center gap-2 ${
              activeTab === 'centers' ? 'bg-emerald-100 text-emerald-900' : 'text-slate-700'
            }`}
          >
            <MapPin size={18} />
            <span>{t.nav_centers}</span>
          </button>

          <button
            onClick={() => {
              onTabChange('help');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold flex items-center gap-2 ${
              activeTab === 'help' ? 'bg-emerald-100 text-emerald-900' : 'text-slate-700'
            }`}
          >
            <HelpCircle size={18} />
            <span>{t.nav_help}</span>
          </button>

          <button
            onClick={() => {
              onTabChange('dashboard');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold flex items-center gap-2 ${
              activeTab === 'dashboard' ? 'bg-slate-900 text-white' : 'text-slate-700'
            }`}
          >
            <User size={18} />
            <span>{t.nav_dashboard}</span>
          </button>

          <div className="pt-2 border-t border-slate-200 flex justify-between items-center">
            <button
              onClick={onOpenWelcomeVoice}
              className="text-xs text-emerald-700 font-semibold flex items-center gap-1 py-1"
            >
              <Volume2 size={14} />
              <span>{t.replay_welcome}</span>
            </button>
            <button
              onClick={onOpenAccessibilityModal}
              className="text-xs text-slate-600 font-semibold flex items-center gap-1 py-1"
            >
              <Sliders size={14} />
              <span>{t.text_size} & Mode</span>
            </button>
          </div>
        </div>
      )}

      {/* Senior Mode Active Warning Bar */}
      {accessibility.seniorMode && (
        <div
          id="senior-mode-banner"
          className="bg-amber-100 border-b border-amber-300 px-4 py-2 text-amber-950 font-bold text-sm sm:text-base flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2">
            <span className="text-xl">👴</span>
            <span>{t.senior_mode_active_banner}</span>
          </div>
          <button
            onClick={toggleSeniorMode}
            className="text-xs bg-amber-900 text-amber-100 px-3 py-1 rounded-lg hover:bg-amber-950"
          >
            {t.back_to_normal_mode}
          </button>
        </div>
      )}
    </header>
  );
};
