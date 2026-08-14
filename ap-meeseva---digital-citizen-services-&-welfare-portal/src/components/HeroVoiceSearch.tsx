import React, { useState, useEffect } from 'react';
import {
  Search,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  ArrowRight,
  Loader2,
  X,
  RotateCcw,
  Square,
  CheckCircle2,
} from 'lucide-react';
import { SupportedLanguage } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { speech } from '../utils/speech';
import { APGovEmblem, MeeSevaOfficialLogo } from './OfficialLogos';

interface HeroVoiceSearchProps {
  currentLang: SupportedLanguage;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectService: (serviceId: string) => void;
  onStartFindBenefits: () => void;
  onTrackApplication?: () => void;
  onFindCenters?: () => void;
  voiceEnabled: boolean;
}

export const HeroVoiceSearch: React.FC<HeroVoiceSearchProps> = ({
  currentLang,
  searchQuery,
  onSearchChange,
  onSelectService,
  onStartFindBenefits,
  onTrackApplication,
  onFindCenters,
  voiceEnabled,
}) => {
  const t = TRANSLATIONS[currentLang];
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiIntentResult, setAiIntentResult] = useState<any | null>(null);
  const [lastSpokenInput, setLastSpokenInput] = useState<string>('');
  const [lastVoiceResponse, setLastVoiceResponse] = useState<string>('');

  useEffect(() => {
    const unsub = speech.addSpeakingListener((speaking) => {
      setIsSpeaking(speaking);
    });
    return () => unsub();
  }, []);

  // Quick Voice Suggestion queries in all 3 languages
  const voiceSuggestions = [
    {
      label: currentLang === 'te' ? 'నాకు రైతులకు వచ్చే పథకాలు కావాలి' : currentLang === 'hi' ? 'मुझे किसानों के लिए योजनाएं चाहिए' : 'Show me farmer schemes',
      query: currentLang === 'te' ? 'రైతు పథకాలు రైతు భరోసా' : currentLang === 'hi' ? 'किसान योजना रैतु भरोसा' : 'farmer welfare schemes',
      serviceId: 'rythu_bharosa',
    },
    {
      label: currentLang === 'te' ? 'ఆదాయ ధ్రువీకరణ పత్రం దరఖాస్తు' : currentLang === 'hi' ? 'आय प्रमाण पत्र आवेदन' : 'Apply for income certificate',
      query: currentLang === 'te' ? 'ఆదాయ ధ్రువీకరణ పత్రం' : currentLang === 'hi' ? 'आय प्रमाण पत्र' : 'income certificate',
      serviceId: 'income_certificate',
    },
    {
      label: currentLang === 'te' ? 'వృద్ధాప్య పింఛను కావాలి' : currentLang === 'hi' ? 'वृद्धावस्था पेंशन चाहिए' : 'Old age pension application',
      query: currentLang === 'te' ? 'పింఛను కానుక' : currentLang === 'hi' ? 'पेंशन कानुका' : 'pension kanuka',
      serviceId: 'pension_kanuka',
    },
    {
      label: currentLang === 'te' ? 'ఉచిత వైద్యం ఆరోగ్యశ్రీ' : currentLang === 'hi' ? 'मुफ्त इलाज आरोग्यश्री' : 'Free hospital Arogyasri card',
      query: currentLang === 'te' ? 'ఆరోగ్యశ్రీ హెల్త్ కార్డు' : currentLang === 'hi' ? 'आरोग्यश्री कार्ड' : 'arogyasri health card',
      serviceId: 'arogyasri',
    },
  ];

  const handleVoiceSearchToggle = () => {
    if (isListening) {
      speech.stopListening();
      setIsListening(false);
      return;
    }

    // If speaking, stop it
    if (isSpeaking) {
      speech.stop();
    }

    setVoiceError(null);
    setAiIntentResult(null);

    const started = speech.startListening(
      currentLang,
      (transcript, isFinal) => {
        onSearchChange(transcript);
        if (isFinal) {
          setIsListening(false);
          setLastSpokenInput(transcript);
          processAiIntent(transcript);
        }
      },
      (error) => {
        setVoiceError(error);
        setIsListening(false);
      },
      () => {
        setIsListening(false);
      }
    );

    if (started) {
      setIsListening(true);
    }
  };

  const processAiIntent = async (queryText: string) => {
    if (!queryText.trim()) return;
    setLastSpokenInput(queryText);
    setAiLoading(true);

    try {
      const res = await fetch('/api/ai/intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: queryText,
          language: currentLang,
        }),
      });
      const data = await res.json();
      setAiIntentResult(data);

      const spokenMsg =
        data.spokenResponse ||
        (currentLang === 'te'
          ? `మీరు ${queryText} గురించి అడిగారు. దీనికి సంబంధించిన వివరాలు కింద ఉన్నాయి.`
          : currentLang === 'hi'
          ? `आपने ${queryText} के बारे में पूछा। इससे संबंधित विवरण नीचे दिए गए हैं।`
          : `You asked for ${queryText}. Here are the matching details.`);

      setLastVoiceResponse(spokenMsg);

      if (voiceEnabled) {
        speech.speak(spokenMsg, currentLang);
      }
    } catch (err) {
      console.warn('AI intent query fallback:', err);
      const fallbackMsg =
        currentLang === 'te'
          ? `మీరు చెప్పినది: ${queryText}. మీ సేవ వివరాలు కింద చూడవచ్చు.`
          : currentLang === 'hi'
          ? `आपने कहा: ${queryText}। विवरण नीचे उपलब्ध हैं।`
          : `You said: ${queryText}. Matching services are displayed below.`;
      setLastVoiceResponse(fallbackMsg);
      if (voiceEnabled) {
        speech.speak(fallbackMsg, currentLang);
      }
    } finally {
      setAiLoading(false);
    }
  };

  const handleSuggestionClick = (sug: { query: string; serviceId: string; label: string }) => {
    onSearchChange(sug.query);
    setLastSpokenInput(sug.label);
    processAiIntent(sug.query);
  };

  const handleReplayVoice = () => {
    if (!lastVoiceResponse) {
      if (searchQuery) {
        processAiIntent(searchQuery);
      }
      return;
    }
    speech.speak(lastVoiceResponse, currentLang);
  };

  const handleStopVoice = () => {
    speech.stop();
  };

  return (
    <section
      id="hero-voice-search-section"
      className="relative overflow-hidden pt-8 pb-10 bg-[#F7F9FC] border-b border-gray-200"
    >
      <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
        {/* Welcome Greeting Headline */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-900 font-bold text-xs sm:text-sm mb-3 border border-emerald-200 shadow-2xs">
          <APGovEmblem size={22} />
          <span>
            {currentLang === 'te'
              ? 'ఆంధ్రప్రదేశ్ ప్రభుత్వం — అధికారిక మీ సేవ పోర్టల్'
              : currentLang === 'hi'
              ? 'आंध्र प्रदेश सरकार — आधिकारिक मीसेवा पोर्टल'
              : 'Government of Andhra Pradesh — Official MeeSeva Portal'}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
          {t.how_can_we_help}
        </h1>
        <p className="text-base sm:text-xl text-gray-600 font-medium mt-2 max-w-2xl mx-auto">
          {t.hero_subtitle}
        </p>

        {/* Main Voice & Text Search Bar with Geometric Balance Border */}
        <div className="mt-8 max-w-3xl mx-auto relative">
          <div
            className={`bg-white shadow-xl rounded-2xl flex items-center border-2 transition-all p-2 ${
              isListening
                ? 'border-red-500 ring-4 ring-red-500/20'
                : 'border-emerald-600 focus-within:ring-4 focus-within:ring-emerald-600/20'
            }`}
          >
            {/* Search Icon */}
            <div className="px-3 sm:px-4 text-2xl text-slate-400 select-none">
              🔍
            </div>

            {/* Input Field */}
            <input
              id="main-voice-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  processAiIntent(searchQuery);
                }
              }}
              placeholder={
                isListening
                  ? t.listening
                  : currentLang === 'te'
                  ? 'నేరుగా అడగండి (ఉదా: ఆదాయ ధృవీకరణ పత్రం) | Speak or type what you need...'
                  : currentLang === 'hi'
                  ? 'सीधे पूछें (उदा: आय प्रमाण पत्र) | Speak or type what you need...'
                  : 'Speak or type what you need (e.g. Income certificate)...'
              }
              className="flex-1 h-12 sm:h-14 text-base sm:text-lg font-medium text-gray-900 placeholder:text-gray-400 bg-transparent outline-none px-2"
              aria-label="Search AP Government services and welfare schemes"
            />

            {/* Clear button if text entered */}
            {searchQuery && (
              <button
                onClick={() => {
                  onSearchChange('');
                  setAiIntentResult(null);
                }}
                className="p-2 text-gray-400 hover:text-gray-600 mr-1 rounded-lg"
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}

            {/* Microphone Voice Button */}
            <button
              id="voice-mic-button"
              type="button"
              onClick={handleVoiceSearchToggle}
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center text-white transition-all shadow-md active:scale-95 shrink-0 ${
                isListening
                  ? 'bg-red-600 animate-pulse shadow-red-200'
                  : 'bg-emerald-600 hover:bg-emerald-700'
              }`}
              title={isListening ? t.stop_listening : t.speak_now}
              aria-label="Speak into microphone"
            >
              {isListening ? (
                <MicOff size={24} className="animate-bounce" />
              ) : (
                <span className="text-2xl">🎙️</span>
              )}
            </button>
          </div>

          <p className="mt-3 text-xs sm:text-sm text-gray-500 font-medium">
            Try: "I need a birth certificate" • "రైతు భరోసా సహాయం" • "Scholarships for children"
          </p>

          {/* Voice listening status indicator banner */}
          {isListening && (
            <div className="mt-3 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-900 font-bold text-sm flex items-center justify-center gap-2 animate-pulse">
              <span className="w-3 h-3 rounded-full bg-red-600 animate-ping" />
              <span>{t.listening} — {t.voice_search_prompt}</span>
            </div>
          )}

          {/* Voice error notice if any */}
          {voiceError && (
            <p className="text-xs text-rose-600 font-semibold mt-2 text-left px-2">
              ⚠️ {voiceError}
            </p>
          )}

          {/* AI Loading indicator */}
          {aiLoading && (
            <div className="mt-4 p-4 rounded-2xl bg-white border-2 border-emerald-300 shadow-md flex items-center justify-center gap-3 text-emerald-900 text-sm font-bold animate-pulse">
              <Loader2 size={20} className="animate-spin text-emerald-600" />
              <span>
                {currentLang === 'te'
                  ? `మీరు చెప్పిన "${lastSpokenInput || searchQuery}" విశ్లేషిస్తున్నాము... వాయిస్ సమాధానం వస్తుంది...`
                  : currentLang === 'hi'
                  ? `आपके द्वारा बोले गए "${lastSpokenInput || searchQuery}" को समझा जा रहा है...`
                  : `Processing your voice input "${lastSpokenInput || searchQuery}"... Voice response arriving...`}
              </span>
            </div>
          )}

          {/* Dedicated Voice Input & Voice Output Assistant Card */}
          {(aiIntentResult || lastSpokenInput) && !aiLoading && (
            <div
              id="voice-output-response-card"
              className="mt-5 p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-emerald-950 via-slate-900 to-emerald-900 text-white shadow-xl text-left border-2 border-emerald-500/40 relative overflow-hidden space-y-4 animate-fade-in"
            >
              {/* Header with State Emblem, Status, and Sound Waveform */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-800/80 pb-3">
                <div className="flex items-center gap-2.5">
                  <APGovEmblem size={28} variant="white" />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider font-bold text-amber-300">
                      {currentLang === 'te'
                        ? 'ఆంధ్రప్రదేశ్ మీ సేవ వాయిస్ సహాయకుడు'
                        : currentLang === 'hi'
                        ? 'आंध्र प्रदेश मीसेवा वॉयस सहायक'
                        : 'AP MeeSeva Interactive Voice Assistant'}
                    </div>
                    <div className="text-xs font-semibold text-emerald-200">
                      {isSpeaking ? (
                        <span className="flex items-center gap-1.5 text-amber-300 font-bold">
                          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                          {currentLang === 'te' ? '🔊 వాయిస్ సమాధానం వినిపిస్తోంది...' : '🔊 Speaking aloud now...'}
                        </span>
                      ) : (
                        <span>✓ {currentLang === 'te' ? 'వాయిస్ ఇన్పుట్ విజయవంతంగా నమోదైంది' : 'Voice output ready'}</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Animated Sound Waves */}
                <div className="flex items-center gap-1 bg-emerald-900/60 px-3 py-1.5 rounded-full border border-emerald-700/50">
                  <div className={`w-1 bg-amber-400 rounded-full transition-all duration-200 ${isSpeaking ? 'h-5 animate-pulse' : 'h-2 opacity-50'}`} />
                  <div className={`w-1 bg-emerald-300 rounded-full transition-all duration-200 ${isSpeaking ? 'h-7 animate-pulse delay-75' : 'h-3 opacity-50'}`} />
                  <div className={`w-1 bg-amber-300 rounded-full transition-all duration-200 ${isSpeaking ? 'h-4 animate-pulse delay-150' : 'h-1.5 opacity-50'}`} />
                  <div className={`w-1 bg-emerald-400 rounded-full transition-all duration-200 ${isSpeaking ? 'h-6 animate-pulse delay-100' : 'h-2.5 opacity-50'}`} />
                  <div className={`w-1 bg-amber-400 rounded-full transition-all duration-200 ${isSpeaking ? 'h-3 animate-pulse' : 'h-1 opacity-50'}`} />
                </div>
              </div>

              {/* SECTION 1: What the user gave as Voice Input */}
              {lastSpokenInput && (
                <div className="bg-white/10 rounded-2xl p-3 sm:p-4 border border-white/10 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold shrink-0 text-base shadow-sm">
                    🎙️
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-amber-300 uppercase tracking-wide">
                      {currentLang === 'te' ? 'మీరు చెప్పినది (Voice Input Given):' : currentLang === 'hi' ? 'आपने बोला (Voice Input):' : 'You Spoke (Voice Input Given):'}
                    </div>
                    <p className="text-base sm:text-lg font-black text-white mt-0.5 tracking-tight break-words">
                      "{lastSpokenInput}"
                    </p>
                  </div>
                </div>
              )}

              {/* SECTION 2: Voice Output and Answer Details */}
              <div className="bg-emerald-900/50 rounded-2xl p-3 sm:p-4 border border-emerald-700/60 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold shrink-0 text-base shadow-sm">
                  🔊
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-emerald-300 uppercase tracking-wide">
                    {currentLang === 'te' ? 'వాయిస్ సమాధానం (Voice Output Response):' : currentLang === 'hi' ? 'वॉयस उत्तर (Voice Output):' : 'Spoken Voice Output & Guidance:'}
                  </div>
                  <p className="text-sm sm:text-base font-medium text-emerald-50 mt-1 leading-relaxed">
                    {aiIntentResult?.explanation || aiIntentResult?.replyText || lastVoiceResponse}
                  </p>

                  {aiIntentResult?.eligibilityHint && (
                    <div className="text-xs text-amber-200 bg-black/20 p-2.5 rounded-xl border border-amber-500/20 mt-2 font-medium">
                      💡 {aiIntentResult.eligibilityHint}
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Action Controls: Replay Audio, Stop Audio, & Matched Services */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleReplayVoice}
                    className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
                  >
                    <Volume2 size={16} />
                    <span>{currentLang === 'te' ? '🔊 మళ్లీ వినండి (Repeat Voice)' : currentLang === 'hi' ? '🔊 दोबारा सुनें' : '🔊 Listen Again'}</span>
                  </button>

                  {isSpeaking && (
                    <button
                      type="button"
                      onClick={handleStopVoice}
                      className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm flex items-center gap-1 shadow-md active:scale-95"
                    >
                      <Square size={14} fill="currentColor" />
                      <span>{currentLang === 'te' ? 'ఆపండి' : 'Stop'}</span>
                    </button>
                  )}
                </div>

                {/* Quick matched service actions if available */}
                {aiIntentResult?.matchedSchemeIds && aiIntentResult.matchedSchemeIds.length > 0 && (
                  <div className="flex items-center gap-2 flex-wrap">
                    {aiIntentResult.matchedSchemeIds.slice(0, 2).map((schemeId: string) => (
                      <button
                        key={schemeId}
                        type="button"
                        onClick={() => onSelectService(schemeId)}
                        className="px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold flex items-center gap-1 border border-white/20 active:scale-95 transition-all"
                      >
                        <span>{currentLang === 'te' ? 'దరఖాస్తు తెరవండి' : 'Open Service'}</span>
                        <ArrowRight size={13} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Quick Voice Suggestions Chips */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-gray-500 font-bold hidden sm:inline">{t.quick_search_chips}</span>
            {voiceSuggestions.map((sug, idx) => (
              <button
                key={idx}
                onClick={() => handleSuggestionClick(sug)}
                className="px-3.5 py-1.5 rounded-full bg-white hover:bg-emerald-50 text-gray-700 hover:text-emerald-900 border border-gray-200 hover:border-emerald-400 font-semibold transition-all flex items-center gap-1.5 shadow-2xs"
              >
                <span>🎙️</span>
                <span>{sug.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 4-Column Geometric Balance Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
          {/* Flagship: Find Benefits for Me (Span 2) */}
          <div
            id="hero-find-benefits-btn"
            onClick={onStartFindBenefits}
            className="md:col-span-2 bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden group cursor-pointer border border-emerald-500/30 flex flex-col justify-between min-h-[200px] hover:shadow-xl transition-all"
          >
            <div className="relative z-10 space-y-2">
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                🌟 {t.act_find_benefits}
              </h3>
              <p className="text-emerald-100 text-sm sm:text-base font-medium opacity-95 max-w-md">
                {currentLang === 'te'
                  ? 'నాకు వచ్చే ప్రభుత్వ పథకాలు తెలుసుకోవాలి'
                  : currentLang === 'hi'
                  ? 'सरकारी योजनाएं और लाभ जानें'
                  : 'Discover matching state welfare schemes & subsidies'}
              </p>
            </div>

            <div className="relative z-10 mt-6">
              <span className="bg-white/20 hover:bg-white/30 text-white inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold backdrop-blur-md transition-all shadow-xs">
                <span>{currentLang === 'te' ? '5 సాధారణ ప్రశ్నలకు సమాధానం ఇవ్వండి' : 'Answer 5 simple questions'}</span>
                <span>→</span>
              </span>
            </div>

            {/* Official AP State Emblem Watermark */}
            <div className="absolute -right-8 -bottom-8 opacity-15 group-hover:scale-105 transition-transform pointer-events-none select-none">
              <APGovEmblem size={210} variant="white" />
            </div>
          </div>

          {/* Action 2: Track Your Application */}
          <div
            id="hero-track-app-card"
            onClick={onTrackApplication || (() => onSelectService('income_certificate'))}
            className="bg-white border-2 border-gray-100 rounded-3xl p-6 shadow-md hover:border-emerald-500 transition-all cursor-pointer flex flex-col items-center justify-center text-center gap-3 group"
          >
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-105 transition-transform shadow-2xs">
              📄
            </div>
            <h4 className="font-extrabold text-base sm:text-lg text-gray-900 leading-tight">
              Track Your Application
              <br />
              <span className="text-emerald-600 font-bold text-xs sm:text-sm">
                దరఖాస్తు స్థితి
              </span>
            </h4>
          </div>

          {/* Action 3: Find MeeSeva Center */}
          <div
            id="hero-find-center-card"
            onClick={onFindCenters || onStartFindBenefits}
            className="bg-white border-2 border-gray-100 rounded-3xl p-6 shadow-md hover:border-emerald-500 transition-all cursor-pointer flex flex-col items-center justify-center text-center gap-3 group"
          >
            <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-105 transition-transform shadow-2xs">
              📍
            </div>
            <h4 className="font-extrabold text-base sm:text-lg text-gray-900 leading-tight">
              Find MeeSeva Center
              <br />
              <span className="text-emerald-600 font-bold text-xs sm:text-sm">
                కేంద్రం వెతకండి
              </span>
            </h4>
          </div>
        </div>
      </div>
    </section>
  );
};
