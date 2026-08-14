import React from 'react';
import { Sparkles, Play, Volume2, CheckCircle2, ArrowRight, X } from 'lucide-react';
import { SupportedLanguage } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { speech } from '../utils/speech';

interface DemoJourneyBannerProps {
  currentLang: SupportedLanguage;
  onLaunchDemoJourney: () => void;
}

export const DemoJourneyBanner: React.FC<DemoJourneyBannerProps> = ({
  currentLang,
  onLaunchDemoJourney,
}) => {
  const [dismissed, setDismissed] = React.useState(false);
  if (dismissed) return null;

  return (
    <div
      id="demo-journey-walkthrough-banner"
      className="bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 px-4 py-3 border-b border-amber-600 shadow-sm relative"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
        <div className="flex items-center gap-2.5">
          <span className="text-xl">🌾</span>
          <div>
            <strong className="font-black tracking-tight">
              {currentLang === 'te'
                ? 'రైతు డెమో అనుభవం (Senior Farmer Demo Journey):'
                : 'Interactive Prototype Demo Journey:'}
            </strong>{' '}
            <span className="font-semibold text-slate-900 hidden md:inline">
              {currentLang === 'te'
                ? 'గ్రామీణ రైతు తెలుగు వాయిస్ అసిస్టెంట్ ద్వారా రైతు భరోసా మరియు ఆదాయ సర్టిఫికెట్ ఎలా పొందాలో 1-క్లిక్‌తో చూడండి.'
                : 'See how a rural farmer in AP discovers schemes via Telugu Voice, uses Senior Mode, and tracks live approval.'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            id="launch-farmer-demo-btn"
            onClick={onLaunchDemoJourney}
            className="px-4 py-1.5 rounded-xl bg-slate-950 text-amber-300 hover:bg-slate-900 font-black text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition-transform"
          >
            <Play size={13} fill="currentColor" />
            <span>
              {currentLang === 'te'
                ? '▶ రైతు డెమో ప్రారంభించండి'
                : '▶ Launch Senior Farmer Demo'}
            </span>
          </button>

          <button
            onClick={() => setDismissed(true)}
            className="p-1 rounded-lg text-slate-800 hover:bg-amber-600/30"
            aria-label="Dismiss banner"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
