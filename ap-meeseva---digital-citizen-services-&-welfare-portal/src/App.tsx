import React, { useState, useEffect } from 'react';
import {
  SupportedLanguage,
  AccessibilitySettings,
  ServiceOrScheme,
  ApplicationRecord,
} from './types';
import { TRANSLATIONS } from './data/translations';
import { SCHEMES_AND_SERVICES } from './data/schemesAndServices';
import { MEESEVA_CENTERS, INITIAL_APPLICATIONS } from './data/meesevaCenters';
import { speech } from './utils/speech';

// Components
import { Header } from './components/Header';
import { WelcomeVoiceModal } from './components/WelcomeVoiceModal';
import { AccessibilityToolbar } from './components/AccessibilityToolbar';
import { HeroVoiceSearch } from './components/HeroVoiceSearch';
import { FindBenefitsWizard } from './components/FindBenefitsWizard';
import { SeniorModeView } from './components/SeniorModeView';
import { ServicesExplorer } from './components/ServicesExplorer';
import { ApplicationTracker } from './components/ApplicationTracker';
import { CenterFinder } from './components/CenterFinder';
import { HelpCenter } from './components/HelpCenter';
import { MyDashboard } from './components/MyDashboard';
import { SchemeDetailModal } from './components/SchemeDetailModal';
import { ApplicationWizard } from './components/ApplicationWizard';
import { DemoJourneyBanner } from './components/DemoJourneyBanner';
import { LiveCursorAssistant } from './components/LiveCursorAssistant';
import { APLeadershipSection } from './components/APLeadershipSection';
import { APGovEmblem, MeeSevaOfficialLogo } from './components/OfficialLogos';

import {
  Volume2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  MapPin,
  HelpCircle,
  Clock,
  IndianRupee,
  Building,
  Phone,
  FileText,
  User,
  Heart,
  Globe,
} from 'lucide-react';

export default function App() {
  // Primary Language & Accessibility State
  const [currentLang, setCurrentLang] = useState<SupportedLanguage>('te');
  const [accessibility, setAccessibility] = useState<AccessibilitySettings>({
    seniorMode: false,
    simpleLanguageMode: true,
    textSize: 'base',
    highContrast: false,
    voiceGuidance: true,
    speechRate: 0.95,
    liveCursor: false,
    liveCursorDelay: 3.5,
    liveCursorSectionTimeout: 60,
    liveCursorVoiceTrigger: true,
    liveCursorSpeakLabel: true,
  });

  // Navigation & View State
  const [activeTab, setActiveTab] = useState<string>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [applications, setApplications] = useState<ApplicationRecord[]>(INITIAL_APPLICATIONS);

  // Modals & Sub-flows
  const [welcomeModalOpen, setWelcomeModalOpen] = useState<boolean>(true);
  const [accessibilityModalOpen, setAccessibilityModalOpen] = useState<boolean>(false);
  const [selectedSchemeForModal, setSelectedSchemeForModal] = useState<ServiceOrScheme | null>(null);
  const [applyingScheme, setApplyingScheme] = useState<ServiceOrScheme | null>(null);
  const [trackerInitialAppId, setTrackerInitialAppId] = useState<string>('AP-INC-2026-90412');

  const t = TRANSLATIONS[currentLang];

  // Configure text size dynamically on root container
  const textSizeClass =
    accessibility.textSize === 'sm'
      ? 'text-sm'
      : accessibility.textSize === 'lg'
      ? 'text-lg'
      : accessibility.textSize === 'xl'
      ? 'text-xl'
      : 'text-base';

  const updateAccessibility = (newSettings: Partial<AccessibilitySettings>) => {
    setAccessibility((prev) => ({ ...prev, ...newSettings }));
  };

  // Launch the Senior Farmer Guided Demo Journey
  const handleLaunchFarmerDemo = () => {
    setCurrentLang('te');
    updateAccessibility({ seniorMode: true, voiceGuidance: true });
    setActiveTab('home');

    speech.speak(
      'రైతు డెమో అనుభవం ప్రారంభించబడింది. ఆంధ్రప్రదేశ్ ప్రభుత్వం ద్వారా రైతు భరోసా పథకం మరియు వ్యవసాయ సహాయాలు ఇక్కడ సులభంగా అందుబాటులో ఉన్నాయి.',
      'te'
    );
  };

  const handleApplyForScheme = (scheme: ServiceOrScheme) => {
    setApplyingScheme(scheme);
  };

  const handleApplicationSuccess = (newApp: ApplicationRecord) => {
    setApplications((prev) => [newApp, ...prev]);
  };

  const handleTrackApplicationFromWizard = (appId: string) => {
    setApplyingScheme(null);
    setTrackerInitialAppId(appId);
    setActiveTab('track');
  };

  return (
    <div
      id="ap-meeseva-app-root"
      className={`min-h-screen transition-colors ${textSizeClass} ${
        accessibility.highContrast
          ? 'bg-black text-yellow-300'
          : 'bg-[#F7F9FC] text-[#1A202C] font-sans'
      }`}
    >
      {/* 1-Click Interactive Guided Demo Journey Banner */}
      <DemoJourneyBanner
        currentLang={currentLang}
        onLaunchDemoJourney={handleLaunchFarmerDemo}
      />

      {/* Main Global Header */}
      <Header
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        accessibility={accessibility}
        onAccessibilityChange={updateAccessibility}
        activeTab={activeTab}
        onTabChange={(tab) => {
          setApplyingScheme(null);
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAccessibilityModal={() => setAccessibilityModalOpen(true)}
        onOpenWelcomeVoice={() => setWelcomeModalOpen(true)}
      />

      {/* Welcome & Voice Selection Modal (Shown on first visit or via replay) */}
      <WelcomeVoiceModal
        isOpen={welcomeModalOpen}
        onClose={() => setWelcomeModalOpen(false)}
        currentLang={currentLang}
        onSelectLanguage={(lang) => setCurrentLang(lang)}
        voiceEnabled={accessibility.voiceGuidance}
        onToggleVoice={(enabled) => updateAccessibility({ voiceGuidance: enabled })}
      />

      {/* Accessibility Toolbar Modal */}
      <AccessibilityToolbar
        isOpen={accessibilityModalOpen}
        onClose={() => setAccessibilityModalOpen(false)}
        currentLang={currentLang}
        accessibility={accessibility}
        onChange={updateAccessibility}
      />

      {/* Autonomous Live Assistive Cursor & Voice Trigger System */}
      <LiveCursorAssistant
        enabled={accessibility.liveCursor}
        onToggle={(enabled) => updateAccessibility({ liveCursor: enabled })}
        currentLang={currentLang}
        accessibility={accessibility}
        onUpdateAccessibility={updateAccessibility}
        activeTab={activeTab}
      />

      {/* Active Application Wizard Overlay if applying */}
      {applyingScheme && (
        <main className="py-6">
          <ApplicationWizard
            scheme={applyingScheme}
            currentLang={currentLang}
            onCancel={() => setApplyingScheme(null)}
            onSuccess={handleApplicationSuccess}
            onTrackApp={handleTrackApplicationFromWizard}
            voiceEnabled={accessibility.voiceGuidance}
          />
        </main>
      )}

      {/* Main Screen Views (when not in application wizard) */}
      {!applyingScheme && (
        <main>
          {/* Senior Mode Dedicated Screen View */}
          {accessibility.seniorMode ? (
            <SeniorModeView
              currentLang={currentLang}
              onSelectScheme={(scheme) => setSelectedSchemeForModal(scheme)}
              onTrackApplication={() => setActiveTab('track')}
              onFindCenters={() => setActiveTab('centers')}
              onOpenHelp={() => setActiveTab('help')}
              onExitSeniorMode={() => updateAccessibility({ seniorMode: false })}
              voiceEnabled={accessibility.voiceGuidance}
            />
          ) : (
            <>
              {/* TAB 1: HOME VIEW */}
              {activeTab === 'home' && (
                <div className="space-y-12">
                  {/* Hero Voice Search */}
                  <HeroVoiceSearch
                    currentLang={currentLang}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    onSelectService={(srvId) => {
                      const found = SCHEMES_AND_SERVICES.find((s) => s.id === srvId);
                      if (found) setSelectedSchemeForModal(found);
                    }}
                    onStartFindBenefits={() => setActiveTab('find_benefits')}
                    onTrackApplication={() => setActiveTab('track')}
                    onFindCenters={() => setActiveTab('centers')}
                    voiceEnabled={accessibility.voiceGuidance}
                  />

                  {/* Core Citizen Categories Section */}
                  <section className="max-w-7xl mx-auto px-4 sm:px-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">
                          {t.categories_title} / విభాగాల వారీగా
                        </h3>
                        <p className="text-xs text-gray-500 font-medium mt-0.5">
                          {t.categories_subtitle}
                        </p>
                      </div>

                      <button
                        onClick={() => setActiveTab('services')}
                        className="text-emerald-700 font-bold text-sm uppercase tracking-wider underline hover:text-emerald-900"
                      >
                        View All Categories
                      </button>
                    </div>

                    {/* Category Cards in Geometric Balance Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-4">
                      {[
                        { icon: '🌾', label: 'Farmer', sub: 'రైతు', id: 'agriculture' },
                        { icon: '🎓', label: 'Education', sub: 'చదువు', id: 'education' },
                        { icon: '👩', label: 'Women', sub: 'మహిళలు', id: 'women_child' },
                        { icon: '👴', label: 'Senior Citizen', sub: 'వృద్ధులు', id: 'senior_citizen' },
                        { icon: '🏥', label: 'Health', sub: 'ఆరోగ్యం', id: 'health' },
                        { icon: '💰', label: 'Finance', sub: 'ఆర్థిక సహాయం', id: 'financial' },
                        { icon: '📄', label: 'Certificates', sub: 'ధ్రువీకరణ', id: 'certificates' },
                        { icon: '🏠', label: 'Housing', sub: 'గృహ నిర్మాణం', id: 'housing' },
                      ].map((cat) => (
                        <div
                          key={cat.id}
                          onClick={() => setActiveTab('services')}
                          className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs text-center hover:shadow-md hover:border-emerald-500 transition-all cursor-pointer flex flex-col items-center justify-center gap-1 group select-none active:scale-95"
                        >
                          <div className="text-3xl mb-1 group-hover:scale-110 transition-transform">
                            {cat.icon}
                          </div>
                          <p className="font-bold text-sm text-gray-900 leading-tight">
                            {cat.label}
                          </p>
                          <p className="text-[10px] text-gray-500 font-bold">
                            {cat.sub}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Popular AP Welfare Schemes Section */}
                  <section id="section-welfare-schemes" data-section="schemes" className="max-w-7xl mx-auto px-4 sm:px-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                      <div>
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 font-bold text-xs mb-1 border border-emerald-200">
                          <Sparkles size={14} className="text-amber-500" />
                          <span>Flagship AP Government Welfare</span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
                          {t.popular_schemes_title}
                        </h2>
                      </div>

                      <button
                        onClick={() => setActiveTab('find_benefits')}
                        className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm shadow-xs flex items-center gap-1.5"
                      >
                        <Sparkles size={15} />
                        <span>{t.nav_find_benefits}</span>
                      </button>
                    </div>

                    {/* Featured Schemes Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {SCHEMES_AND_SERVICES.slice(0, 6).map((scheme) => (
                        <div
                          key={scheme.id}
                          className="bg-white rounded-3xl p-6 shadow-md border-2 border-gray-100 hover:border-emerald-500 transition-all flex flex-col justify-between gap-4"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 font-bold text-xs border border-emerald-200">
                                {scheme.badge?.[currentLang] || (scheme.isScheme ? 'Welfare Scheme' : 'Service')}
                              </span>
                              <button
                                onClick={() =>
                                  speech.speak(
                                    `${scheme.name[currentLang]}. ${scheme.simpleExplanation[currentLang]}`,
                                    currentLang
                                  )
                                }
                                className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800"
                                title={t.listen_btn}
                              >
                                <Volume2 size={16} />
                              </button>
                            </div>

                            <h3
                              onClick={() => setSelectedSchemeForModal(scheme)}
                              className="text-xl font-black text-gray-900 hover:text-emerald-800 cursor-pointer tracking-tight"
                            >
                              {scheme.name[currentLang]}
                            </h3>

                            {scheme.benefitAmount && (
                              <div className="mt-2.5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 font-bold text-xs sm:text-sm flex items-center gap-2">
                                <Sparkles size={16} className="text-amber-500 shrink-0" />
                                <span>{scheme.benefitAmount[currentLang]}</span>
                              </div>
                            )}

                            <p className="text-xs sm:text-sm text-gray-600 font-medium mt-2 leading-relaxed line-clamp-3">
                              {scheme.simpleExplanation[currentLang]}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-3 border-t border-gray-100">
                            <button
                              onClick={() => setSelectedSchemeForModal(scheme)}
                              className="px-4 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold text-xs"
                            >
                              {t.learn_more}
                            </button>

                            <button
                              onClick={() => handleApplyForScheme(scheme)}
                              className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-xs flex items-center gap-1 active:scale-95"
                            >
                              <span>{t.apply_now}</span>
                              <ArrowRight size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* AP Government Leadership & Representatives Section (CM Nara Chandrababu Naidu, Dy CM, MLAs/MPs) */}
                  <div className="max-w-7xl mx-auto px-4 sm:px-8">
                    <APLeadershipSection
                      currentLang={currentLang}
                      voiceEnabled={accessibility.voiceGuidance}
                    />
                  </div>

                  {/* 3 Value Pillars for Inclusive AP */}
                  <section className="bg-emerald-900 text-white py-12 px-4 rounded-3xl max-w-7xl mx-auto shadow-xl">
                    <div className="text-center max-w-2xl mx-auto mb-8">
                      <h3 className="text-2xl sm:text-3xl font-black">
                        {currentLang === 'te'
                          ? 'ప్రతి పౌరుడికి అందుబాటులో ఉండే ప్రజా ప్రభుత్వం'
                          : 'Citizen-Centric Digital Governance for Andhra Pradesh'}
                      </h3>
                      <p className="text-xs sm:text-sm text-emerald-200 mt-1">
                        {currentLang === 'te'
                          ? 'భాష, వయస్సు లేదా పరిజ్ఞానంతో సంబంధం లేకుండా ప్రభుత్వ సేవలను అందరికీ చేరువ చేయడమే మా లక్ష్యం.'
                          : 'Transforming public service delivery with voice assistance, simplicity, and inclusion.'}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="p-6 rounded-2xl bg-emerald-950/60 border border-emerald-700/60 space-y-2">
                        <div className="w-12 h-12 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center text-2xl font-bold">
                          🔊
                        </div>
                        <h4 className="text-lg font-black">
                          {currentLang === 'te' ? 'వాయిస్-ఫస్ట్ సహాయం' : 'Voice-First Assistance'}
                        </h4>
                        <p className="text-xs sm:text-sm text-emerald-100 font-medium leading-relaxed">
                          {currentLang === 'te'
                            ? 'టైప్ చేయలేని గ్రామీణ పౌరులు మైక్రోఫోన్‌లో మాట్లాడి సేవలను కనుగొనవచ్చు మరియు ప్రతి వివరాలు వినవచ్చు.'
                            : 'Speak in Telugu, English or Hindi to discover schemes and listen to plain audio explanations.'}
                        </p>
                      </div>

                      <div className="p-6 rounded-2xl bg-emerald-950/60 border border-emerald-700/60 space-y-2">
                        <div className="w-12 h-12 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center text-2xl font-bold">
                          👴
                        </div>
                        <h4 className="text-lg font-black">
                          {currentLang === 'te' ? 'వయోవృద్ధుల మోడ్' : 'Senior Friendly Mode'}
                        </h4>
                        <p className="text-xs sm:text-sm text-emerald-100 font-medium leading-relaxed">
                          {currentLang === 'te'
                            ? 'పెద్ద అక్షరాలు, స్పష్టమైన రంగులు మరియు సులభమైన బటన్లతో వృద్ధాప్య పింఛను మరియు వైద్య సేవలు.'
                            : 'High-contrast, large touch cards with zero jargon for senior citizens.'}
                        </p>
                      </div>

                      <div className="p-6 rounded-2xl bg-emerald-950/60 border border-emerald-700/60 space-y-2">
                        <div className="w-12 h-12 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center text-2xl font-bold">
                          ⏱️
                        </div>
                        <h4 className="text-lg font-black">
                          {currentLang === 'te' ? '5 దశల లైవ్ ట్రాకింగ్' : 'Transparent 5-Stage Tracking'}
                        </h4>
                        <p className="text-xs sm:text-sm text-emerald-100 font-medium leading-relaxed">
                          {currentLang === 'te'
                            ? 'దరఖాస్తు ఎక్కడ ఉందో, ఏ అధికారి వద్ద ఉందో లైవ్ ప్రోగ్రెస్‌తో తెలుసుకోండి మరియు సర్టిఫికెట్ డౌన్‌లోడ్ చేసుకోండి.'
                            : 'Real-time visibility into field verification, Tahsildar approval, and digital certificate issue.'}
                        </p>
                      </div>
                    </div>
                  </section>
                </div>
              )}

              {/* TAB 2: FIND BENEFITS FOR ME WIZARD */}
              {activeTab === 'find_benefits' && (
                <FindBenefitsWizard
                  currentLang={currentLang}
                  onApplyForScheme={handleApplyForScheme}
                  onViewSchemeDetails={(scheme) => setSelectedSchemeForModal(scheme)}
                  voiceEnabled={accessibility.voiceGuidance}
                />
              )}

              {/* TAB 3: SERVICES DIRECTORY */}
              {activeTab === 'services' && (
                <ServicesExplorer
                  currentLang={currentLang}
                  onSelectScheme={(scheme) => setSelectedSchemeForModal(scheme)}
                  onApplyScheme={handleApplyForScheme}
                  voiceEnabled={accessibility.voiceGuidance}
                />
              )}

              {/* TAB 4: APPLICATION TRACKER */}
              {activeTab === 'track' && (
                <ApplicationTracker
                  currentLang={currentLang}
                  applications={applications}
                  initialAppId={trackerInitialAppId}
                  onFileGrievance={(appId) => setActiveTab('help')}
                  voiceEnabled={accessibility.voiceGuidance}
                />
              )}

              {/* TAB 5: MEESEVA CENTERS FINDER */}
              {activeTab === 'centers' && (
                <CenterFinder
                  currentLang={currentLang}
                  voiceEnabled={accessibility.voiceGuidance}
                />
              )}

              {/* TAB: AP LEADERSHIP & MLAS/MPS */}
              {activeTab === 'leaders' && (
                <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
                  <APLeadershipSection
                    currentLang={currentLang}
                    voiceEnabled={accessibility.voiceGuidance}
                  />
                </div>
              )}

              {/* TAB 6: HELP & GRIEVANCE */}
              {activeTab === 'help' && (
                <HelpCenter
                  currentLang={currentLang}
                  voiceEnabled={accessibility.voiceGuidance}
                  onNavigateToWizard={() => setActiveTab('find_benefits')}
                />
              )}

              {/* TAB 7: CITIZEN DASHBOARD */}
              {activeTab === 'dashboard' && (
                <MyDashboard
                  currentLang={currentLang}
                  applications={applications}
                  onTrackApp={(appId) => {
                    setTrackerInitialAppId(appId);
                    setActiveTab('track');
                  }}
                  onFindBenefits={() => setActiveTab('find_benefits')}
                />
              )}
            </>
          )}
        </main>
      )}

      {/* Scheme Detail Modal */}
      <SchemeDetailModal
        scheme={selectedSchemeForModal}
        isOpen={!!selectedSchemeForModal}
        onClose={() => setSelectedSchemeForModal(null)}
        currentLang={currentLang}
        onApply={handleApplyForScheme}
        voiceEnabled={accessibility.voiceGuidance}
      />

      {/* Global Footer in Geometric Balance Style */}
      <footer
        id="ap-meeseva-global-footer"
        className={`mt-16 border-t ${
          accessibility.highContrast
            ? 'bg-black text-yellow-300 border-yellow-500'
            : 'bg-white text-gray-700 border-gray-200'
        }`}
      >
        {/* Upper Geometric Quick-Action Footer Bar */}
        <div className="border-b border-gray-100 px-4 sm:px-8 py-4">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-6 sm:gap-8 text-xs sm:text-sm font-bold text-gray-500">
              <button
                onClick={() => setActiveTab('help')}
                className="hover:text-emerald-700 transition-colors uppercase"
              >
                HELP CENTER (సహాయం)
              </button>
              <button
                onClick={() => setActiveTab('help')}
                className="hover:text-emerald-700 transition-colors uppercase"
              >
                GRIEVANCE (ఫిర్యాదు - 1902)
              </button>
              <button
                onClick={() => setActiveTab('help')}
                className="hover:text-emerald-700 transition-colors uppercase"
              >
                FAQ & GUIDE
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* System status pill */}
              <div className="flex items-center gap-2.5 bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-1.5 shadow-2xs">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-gray-700">
                  System Status: Operational (అందుబాటులో ఉంది)
                </span>
              </div>

              {/* Senior Mode Toggle */}
              <button
                onClick={() =>
                  setAccessibility((prev) => ({
                    ...prev,
                    seniorCitizenMode: !prev.seniorCitizenMode,
                    largeText: !prev.seniorCitizenMode ? true : prev.largeText,
                    voiceGuidance: !prev.seniorCitizenMode ? true : prev.voiceGuidance,
                  }))
                }
                className={`px-4 py-1.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-2xs ${
                  accessibility.seniorCitizenMode
                    ? 'bg-emerald-700 text-white ring-2 ring-emerald-400'
                    : 'bg-gray-900 hover:bg-black text-white'
                }`}
              >
                <span>👴</span>
                <span>Senior Mode: {accessibility.seniorCitizenMode ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Footer Details */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
          {/* Brand Info */}
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-3.5">
              <MeeSevaOfficialLogo height={52} showTagline={false} />
              <div>
                <div className="flex items-center gap-1.5 leading-none">
                  <span className="text-xl font-black text-emerald-800 tracking-tight font-sans">
                    మీ సేవ
                  </span>
                  <span className="text-xl font-black text-gray-900 tracking-tight uppercase">
                    <span className="text-emerald-700">mee</span>
                    <span className="text-orange-600">seva</span>
                  </span>
                </div>
                <div className="text-xs text-gray-500 font-bold uppercase tracking-wider mt-1">
                  <span className="text-emerald-800 font-bold">ఆంధ్రప్రదేశ్ ప్రభుత్వం</span> • <span className="text-orange-600 font-bold">సులభంగా, వేగంగా</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500 max-w-md leading-relaxed">
              {currentLang === 'te'
                ? 'ఆంధ్రప్రదేశ్ మీ సేవ పోర్టల్ — రాష్ట్ర ప్రజలందరికీ ప్రభుత్వ సంక్షేమ పథకాలు, సర్టిఫికెట్లు మరియు పౌర సేవలను సులభంగా అందించడానికి రూపొందించబడింది.'
                : 'MeeSeva is the official citizen portal of the Government of Andhra Pradesh for transparent, voice-assisted delivery of citizen services and welfare schemes.'}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <h4 className="font-bold text-gray-900 uppercase text-xs tracking-wider">
              {currentLang === 'te' ? 'ముఖ్యమైన లింకులు' : 'Quick Navigation'}
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-gray-600">
              <li>
                <button onClick={() => setActiveTab('find_benefits')} className="hover:text-emerald-700">
                  🌟 {t.nav_find_benefits}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('services')} className="hover:text-emerald-700">
                  📄 {t.nav_services}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('track')} className="hover:text-emerald-700">
                  🔍 {t.nav_track}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('centers')} className="hover:text-emerald-700">
                  📍 {t.nav_centers}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('help')} className="hover:text-emerald-700">
                  🆘 {t.nav_help} & Spandana
                </button>
              </li>
            </ul>
          </div>

          {/* Citizen Helplines */}
          <div className="space-y-2">
            <h4 className="font-bold text-gray-900 uppercase text-xs tracking-wider">
              {currentLang === 'te' ? 'ప్రజా సహాయ నంబర్లు' : '24x7 Helplines'}
            </h4>
            <div className="space-y-1.5 text-xs text-gray-600 font-medium">
              <p>
                Spandana Grievance: <strong className="text-emerald-700 font-bold">1902</strong>
              </p>
              <p>
                Aarogyasri Health: <strong className="text-emerald-700 font-bold">104</strong>
              </p>
              <p>
                Farmer RBK Helpline: <strong className="text-emerald-700 font-bold">1905</strong>
              </p>
              <p>
                MeeSeva Technical: <strong className="text-emerald-700 font-bold">0866-2452200</strong>
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 border-t border-gray-100 text-xs text-gray-400 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 Government of Andhra Pradesh. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button onClick={() => setWelcomeModalOpen(true)} className="hover:text-emerald-700 font-medium">
              🔊 {t.replay_welcome}
            </button>
            <button onClick={() => setAccessibilityModalOpen(true)} className="hover:text-emerald-700 font-medium">
              ♿ Accessibility
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
