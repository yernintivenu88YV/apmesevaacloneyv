import React from 'react';
import {
  X,
  Sliders,
  Eye,
  Type,
  Volume2,
  Check,
  RotateCcw,
  Sparkles,
  HelpCircle,
} from 'lucide-react';
import { SupportedLanguage, AccessibilitySettings, TextSize } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { speech } from '../utils/speech';

interface AccessibilityToolbarProps {
  isOpen: boolean;
  onClose: () => void;
  currentLang: SupportedLanguage;
  accessibility: AccessibilitySettings;
  onChange: (settings: Partial<AccessibilitySettings>) => void;
}

export const AccessibilityToolbar: React.FC<AccessibilityToolbarProps> = ({
  isOpen,
  onClose,
  currentLang,
  accessibility,
  onChange,
}) => {
  const t = TRANSLATIONS[currentLang];

  if (!isOpen) return null;

  const handleTextSizeChange = (size: TextSize) => {
    onChange({ textSize: size });
    if (accessibility.voiceGuidance) {
      const msg =
        currentLang === 'te'
          ? `అక్షరాల పరిమాణం ${size} కు మార్చబడింది.`
          : currentLang === 'hi'
          ? `अक्षर का आकार ${size} सेट किया गया है।`
          : `Text size updated to ${size}.`;
      speech.speak(msg, currentLang);
    }
  };

  const handleHighContrastToggle = () => {
    const next = !accessibility.highContrast;
    onChange({ highContrast: next });
  };

  const handleSpeechRateChange = (rate: number) => {
    onChange({ speechRate: rate });
    speech.speak(
      currentLang === 'te'
        ? 'వాయిస్ వేగం మార్చబడింది. ఆంధ్రప్రదేశ్ మీ సేవ పోర్టల్.'
        : currentLang === 'hi'
        ? 'आवाज़ की गति बदल दी गई है।'
        : 'Speech speed adjusted.',
      currentLang,
      rate
    );
  };

  const resetDefaults = () => {
    onChange({
      seniorMode: false,
      simpleLanguageMode: true,
      textSize: 'base',
      highContrast: false,
      voiceGuidance: true,
      speechRate: 0.95,
    });
  };

  return (
    <div
      id="accessibility-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="acc-modal-title"
    >
      <div
        id="accessibility-modal-content"
        className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 border border-slate-200 overflow-hidden relative"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2 text-slate-900">
            <Sliders size={22} className="text-emerald-700" />
            <h2 id="acc-modal-title" className="text-lg font-black tracking-tight">
              {currentLang === 'te'
                ? 'సహాయక సెట్టింగ్‌లు (Accessibility)'
                : currentLang === 'hi'
                ? 'सुगमता सेटिंग्स (Accessibility)'
                : 'Accessibility & Display Settings'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <div className="py-4 space-y-5 text-sm">
          {/* Text Size Selection */}
          <div>
            <label className="font-bold text-slate-800 flex items-center gap-2 mb-2">
              <Type size={16} className="text-emerald-700" />
              <span>{t.text_size} (Text Size)</span>
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(
                [
                  { size: 'sm', label: 'A-', desc: 'Small' },
                  { size: 'base', label: 'A', desc: 'Normal' },
                  { size: 'lg', label: 'A+', desc: 'Large' },
                  { size: 'xl', label: 'A++', desc: 'Extra' },
                ] as const
              ).map((item) => (
                <button
                  key={item.size}
                  onClick={() => handleTextSizeChange(item.size)}
                  className={`py-2 px-3 rounded-xl font-bold border-2 transition-all text-center flex flex-col items-center justify-center ${
                    accessibility.textSize === item.size
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <span className="text-base sm:text-lg">{item.label}</span>
                  <span className="text-[10px] text-slate-500">{item.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Smart Live Cursor Switch (Requested Feature) */}
          <div className="p-3.5 rounded-2xl bg-amber-500/10 border-2 border-amber-400 flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="font-black text-slate-900 flex items-center gap-1.5">
                  <span className="text-lg">🎯</span>
                  <span>{t.live_cursor || 'Smart Live Cursor'}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-black">
                    AUTO-SCAN
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  {t.live_cursor_desc ||
                    'Moves cursor sequentially through buttons. Say "Yes" / "Avunu" / "हाँ" to select.'}
                </p>
              </div>
              <button
                onClick={() => {
                  const next = !accessibility.liveCursor;
                  onChange({ liveCursor: next });
                  if (next && accessibility.voiceGuidance) {
                    const msg =
                      currentLang === 'te'
                        ? 'స్మార్ట్ లైవ్ కర్సర్ ఆన్ చేయబడింది. ఎంచుకోవడానికి అవును లేదా అవును అని చెప్పండి.'
                        : currentLang === 'hi'
                        ? 'स्मार्ट लाइव कर्सर चालू हो गया है। चयन के लिए हाँ बोलें।'
                        : 'Smart live cursor enabled. Say Yes or Avunu to select.';
                    speech.speak(msg, currentLang);
                  }
                }}
                className={`w-12 h-6 rounded-full transition-colors relative shrink-0 ${
                  accessibility.liveCursor ? 'bg-amber-600' : 'bg-slate-300'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${
                    accessibility.liveCursor ? 'left-6.5' : 'left-0.5'
                  }`}
                />
              </button>
            </div>

            {accessibility.liveCursor && (
              <div className="pt-2 border-t border-amber-300/40 space-y-2 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-slate-700">
                    {currentLang === 'te' ? 'విభాగం నిరీక్షణ సమయం (Section Timeout):' : 'Section Dwell Time:'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[
                      { val: 30, label: '30s' },
                      { val: 60, label: '60s (1 Min)' },
                      { val: 90, label: '90s' },
                    ].map((s) => (
                      <button
                        key={s.label}
                        onClick={() => onChange({ liveCursorSectionTimeout: s.val })}
                        className={`px-2.5 py-1 rounded-lg font-bold text-xs transition-all ${
                          (accessibility.liveCursorSectionTimeout || 60) === s.val
                            ? 'bg-amber-500 text-slate-950 shadow-xs'
                            : 'bg-white text-slate-700 border border-slate-200'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-slate-700">
                    {currentLang === 'te' ? 'అంశాల కర్సర్ వేగం (Item Step Delay):' : 'Inside Item Delay:'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[
                      { val: 2.0, label: '2s (Fast)' },
                      { val: 3.5, label: '3.5s' },
                      { val: 5.0, label: '5s (Slow)' },
                    ].map((s) => (
                      <button
                        key={s.label}
                        onClick={() => onChange({ liveCursorDelay: s.val })}
                        className={`px-2.5 py-1 rounded-lg font-bold text-xs transition-all ${
                          (accessibility.liveCursorDelay || 3.5) === s.val
                            ? 'bg-amber-500 text-slate-950 shadow-xs'
                            : 'bg-white text-slate-700 border border-slate-200'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Senior Mode Switch */}
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-3">
            <div>
              <div className="font-bold text-amber-950 flex items-center gap-1.5">
                <span>👴</span>
                <span>{t.senior_mode} (Senior-Friendly Mode)</span>
              </div>
              <p className="text-xs text-amber-800 mt-0.5">{t.senior_mode_desc}</p>
            </div>
            <button
              onClick={() => onChange({ seniorMode: !accessibility.seniorMode })}
              className={`w-12 h-6 rounded-full transition-colors relative ${
                accessibility.seniorMode ? 'bg-amber-600' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${
                  accessibility.seniorMode ? 'left-6.5' : 'left-0.5'
                }`}
              />
            </button>
          </div>

          {/* Simple Language Mode Switch */}
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3">
            <div>
              <div className="font-bold text-emerald-950 flex items-center gap-1.5">
                <span>😊</span>
                <span>{t.simple_lang_mode} (Simple Explanations)</span>
              </div>
              <p className="text-xs text-emerald-800 mt-0.5">
                {currentLang === 'te'
                  ? 'కష్టమైన ప్రభుత్వ పదాలకు బదులుగా వాడుక భాషలో సులభమైన వివరాలు.'
                  : currentLang === 'hi'
                  ? 'कठिन सरकारी शब्दों के स्थान पर आसान आम बोलचाल की भाषा।'
                  : 'Replaces complex bureaucratic jargon with everyday plain language.'}
              </p>
            </div>
            <button
              onClick={() =>
                onChange({ simpleLanguageMode: !accessibility.simpleLanguageMode })
              }
              className={`w-12 h-6 rounded-full transition-colors relative ${
                accessibility.simpleLanguageMode ? 'bg-emerald-600' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${
                  accessibility.simpleLanguageMode ? 'left-6.5' : 'left-0.5'
                }`}
              />
            </button>
          </div>

          {/* High Contrast Mode Switch */}
          <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2">
              <Eye size={18} className="text-slate-700" />
              <div>
                <div className="font-bold text-slate-800">{t.high_contrast}</div>
                <div className="text-xs text-slate-500">
                  {currentLang === 'te' ? 'చదవడానికి సులభమైన స్పష్టమైన రంగులు' : 'High contrast dark & yellow for vision clarity'}
                </div>
              </div>
            </div>
            <button
              onClick={handleHighContrastToggle}
              className={`w-12 h-6 rounded-full transition-colors relative ${
                accessibility.highContrast ? 'bg-slate-900' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${
                  accessibility.highContrast ? 'left-6.5' : 'left-0.5'
                }`}
              />
            </button>
          </div>

          {/* Voice Speed Controller */}
          <div>
            <label className="font-bold text-slate-800 flex items-center justify-between mb-1.5">
              <span className="flex items-center gap-1.5">
                <Volume2 size={16} className="text-emerald-700" />
                <span>
                  {currentLang === 'te'
                    ? 'వాయిస్ చదివే వేగం'
                    : currentLang === 'hi'
                    ? 'आवाज़ की गति'
                    : 'Voice Narration Speed'}
                </span>
              </span>
              <span className="text-xs font-semibold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                {accessibility.speechRate}x
              </span>
            </label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleSpeechRateChange(0.8)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                  accessibility.speechRate === 0.8
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                0.8x (Slow / నిదానంగా)
              </button>
              <button
                onClick={() => handleSpeechRateChange(0.95)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                  accessibility.speechRate === 0.95
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                1.0x (Normal / సాధారణం)
              </button>
              <button
                onClick={() => handleSpeechRateChange(1.15)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                  accessibility.speechRate === 1.15
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                1.2x (Fast / వేగంగా)
              </button>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <button
            onClick={resetDefaults}
            className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 font-semibold"
          >
            <RotateCcw size={14} />
            <span>Reset to Defaults</span>
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow-xs"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
