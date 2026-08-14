import React, { useState } from 'react';
import {
  Volume2,
  PhoneCall,
  MapPin,
  Search,
  ArrowRight,
  Sparkles,
  HelpCircle,
  Clock,
  ShieldCheck,
  Mic,
  MicOff,
  Square,
} from 'lucide-react';
import { SupportedLanguage, ServiceOrScheme } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { SCHEMES_AND_SERVICES } from '../data/schemesAndServices';
import { speech } from '../utils/speech';
import { APGovEmblem } from './OfficialLogos';

interface SeniorModeViewProps {
  currentLang: SupportedLanguage;
  onSelectScheme: (scheme: ServiceOrScheme) => void;
  onTrackApplication: () => void;
  onFindCenters: () => void;
  onOpenHelp: () => void;
  onExitSeniorMode: () => void;
  voiceEnabled: boolean;
}

export const SeniorModeView: React.FC<SeniorModeViewProps> = ({
  currentLang,
  onSelectScheme,
  onTrackApplication,
  onFindCenters,
  onOpenHelp,
  onExitSeniorMode,
  voiceEnabled,
}) => {
  const t = TRANSLATIONS[currentLang];
  const [isSeniorListening, setIsSeniorListening] = useState(false);
  const [seniorSpokenText, setSeniorSpokenText] = useState<string>('');
  const [seniorVoiceFeedback, setSeniorVoiceFeedback] = useState<string>('');

  const handleSeniorVoiceInput = () => {
    if (isSeniorListening) {
      speech.stopListening();
      setIsSeniorListening(false);
      return;
    }

    setSeniorSpokenText('');
    setSeniorVoiceFeedback('');

    const started = speech.startListening(
      currentLang,
      (transcript, isFinal) => {
        setSeniorSpokenText(transcript);
        if (isFinal) {
          setIsSeniorListening(false);
          processSeniorVoiceInput(transcript);
        }
      },
      (error) => {
        setIsSeniorListening(false);
      },
      () => {
        setIsSeniorListening(false);
      }
    );

    if (started) {
      setIsSeniorListening(true);
    }
  };

  const processSeniorVoiceInput = (text: string) => {
    const lower = text.toLowerCase();
    let matchedScheme: ServiceOrScheme | undefined;
    let feedback = '';

    if (lower.includes('రైతు') || lower.includes('farmer') || lower.includes('భరోసా') || lower.includes('bharosa') || lower.includes('किसान')) {
      matchedScheme = SCHEMES_AND_SERVICES.find((s) => s.id === 'rythu_bharosa');
      feedback = currentLang === 'te' ? `మీరు ${text} చెప్పారు. వైఎస్సార్ రైతు భరోసా పథకం వివరాలు ఇక్కడ ఉన్నాయి.` : `You said ${text}. Here are Rythu Bharosa farmer support details.`;
    } else if (lower.includes('పింఛను') || lower.includes('పెన్షన్') || lower.includes('pension') || lower.includes('पेंशन')) {
      matchedScheme = SCHEMES_AND_SERVICES.find((s) => s.id === 'pension_kanuka');
      feedback = currentLang === 'te' ? `మీరు ${text} చెప్పారు. వైఎస్సార్ పింఛను కానుక పథకం తెరవబడుతోంది.` : `You said ${text}. Opening Pension Kanuka details.`;
    } else if (lower.includes('ఆరోగ్య') || lower.includes('వైద్యం') || lower.includes('hospital') || lower.includes('health') || lower.includes('आरोग्य')) {
      matchedScheme = SCHEMES_AND_SERVICES.find((s) => s.id === 'arogyasri');
      feedback = currentLang === 'te' ? `మీరు ${text} చెప్పారు. డాక్టర్ వైఎస్సార్ ఆరోగ్యశ్రీ పథకం వివరాలు ఇవిగోండి.` : `You said ${text}. Opening Aarogyasri healthcare scheme.`;
    } else if (lower.includes('ఆదాయ') || lower.includes('కుల') || lower.includes('certificate') || lower.includes('income') || lower.includes('प्रमाण')) {
      matchedScheme = SCHEMES_AND_SERVICES.find((s) => s.id === 'income_certificate');
      feedback = currentLang === 'te' ? `మీరు ${text} చెప్పారు. ఆదాయ ధ్రువీకరణ పత్రం దరఖాస్తు తెరవబడుతోంది.` : `You said ${text}. Opening Income Certificate service.`;
    } else {
      matchedScheme = SCHEMES_AND_SERVICES[0];
      feedback = currentLang === 'te' ? `మీరు ${text} చెప్పారు. దీనికి సంబంధించిన సమాచారం కింద చూడండి.` : `You said ${text}. Showing matching AP government services.`;
    }

    setSeniorVoiceFeedback(feedback);
    speech.speak(feedback, currentLang);

    if (matchedScheme) {
      setTimeout(() => {
        if (matchedScheme) onSelectScheme(matchedScheme);
      }, 2500);
    }
  };

  const seniorCards = [
    {
      id: 'rythu_bharosa',
      icon: '🌾',
      title: {
        te: 'వ్యవసాయం & రైతు సాయం',
        en: 'Farming & Rythu Bharosa',
        hi: 'कृषि एवं किसान सहायता',
      },
      subtitle: {
        te: 'రైతు భరోసా — సంవత్సరానికి ₹13,500 పెట్టుబడి సాయం',
        en: 'Rythu Bharosa — ₹13,500 annual crop investment support',
        hi: 'रैतु भरोसा — ₹13,500 वार्षिक सहायता',
      },
      voiceText: {
        te: 'వ్యవసాయం మరియు రైతు సాయం. రైతు భరోసా పథకం ద్వారా సంవత్సరానికి పదమూడు వేల ఐదు వందల రూపాయల నగదు సాయం పొందండి.',
        en: 'Farming and Farmer assistance. Rythu Bharosa provides 13,500 rupees annual crop investment support.',
        hi: 'कृषि एवं किसान सहायता। रैतु भरोसा योजना से वार्षिक 13,500 रुपये की सहायता प्राप्त करें।',
      },
      schemeId: 'rythu_bharosa',
      color: 'bg-emerald-50 border-emerald-300 text-emerald-950',
    },
    {
      id: 'pension_kanuka',
      icon: '👴',
      title: {
        te: 'వృద్ధాప్య పింఛను (పెన్షన్)',
        en: 'Old Age Pension (Kanuka)',
        hi: 'वृद्धावस्था पेंशन (कानुका)',
      },
      subtitle: {
        te: 'ప్రతినెల 1వ తేదీన ₹3,000 ఇంటివద్దే నగదు అందుతుంది',
        en: 'Monthly ₹3,000 pension delivered to your doorstep',
        hi: 'हर महीने ₹3,000 पेंशन घर पर उपलब्ध',
      },
      voiceText: {
        te: 'వృద్ధాప్య పింఛను. అరవై సంవత్సరాలు నిండిన వారికి ప్రతినెల మొదటి తేదీనే మూడు వేల రూపాయలు నేరుగా ఇంటివద్దే అందుతాయి.',
        en: 'Old Age Pension. Senior citizens receive 3,000 rupees monthly pension directly at their doorstep.',
        hi: 'वृद्धावस्था पेंशन। 60 वर्ष से अधिक आयु के नागरिकों को प्रति माह ₹3,000 घर पर मिलते हैं।',
      },
      schemeId: 'pension_kanuka',
      color: 'bg-amber-50 border-amber-300 text-amber-950',
    },
    {
      id: 'arogyasri',
      icon: '🏥',
      title: {
        te: 'ఉచిత వైద్యం (ఆరోగ్యశ్రీ)',
        en: 'Free Hospital Care (Aarogyasri)',
        hi: 'मुफ्त इलाज (आरोग्यश्री)',
      },
      subtitle: {
        te: 'నెట్‌వర్క్ ఆసుపత్రులలో ₹25 లక్షల వరకు ఉచిత చికిత్స',
        en: 'Free medical treatment up to ₹25 Lakhs in network hospitals',
        hi: 'अस्पतालों में ₹25 लाख तक का मुफ्त इलाज',
      },
      voiceText: {
        te: 'ఉచిత వైద్యం ఆరోగ్యశ్రీ కార్డు. ఆంధ్రప్రదేశ్ నెట్‌వర్క్ ఆసుపత్రులలో ఇరవై ఐదు లక్షల వరకు ఉచిత చికిత్స పొందవచ్చు.',
        en: 'Free medical care with Aarogyasri card up to 25 lakh rupees in network hospitals.',
        hi: 'आरोग्यश्री कार्ड से नेटवर्क अस्पतालों में 25 लाख रुपये तक का मुफ्त इलाज।',
      },
      schemeId: 'arogyasri',
      color: 'bg-sky-50 border-sky-300 text-sky-950',
    },
    {
      id: 'income_certificate',
      icon: '📄',
      title: {
        te: 'ఆదాయ / కుల సర్టిఫికెట్',
        en: 'Income & Caste Certificate',
        hi: 'आय एवं जाति प्रमाण पत्र',
      },
      subtitle: {
        te: 'ప్రభుత్వ పథకాలకు అవసరమైన అధికారిక ధ్రువీకరణ పత్రం',
        en: 'Official certificate required for all welfare benefits',
        hi: 'सरकारी लाभों के लिए आवश्यक प्रमाण पत्र',
      },
      voiceText: {
        te: 'ఆదాయ మరియు కుల ధ్రువీకరణ పత్రం. ప్రభుత్వ పథకాలు మరియు విద్యార్థుల ఫీజుల కోసం అవసరమైన సర్టిఫికెట్ దరఖాస్తు.',
        en: 'Income and caste certificates. Official documents needed for government schemes.',
        hi: 'आय और जाति प्रमाण पत्र आवेदन।',
      },
      schemeId: 'income_certificate',
      color: 'bg-purple-50 border-purple-300 text-purple-950',
    },
    {
      id: 'housing',
      icon: '🏠',
      title: {
        te: 'ఇంటి స్థలం & ఇల్లు',
        en: 'Free House Site & Housing',
        hi: 'मुफ्त आवास योजना',
      },
      subtitle: {
        te: 'పేదలందరికీ ఇళ్లు పథకం కింద ఉచిత ఇంటి పట్టా',
        en: 'Free house site pattadar document for eligible families',
        hi: 'पात्र परिवारों के लिए मुफ्त आवास पट्टा',
      },
      voiceText: {
        te: 'ఇంటి స్థలం మరియు పక్కా ఇల్లు. నిరుపేద కుటుంబాలకు ఉచిత ఇంటి పట్టా మరియు నిర్మాణ సాయం.',
        en: 'Free house site and housing support for underprivileged families.',
        hi: 'गरीब परिवारों के लिए मुफ्त आवास और पट्टा।',
      },
      schemeId: 'housing_scheme',
      color: 'bg-rose-50 border-rose-300 text-rose-950',
    },
    {
      id: 'cheyutha',
      icon: '💰',
      title: {
        te: 'చేయూత & ఆసరా (మహిళల సాయం)',
        en: 'Women Financial Assistance',
        hi: 'महिला वित्तीय सहायता (आसरा/चेयूता)',
      },
      subtitle: {
        te: '45-60 ఏళ్ల మహిళలకు సంవత్సరానికి ₹18,750 సాయం',
        en: '₹18,750 per year for BC/SC/ST/Minority women aged 45-60',
        hi: 'महिलाओं के लिए ₹18,750 प्रति वर्ष आर्थिक मदद',
      },
      voiceText: {
        te: 'చేయూత మరియు ఆసరా. నలభై ఐదు నుండి అరవై ఏళ్ల మహిళలకు జీవనోపాధి కోసం పద్దెనిమిది వేల ఏడు వందల యాభై రూపాయల ఆర్థిక సాయం.',
        en: 'Cheyutha and Aasara. 18,750 rupees annual financial assistance for women empowerment.',
        hi: 'महिलाओं के लिए 18,750 रुपये की वार्षिक आर्थिक सहायता।',
      },
      schemeId: 'ysr_cheyutha',
      color: 'bg-emerald-50 border-emerald-300 text-emerald-950',
    },
    {
      id: 'track_action',
      icon: '🔍',
      title: {
        te: 'దరఖాస్తు ఎక్కడుందో చూడండి',
        en: 'Track My Application',
        hi: 'आवेदन की स्थिति जांचें',
      },
      subtitle: {
        te: 'మీ అప్లికేషన్ నంబర్ ఇచ్చి ప్రస్తుత స్థితిని తెలుసుకోండి',
        en: 'Check the real-time approval status of your application',
        hi: 'अपने आवेदन की वास्तविक प्रगति देखें',
      },
      voiceText: {
        te: 'దరఖాస్తు ఎక్కడుందో చూడండి. మీరు సమర్పించిన అప్లికేషన్ ఏ అధికారి వద్ద పరిశీలనలో ఉందో తెలుసుకోండి.',
        en: 'Track your application status. See which officer is currently reviewing your file.',
        hi: 'अपने आवेदन की स्थिति देखें।',
      },
      action: onTrackApplication,
      color: 'bg-blue-50 border-blue-300 text-blue-950',
    },
    {
      id: 'help_action',
      icon: '🆘',
      title: {
        te: 'నాకు సహాయం కావాలి',
        en: 'I Need Help & Toll-Free',
        hi: 'मुझे सहायता चाहिए',
      },
      subtitle: {
        te: '1902 టోల్ ఫ్రీ నంబర్ లేదా దగ్గరలోని మీ సేవ కేంద్రం',
        en: 'Call 1902 Toll-Free or find your nearest MeeSeva Center',
        hi: '1902 टोल फ्री नंबर पर कॉल करें या नजदीकी केंद्र खोजें',
      },
      voiceText: {
        te: 'నాకు సహాయం కావాలి. పందొమ్మిది సున్నా రెండు టోల్ ఫ్రీ నంబర్‌కు ఉచితంగా ఫోన్ చేయండి లేదా మీ సేవ కేంద్రాన్ని కనుగొనండి.',
        en: 'I need help. Call 1902 toll free helpline or find nearest MeeSeva center.',
        hi: 'मुझे सहायता चाहिए। 1902 टोल फ्री पर कॉल करें।',
      },
      action: onOpenHelp,
      color: 'bg-amber-100 border-amber-400 text-amber-950',
    },
  ];

  const handleCardClick = (card: any) => {
    if (card.action) {
      card.action();
    } else if (card.schemeId) {
      const scheme = SCHEMES_AND_SERVICES.find((s) => s.id === card.schemeId);
      if (scheme) {
        onSelectScheme(scheme);
      }
    }
  };

  const handleSpeakCard = (e: React.MouseEvent, voiceText: string) => {
    e.stopPropagation();
    speech.speak(voiceText, currentLang);
  };

  return (
    <div id="senior-mode-view-root" className="max-w-6xl mx-auto px-4 py-8 space-y-8 animate-fade-in">
      {/* Senior Mode Hero Header */}
      <div className="bg-amber-500 text-slate-950 rounded-3xl p-6 sm:p-8 shadow-xl border-4 border-amber-600 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="flex items-center gap-5 z-10">
          <div className="bg-amber-400/80 p-2.5 rounded-2xl border-2 border-amber-700/50 shrink-0 shadow-sm">
            <APGovEmblem size={56} variant="dark" />
          </div>
          <div className="space-y-1.5 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950 text-amber-300 font-black text-xs sm:text-sm">
              <span>👴 వయోవృద్ధుల మోడ్ (Senior Citizen Voice Mode)</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
              {currentLang === 'te'
                ? 'మీకు ఏ సేవ కావాలి?'
                : currentLang === 'hi'
                ? 'आपको कौन सी सेवा चाहिए?'
                : 'What service do you need?'}
            </h2>
            <p className="text-base sm:text-lg font-bold text-slate-900">
              {currentLang === 'te'
                ? 'కింది పెద్ద బటన్లలో ఒకదాన్ని తాకండి లేదా 🔊 వినండి బటన్ నొక్కండి'
                : 'Tap any large card below or press the 🔊 Listen button'}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 shrink-0 w-full sm:w-auto">
          {/* Senior Voice Input Button */}
          <button
            type="button"
            onClick={handleSeniorVoiceInput}
            className={`px-6 py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all ${
              isSeniorListening
                ? 'bg-red-600 text-white animate-pulse ring-4 ring-red-400'
                : 'bg-emerald-800 hover:bg-emerald-900 text-white border-2 border-emerald-500'
            }`}
          >
            {isSeniorListening ? (
              <>
                <MicOff size={24} className="animate-bounce" />
                <span>{currentLang === 'te' ? '👂 వింటున్నాను... చెప్పండి' : '👂 Listening... Speak now'}</span>
              </>
            ) : (
              <>
                <Mic size={24} />
                <span>{currentLang === 'te' ? '🎙️ నోటితో చెప్పండి' : '🎙️ Speak Your Request'}</span>
              </>
            )}
          </button>

          {/* Audio read-all */}
          <button
            onClick={() =>
              speech.speak(
                currentLang === 'te'
                  ? 'వయోవృద్ధుల మోడ్. వ్యవసాయం, పింఛను, ఉచిత వైద్యం, సర్టిఫికెట్ మరియు సహాయం కోసం కింద ఉన్న పెద్ద బటన్లపై నొక్కండి. లేదా పైన ఉన్న మైక్ బటన్ నొక్కి మీ అవసరాన్ని నోటితో చెప్పండి.'
                  : 'Senior Mode. Tap any big button below for farming, pension, free health, or help. Or tap the mic button to speak.',
                currentLang
              )
            }
            className="px-6 py-3.5 rounded-2xl bg-slate-950 hover:bg-slate-900 text-amber-300 font-black text-base flex items-center justify-center gap-2 shadow-md active:scale-95"
          >
            <Volume2 size={22} />
            <span>{currentLang === 'te' ? '🔊 మొత్తం వినండి' : '🔊 Listen to All Options'}</span>
          </button>

          <button
            onClick={onExitSeniorMode}
            className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-slate-950 font-bold text-sm text-center"
          >
            {t.back_to_normal_mode}
          </button>
        </div>
      </div>

      {/* Senior Voice Input Result & Voice Output Card */}
      {(isSeniorListening || seniorSpokenText || seniorVoiceFeedback) && (
        <div className="p-6 rounded-3xl bg-slate-950 text-white border-4 border-amber-400 shadow-2xl space-y-4 animate-fade-in">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
              <span>🎙️ వాయిస్ సమాచారం (Voice Status)</span>
            </div>
            {seniorVoiceFeedback && (
              <button
                type="button"
                onClick={() => speech.speak(seniorVoiceFeedback, currentLang)}
                className="px-4 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1 hover:bg-amber-300"
              >
                <Volume2 size={15} />
                <span>🔊 మళ్లీ వినండి (Repeat)</span>
              </button>
            )}
          </div>

          {seniorSpokenText && (
            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-700">
              <div className="text-xs text-amber-300 font-bold uppercase tracking-wider">
                {currentLang === 'te' ? 'మీరు చెప్పినది (What you spoke):' : 'You Spoke:'}
              </div>
              <div className="text-2xl font-black text-white mt-1">
                "{seniorSpokenText}"
              </div>
            </div>
          )}

          {seniorVoiceFeedback && (
            <div className="bg-emerald-950/80 p-4 rounded-2xl border border-emerald-500/40">
              <div className="text-xs text-emerald-300 font-bold uppercase tracking-wider">
                {currentLang === 'te' ? 'వాయిస్ సమాధానం (Voice Output Given):' : 'Voice Output Response:'}
              </div>
              <div className="text-lg font-bold text-emerald-100 mt-1">
                {seniorVoiceFeedback}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Top 8 Extra Large High-Contrast Service Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {seniorCards.map((card) => (
          <div
            key={card.id}
            id={`senior-card-${card.id}`}
            onClick={() => handleCardClick(card)}
            className={`p-6 sm:p-7 rounded-3xl border-4 shadow-lg cursor-pointer transition-all hover:scale-[1.02] active:scale-98 flex flex-col justify-between gap-4 ${card.color}`}
            role="button"
            tabIndex={0}
          >
            <div className="flex items-start gap-4">
              <div className="text-5xl sm:text-6xl shrink-0 p-2 bg-white rounded-2xl shadow-sm border border-slate-200">
                {card.icon}
              </div>

              <div className="flex-1">
                <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight leading-snug">
                  {card.title[currentLang]}
                </h3>
                <p className="text-base sm:text-lg font-bold text-slate-800 mt-2 leading-relaxed">
                  {card.subtitle[currentLang]}
                </p>
              </div>
            </div>

            {/* Listen audio & Open Action */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-300/80 gap-3">
              <button
                type="button"
                onClick={(e) => handleSpeakCard(e, card.voiceText[currentLang])}
                className="px-5 py-3 rounded-2xl bg-white text-slate-900 font-black text-base flex items-center gap-2 border-2 border-slate-400 shadow-sm hover:bg-slate-100 active:scale-95"
              >
                <Volume2 size={20} className="text-emerald-700" />
                <span>{t.listen_btn}</span>
              </button>

              <div className="flex items-center gap-1.5 font-black text-lg text-slate-950">
                <span>{currentLang === 'te' ? 'తెరవండి' : 'Open'}</span>
                <ArrowRight size={22} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Senior Help & Direct Toll-Free Helplines Footer */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border-4 border-slate-800 space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-base">
          <PhoneCall size={20} />
          <span>{currentLang === 'te' ? 'ఉచిత ప్రభుత్వ టోల్ ఫ్రీ సహాయ నంబర్లు' : 'Official Government Toll-Free Helplines'}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href="tel:1902"
            className="p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 border-2 border-slate-700 flex items-center gap-3 text-left group"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black text-xl">
              1902
            </div>
            <div>
              <div className="font-black text-lg text-white">స్పందన (Spandana)</div>
              <div className="text-xs text-slate-300">ప్రజా ఫిర్యాదులు & సహాయం</div>
            </div>
          </a>

          <a
            href="tel:104"
            className="p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 border-2 border-slate-700 flex items-center gap-3 text-left group"
          >
            <div className="w-12 h-12 rounded-xl bg-rose-500 text-white flex items-center justify-center font-black text-xl">
              104
            </div>
            <div>
              <div className="font-black text-lg text-white">ఆరోగ్యశ్రీ (Health)</div>
              <div className="text-xs text-slate-300">ఉచిత వైద్య సహాయం 24x7</div>
            </div>
          </a>

          <a
            href="tel:1905"
            className="p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 border-2 border-slate-700 flex items-center gap-3 text-left group"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-black text-xl">
              1905
            </div>
            <div>
              <div className="font-black text-lg text-white">రైతు భరోసా (RBK)</div>
              <div className="text-xs text-slate-300">వ్యవసాయ సలహా & సహాయం</div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};
