import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  MousePointer2,
  Mic,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  CheckCircle2,
  Volume2,
  X,
  Maximize2,
  Minimize2,
  Layers,
  ArrowUpRight,
  RotateCcw,
  CornerUpLeft,
} from 'lucide-react';
import { SupportedLanguage, AccessibilitySettings } from '../types';
import { speech } from '../utils/speech';

export interface PageSectionInfo {
  id: string;
  name: {
    te: string;
    en: string;
    hi: string;
  };
  introPrompt: {
    te: string;
    en: string;
    hi: string;
  };
  elementSelector: string;
}

interface LiveCursorAssistantProps {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
  currentLang: SupportedLanguage;
  accessibility: AccessibilitySettings;
  onUpdateAccessibility: (settings: Partial<AccessibilitySettings>) => void;
  activeTab: string;
}

export const LiveCursorAssistant: React.FC<LiveCursorAssistantProps> = ({
  enabled,
  onToggle,
  currentLang,
  accessibility,
  onUpdateAccessibility,
  activeTab,
}) => {
  // Navigation level: 'SECTION' (scanning sections) | 'INSIDE_SECTION' (scanning elements inside section)
  const [navLevel, setNavLevel] = useState<'SECTION' | 'INSIDE_SECTION'>('SECTION');

  // Available sections on page
  const [sections, setSections] = useState<PageSectionInfo[]>([]);
  const [currentSectionIndex, setCurrentSectionIndex] = useState<number>(0);

  // Elements inside the currently selected section
  const [sectionElements, setSectionElements] = useState<HTMLElement[]>([]);
  const [currentElementIndex, setCurrentElementIndex] = useState<number>(0);

  // States
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isListeningForVoice, setIsListeningForVoice] = useState<boolean>(false);
  const [lastHeardCommand, setLastHeardCommand] = useState<string>('');
  const [justSelected, setJustSelected] = useState<boolean>(false);
  const [isDockMinimized, setIsDockMinimized] = useState<boolean>(false);

  // Dwell countdown timers
  const [sectionCountdownSec, setSectionCountdownSec] = useState<number>(60);
  const [elementProgressPercent, setElementProgressPercent] = useState<number>(0);

  // Current visual rects
  const [sectionRect, setSectionRect] = useState<DOMRect | null>(null);
  const [elementRect, setElementRect] = useState<DOMRect | null>(null);
  const [currentElementLabel, setCurrentElementLabel] = useState<string>('');

  const recognitionRef = useRef<any>(null);
  const listeningLoopActiveRef = useRef<boolean>(false);
  const sectionTimerRef = useRef<any>(null);
  const elementTimerRef = useRef<any>(null);

  const sectionTimeoutTotalSec = accessibility.liveCursorSectionTimeout || 60;
  const elementDwellMs = (accessibility.liveCursorDelay || 3.5) * 1000;

  // 1. Discover all major sections on the current active tab
  const discoverPageSections = useCallback(() => {
    const discovered: PageSectionInfo[] = [];

    // Header & Main Navigation Section
    if (document.getElementById('ap-meeseva-header')) {
      discovered.push({
        id: 'ap-meeseva-header',
        name: {
          te: 'హోమ్ & ముఖ్య మెనూ (Header Navigation)',
          en: 'Header & Main Navigation Bar',
          hi: 'हेडर एवं मुख्य मेन्यू',
        },
        introPrompt: {
          te: 'నేను హోమ్ మరియు ప్రధాన మెనూ విభాగంలో ఉన్నాను. లోపలికి వెళ్లడానికి "అవును" అని చెప్పండి.',
          en: 'I am in the Home and Main Navigation section. Say "Yes" to enter this section.',
          hi: 'मैं हेडर एवं मुख्य मेन्यू सेक्शन में हूँ। अंदर जाने के लिए "हाँ" कहें।',
        },
        elementSelector: '#ap-meeseva-header button, #ap-meeseva-header a, #ap-meeseva-header [role="button"]',
      });
    }

    // Hero Voice Search Section
    if (document.getElementById('hero-voice-search-section')) {
      discovered.push({
        id: 'hero-voice-search-section',
        name: {
          te: 'హోమ్ శోధన & వాయిస్ సహాయం (Hero Voice Search)',
          en: 'Home Voice Search & Quick Services',
          hi: 'होम वॉयस सर्च एवं त्वरित सेवाएं',
        },
        introPrompt: {
          te: 'నేను హోమ్ వాయిస్ శోధన విభాగంలో ఉన్నాను. లోపలికి వెళ్లడానికి "అవును" లేదా "YES" అని చెప్పండి.',
          en: 'I am in the Home section with Voice Search. If you want to enter, say "Yes".',
          hi: 'मैं होम वॉयस सर्च सेक्शन में हूँ। अंदर जाने के लिए "हाँ" कहें।',
        },
        elementSelector: '#hero-voice-search-section button, #hero-voice-search-section input',
      });
    }

    // Welfare Schemes Section
    if (document.getElementById('section-welfare-schemes') || document.querySelector('[data-section="schemes"]')) {
      const el = document.getElementById('section-welfare-schemes') || document.querySelector('[data-section="schemes"]');
      if (el && el.id) {
        discovered.push({
          id: el.id,
          name: {
            te: 'ఆంధ్రప్రదేశ్ సంక్షేమ పథకాలు (Welfare Schemes)',
            en: 'AP Welfare Schemes & Benefits',
            hi: 'आंध्र प्रदेश कल्याणकारी योजनाएं',
          },
          introPrompt: {
            te: 'నేను సంక్షేమ పథకాల విభాగంలో ఉన్నాను. లోపలికి వెళ్లడానికి "అవును" అని చెప్పండి.',
            en: 'I am in the AP Welfare Schemes section. Say "Yes" to enter this section.',
            hi: 'मैं कल्याणकारी योजना सेक्शन में हूँ। अंदर जाने के लिए "हाँ" कहें।',
          },
          elementSelector: `#${el.id} button, #${el.id} h3, #${el.id} a`,
        });
      }
    }

    // AP Leadership (CM Nara Chandrababu Naidu, Dy CM, MLAs & MPs)
    if (document.getElementById('section-ap-leadership')) {
      discovered.push({
        id: 'section-ap-leadership',
        name: {
          te: 'ముఖ్యమంత్రి చంద్రబాబు నాయుడు & ఎమ్మెల్యే/ఎంపీల వివరాలు (AP Leadership)',
          en: 'Hon’ble CM Sri Chandrababu Naidu & MLAs / MPs Directory',
          hi: 'मुख्यमंत्री चंद्रबाबू नायडू एवं स्थानीय विधायक/सांसद',
        },
        introPrompt: {
          te: 'నేను గౌరవ ముఖ్యమంత్రి చంద్రబాబు నాయుడు గారు మరియు ఎమ్మెల్యే, ఎంపీల విభాగంలో ఉన్నాను. లోపలికి వెళ్లడానికి "అవును" అని చెప్పండి.',
          en: 'I am in the AP Leadership and Local MLAs & MPs section. Say "Yes" to enter.',
          hi: 'मैं मुख्यमंत्री चंद्रबाबू नायडू एवं स्थानीय प्रतिनिधि सेक्शन में हूँ। अंदर जाने के लिए "हाँ" कहें।',
        },
        elementSelector: '#section-ap-leadership button, #section-ap-leadership input, #section-ap-leadership select, #section-ap-leadership a',
      });
    }

    // Fallback: look for other <section> or <main> elements with content
    const otherSections = Array.from(document.querySelectorAll<HTMLElement>('main section[id], main > div[id]'));
    otherSections.forEach((sec) => {
      if (!discovered.some((d) => d.id === sec.id) && sec.id !== 'live-cursor-dock') {
        const title = sec.querySelector('h2, h3')?.textContent?.trim() || sec.id;
        discovered.push({
          id: sec.id,
          name: {
            te: title,
            en: title,
            hi: title,
          },
          introPrompt: {
            te: `నేను ${title} విభాగంలో ఉన్నాను. లోపలికి వెళ్లడానికి "అవును" అని చెప్పండి.`,
            en: `I am in ${title} section. Say "Yes" to enter.`,
            hi: `मैं ${title} सेक्शन में हूँ। अंदर जाने के लिए "हाँ" कहें।`,
          },
          elementSelector: `#${sec.id} button, #${sec.id} a, #${sec.id} input, #${sec.id} select`,
        });
      }
    });

    // Default to at least 1 section if none matched
    if (discovered.length === 0) {
      discovered.push({
        id: 'main-content-section',
        name: {
          te: 'హోమ్ విభాగం',
          en: 'Home Section',
          hi: 'होम सेक्शन',
        },
        introPrompt: {
          te: 'నేను హోమ్ విభాగంలో ఉన్నాను. లోపలికి వెళ్లడానికి "అవును" అని చెప్పండి.',
          en: 'I am in Home section. Say "Yes" to enter.',
          hi: 'मैं होम सेक्शन में हूँ। अंदर जाने के लिए "हाँ" कहें।',
        },
        elementSelector: 'main button, main a, main input',
      });
    }

    setSections(discovered);
  }, []);

  // Extract readable label for DOM element
  const getReadableLabel = useCallback((el: HTMLElement): string => {
    const aria = el.getAttribute('aria-label') || el.getAttribute('title') || el.getAttribute('data-label');
    if (aria && aria.trim()) return aria.trim();
    const text = el.innerText || el.textContent || '';
    if (text.trim()) {
      const clean = text.replace(/\s+/g, ' ').trim();
      return clean.length > 45 ? clean.substring(0, 45) + '...' : clean;
    }
    if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
      if (el.placeholder) return el.placeholder;
      if (el.value) return el.value;
    }
    return el.tagName.toLowerCase();
  }, []);

  // Initial discovery & re-discovery on tab changes
  useEffect(() => {
    if (!enabled) return;
    const timer = setTimeout(() => {
      discoverPageSections();
    }, 400);
    return () => clearTimeout(timer);
  }, [enabled, activeTab, discoverPageSections]);

  // Read section intro aloud when Section index changes
  const announceCurrentSection = useCallback(
    (index: number) => {
      if (!enabled || !accessibility.voiceGuidance || isPaused) return;
      const targetSec = sections[index];
      if (!targetSec) return;

      const introText = targetSec.introPrompt[currentLang] || targetSec.introPrompt.en;
      speech.stop();
      speech.speak(introText, currentLang, 1.05);
    },
    [enabled, accessibility.voiceGuidance, isPaused, sections, currentLang]
  );

  // When currentSectionIndex changes in SECTION mode, scroll section into view & announce
  useEffect(() => {
    if (!enabled || sections.length === 0 || navLevel !== 'SECTION') return;

    const currentSec = sections[currentSectionIndex];
    if (!currentSec) return;

    const el = document.getElementById(currentSec.id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setSectionRect(el.getBoundingClientRect());
    }

    // Reset 60s countdown
    setSectionCountdownSec(sectionTimeoutTotalSec);

    // Announce section presence
    announceCurrentSection(currentSectionIndex);
  }, [currentSectionIndex, sections, enabled, navLevel, sectionTimeoutTotalSec, announceCurrentSection]);

  // Update section / element rect on resize & scroll
  useEffect(() => {
    if (!enabled) return;
    const handleScroll = () => {
      if (navLevel === 'SECTION' && sections[currentSectionIndex]) {
        const el = document.getElementById(sections[currentSectionIndex].id);
        if (el) setSectionRect(el.getBoundingClientRect());
      } else if (navLevel === 'INSIDE_SECTION' && sectionElements[currentElementIndex]) {
        setElementRect(sectionElements[currentElementIndex].getBoundingClientRect());
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [enabled, navLevel, sections, currentSectionIndex, sectionElements, currentElementIndex]);

  // LEVEL 1: SECTION MODE - 1 Minute Dwell Countdown Timer
  useEffect(() => {
    if (!enabled || navLevel !== 'SECTION' || isPaused || sections.length === 0) {
      if (sectionTimerRef.current) clearInterval(sectionTimerRef.current);
      return;
    }

    sectionTimerRef.current = setInterval(() => {
      setSectionCountdownSec((prev) => {
        if (prev <= 1) {
          // 1 MINUTE ELAPSED -> Shift to next section!
          const nextSecIndex = (currentSectionIndex + 1) % sections.length;
          const shiftMsg =
            currentLang === 'te'
              ? 'సమయం ముగిసింది. తదుపరి విభాగానికి వెళ్తున్నాను...'
              : currentLang === 'hi'
              ? '1 मिनट पूरा हुआ। अगले सेक्शन पर जा रहे हैं...'
              : '1 minute elapsed. Moving to next section...';

          speech.speak(shiftMsg, currentLang, 1.1);
          setCurrentSectionIndex(nextSecIndex);
          return sectionTimeoutTotalSec;
        }

        // 10s audio reminder chime
        if (prev === 10 && accessibility.voiceGuidance) {
          speech.playChime('click');
        }

        return prev - 1;
      });
    }, 1000);

    return () => {
      if (sectionTimerRef.current) clearInterval(sectionTimerRef.current);
    };
  }, [enabled, navLevel, isPaused, sections.length, currentSectionIndex, currentLang, accessibility.voiceGuidance, sectionTimeoutTotalSec]);

  // LEVEL 2: INSIDE SECTION MODE - Element Sequential Scanner
  const scanInsideElements = useCallback((section: PageSectionInfo) => {
    const parent = document.getElementById(section.id) || document.body;
    const rawElements = Array.from(parent.querySelectorAll<HTMLElement>(section.elementSelector));

    const visible = rawElements.filter((el) => {
      if (el.closest('#live-cursor-dock') || el.closest('#accessibility-modal-content')) return false;
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return false;
      const rect = el.getBoundingClientRect();
      return rect.width > 12 && rect.height > 12;
    });

    setSectionElements(visible);
    setCurrentElementIndex(0);

    if (visible.length > 0) {
      const firstEl = visible[0];
      setElementRect(firstEl.getBoundingClientRect());
      const label = getReadableLabel(firstEl);
      setCurrentElementLabel(label);
    }
  }, [getReadableLabel]);

  // Action: User says "YES" / clicks "ENTER SECTION"
  const handleEnterSection = useCallback(() => {
    const activeSec = sections[currentSectionIndex];
    if (!activeSec) return;

    speech.playChime('success');
    const enterMsg =
      currentLang === 'te'
        ? `${activeSec.name[currentLang] || activeSec.name.en} విభాగంలోకి ప్రవేశించారు. అంశాలను ఎంచుకోవడానికి 'అవును' అనండి.`
        : currentLang === 'hi'
        ? `${activeSec.name[currentLang] || activeSec.name.en} में प्रवेश किया गया। चुनने के लिए 'हाँ' कहें।`
        : `Entered ${activeSec.name.en}. Say "Yes" to select any option.`;

    speech.speak(enterMsg, currentLang, 1.1);

    scanInsideElements(activeSec);
    setNavLevel('INSIDE_SECTION');
  }, [sections, currentSectionIndex, currentLang, scanInsideElements]);

  // Action: Exit back to Section-Level Scanning
  const handleExitToSectionLevel = useCallback(() => {
    speech.playChime('click');
    const exitMsg =
      currentLang === 'te'
        ? 'విభాగాల స్థాయికి తిరిగి వచ్చారు.'
        : currentLang === 'hi'
        ? 'सेक्शन स्तर पर वापस आ गए।'
        : 'Returned to section level.';
    speech.speak(exitMsg, currentLang);

    setNavLevel('SECTION');
    setSectionCountdownSec(sectionTimeoutTotalSec);
    announceCurrentSection(currentSectionIndex);
  }, [currentLang, sectionTimeoutTotalSec, announceCurrentSection, currentSectionIndex]);

  // Action: Select / Click Current Element inside section
  const handleSelectCurrentElement = useCallback(() => {
    if (sectionElements.length === 0) return;
    const currentEl = sectionElements[currentElementIndex];
    if (!currentEl) return;

    const label = getReadableLabel(currentEl);
    setJustSelected(true);
    speech.playChime('success');

    const confirmMsg =
      currentLang === 'te'
        ? `ఎంచుకోబడింది: ${label}`
        : currentLang === 'hi'
        ? `चुना गया: ${label}`
        : `Selected: ${label}`;
    speech.speak(confirmMsg, currentLang, 1.1);

    try {
      currentEl.focus();
      currentEl.click();
    } catch (err) {
      console.warn('Element click error:', err);
    }

    setTimeout(() => {
      setJustSelected(false);
    }, 1200);
  }, [sectionElements, currentElementIndex, getReadableLabel, currentLang]);

  // Unified Affirmative "YES" Trigger (Works at both Section and Element levels!)
  const triggerYesAction = useCallback(() => {
    if (navLevel === 'SECTION') {
      handleEnterSection();
    } else {
      handleSelectCurrentElement();
    }
  }, [navLevel, handleEnterSection, handleSelectCurrentElement]);

  // Step to Next
  const handleNext = useCallback(() => {
    speech.playChime('click');
    if (navLevel === 'SECTION') {
      const nextIdx = (currentSectionIndex + 1) % sections.length;
      setCurrentSectionIndex(nextIdx);
    } else {
      if (sectionElements.length === 0) return;
      const nextIdx = (currentElementIndex + 1) % sectionElements.length;
      setCurrentElementIndex(nextIdx);
    }
  }, [navLevel, currentSectionIndex, sections.length, currentElementIndex, sectionElements.length]);

  // Step to Prev
  const handlePrev = useCallback(() => {
    speech.playChime('click');
    if (navLevel === 'SECTION') {
      const prevIdx = (currentSectionIndex - 1 + sections.length) % sections.length;
      setCurrentSectionIndex(prevIdx);
    } else {
      if (sectionElements.length === 0) return;
      const prevIdx = (currentElementIndex - 1 + sectionElements.length) % sectionElements.length;
      setCurrentElementIndex(prevIdx);
    }
  }, [navLevel, currentSectionIndex, sections.length, currentElementIndex, sectionElements.length]);

  // Dwell timer inside section for element-by-element scanning
  useEffect(() => {
    if (!enabled || navLevel !== 'INSIDE_SECTION' || isPaused || sectionElements.length === 0 || justSelected) {
      if (elementTimerRef.current) clearInterval(elementTimerRef.current);
      return;
    }

    const intervalStepMs = 50;
    let elapsedMs = 0;
    setElementProgressPercent(0);

    elementTimerRef.current = setInterval(() => {
      elapsedMs += intervalStepMs;
      const pct = Math.min(100, (elapsedMs / elementDwellMs) * 100);
      setElementProgressPercent(pct);

      if (elapsedMs >= elementDwellMs) {
        elapsedMs = 0;
        setCurrentElementIndex((prev) => (prev + 1) % sectionElements.length);
      }
    }, intervalStepMs);

    return () => {
      if (elementTimerRef.current) clearInterval(elementTimerRef.current);
    };
  }, [enabled, navLevel, isPaused, sectionElements.length, elementDwellMs, justSelected, currentElementIndex]);

  // When element index changes inside section, update rect and speak label
  useEffect(() => {
    if (!enabled || navLevel !== 'INSIDE_SECTION' || sectionElements.length === 0) return;
    const currentEl = sectionElements[currentElementIndex];
    if (currentEl) {
      const rect = currentEl.getBoundingClientRect();
      setElementRect(rect);
      const label = getReadableLabel(currentEl);
      setCurrentElementLabel(label);

      // Scroll into view if needed
      const inView = rect.top >= 80 && rect.bottom <= window.innerHeight - 100;
      if (!inView) {
        currentEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      // Read label aloud
      if (accessibility.liveCursorSpeakLabel && accessibility.voiceGuidance && !isPaused) {
        speech.stop();
        speech.speak(label, currentLang, 1.05);
      }
    }
  }, [currentElementIndex, navLevel, enabled, sectionElements, getReadableLabel, accessibility.liveCursorSpeakLabel, accessibility.voiceGuidance, isPaused, currentLang]);

  // Keyboard Spacebar / Arrow Keys
  useEffect(() => {
    if (!enabled) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = document.activeElement;
      const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target?.getAttribute('contenteditable') === 'true';

      if (e.code === 'Space' && !isTyping) {
        e.preventDefault();
        triggerYesAction();
      } else if (e.code === 'ArrowRight' && !isTyping) {
        e.preventDefault();
        handleNext();
      } else if (e.code === 'ArrowLeft' && !isTyping) {
        e.preventDefault();
        handlePrev();
      } else if (e.code === 'Escape' && !isTyping && navLevel === 'INSIDE_SECTION') {
        e.preventDefault();
        handleExitToSectionLevel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled, triggerYesAction, handleNext, handlePrev, handleExitToSectionLevel, navLevel]);

  // Continuous Voice Listener for Affirmative ("Yes" / "Avunu" / "हाँ")
  const startContinuousVoiceCommandLoop = useCallback(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    listeningLoopActiveRef.current = true;

    const startRecognitionInstance = () => {
      if (!listeningLoopActiveRef.current) return;

      try {
        const recognition = new SpeechRecognition();
        recognitionRef.current = recognition;

        const langCodes: Record<SupportedLanguage, string> = {
          te: 'te-IN',
          hi: 'hi-IN',
          en: 'en-IN',
        };

        recognition.lang = langCodes[currentLang] || 'te-IN';
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
          setIsListeningForVoice(true);
        };

        recognition.onresult = (event: any) => {
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            const transcript = event.results[i][0].transcript.trim();
            if (transcript) {
              setLastHeardCommand(transcript);

              // Voice command matching
              if (speech.isAffirmativeCommand(transcript)) {
                triggerYesAction();
                break;
              } else if (speech.isNextCommand(transcript)) {
                handleNext();
                break;
              } else if (speech.isPreviousCommand(transcript)) {
                handlePrev();
                break;
              } else if (
                transcript.toLowerCase().includes('back') ||
                transcript.includes('వెనక్కి') ||
                transcript.includes('పీచే') ||
                transcript.includes('exit')
              ) {
                if (navLevel === 'INSIDE_SECTION') {
                  handleExitToSectionLevel();
                } else {
                  handlePrev();
                }
                break;
              } else if (speech.isPauseCommand(transcript)) {
                setIsPaused(true);
                break;
              } else if (speech.isResumeCommand(transcript)) {
                setIsPaused(false);
                break;
              }
            }
          }
        };

        recognition.onerror = (e: any) => {
          if (e.error !== 'not-allowed') {
            setTimeout(() => {
              if (listeningLoopActiveRef.current) startRecognitionInstance();
            }, 800);
          } else {
            setIsListeningForVoice(false);
          }
        };

        recognition.onend = () => {
          if (listeningLoopActiveRef.current) {
            setTimeout(() => {
              if (listeningLoopActiveRef.current) startRecognitionInstance();
            }, 300);
          } else {
            setIsListeningForVoice(false);
          }
        };

        recognition.start();
      } catch (err) {
        console.warn('Voice command continuous error:', err);
      }
    };

    startRecognitionInstance();
  }, [currentLang, triggerYesAction, handleNext, handlePrev, handleExitToSectionLevel, navLevel]);

  // Voice Command lifecycle
  useEffect(() => {
    if (enabled && (accessibility.liveCursorVoiceTrigger ?? true)) {
      startContinuousVoiceCommandLoop();
    } else {
      listeningLoopActiveRef.current = false;
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
      setIsListeningForVoice(false);
    }

    return () => {
      listeningLoopActiveRef.current = false;
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
    };
  }, [enabled, accessibility.liveCursorVoiceTrigger, startContinuousVoiceCommandLoop]);

  if (!enabled) return null;

  const activeSection = sections[currentSectionIndex];

  return (
    <>
      {/* 1. VISUAL SPOTLIGHT FRAME: LEVEL 1 (SECTION MODE) */}
      {navLevel === 'SECTION' && sectionRect && (
        <div
          id="live-cursor-section-spotlight"
          className="fixed pointer-events-none z-40 transition-all duration-300 ease-out"
          style={{
            top: `${Math.max(10, sectionRect.top - 8)}px`,
            left: `${Math.max(10, sectionRect.left - 8)}px`,
            width: `${Math.min(window.innerWidth - 20, sectionRect.width + 16)}px`,
            height: `${Math.min(window.innerHeight - 20, sectionRect.height + 16)}px`,
          }}
        >
          {/* Glowing Section Highlight Border */}
          <div className="w-full h-full rounded-3xl border-4 border-amber-400 ring-8 ring-amber-300/30 shadow-2xl bg-amber-500/5" />

          {/* Floating Section Status Badge Banner */}
          <div className="absolute -top-12 left-4 bg-slate-950 text-white px-4 py-2 rounded-2xl shadow-2xl border-2 border-amber-400 flex items-center gap-3">
            <div className="w-7 h-7 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black text-sm">
              🎯
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-amber-300">
                {currentLang === 'te'
                  ? `విభాగం [${currentSectionIndex + 1}/${sections.length}] • 1 నిమిషం టైమర్: ${sectionCountdownSec}s`
                  : `Section [${currentSectionIndex + 1}/${sections.length}] • 1 Min Timer: ${sectionCountdownSec}s`}
              </div>
              <div className="text-xs sm:text-sm font-black text-white max-w-sm truncate">
                {activeSection?.name[currentLang] || activeSection?.name.en}
              </div>
            </div>
            <div className="px-2.5 py-1 rounded-xl bg-emerald-500 text-white text-xs font-black animate-pulse">
              {currentLang === 'te' ? '"అవును" అనండి' : 'SAY "YES"'}
            </div>
          </div>

          {/* 1-Minute Countdown Bar at Top of Section */}
          <div className="absolute top-0 left-4 right-4 h-2.5 rounded-full bg-slate-950/80 overflow-hidden border border-amber-400/80 shadow-md">
            <div
              className="h-full bg-gradient-to-r from-amber-400 via-emerald-400 to-amber-300 transition-all duration-1000 ease-linear"
              style={{
                width: `${(sectionCountdownSec / sectionTimeoutTotalSec) * 100}%`,
              }}
            />
          </div>
        </div>
      )}

      {/* 2. VISUAL SPOTLIGHT FRAME: LEVEL 2 (INSIDE SECTION ELEMENT MODE) */}
      {navLevel === 'INSIDE_SECTION' && elementRect && (
        <div
          id="live-cursor-element-spotlight"
          className="fixed pointer-events-none z-50 transition-all duration-200 ease-out"
          style={{
            top: `${elementRect.top - 6}px`,
            left: `${elementRect.left - 6}px`,
            width: `${elementRect.width + 12}px`,
            height: `${elementRect.height + 12}px`,
          }}
        >
          {/* Target Box */}
          <div
            className={`w-full h-full rounded-2xl border-4 transition-all ${
              justSelected
                ? 'border-emerald-400 bg-emerald-500/30 ring-8 ring-emerald-300 animate-ping'
                : 'border-amber-400 ring-4 ring-amber-300/50 shadow-2xl'
            }`}
          />

          {/* Pointer Target Pointer Crosshair */}
          <div className="absolute -top-4 -left-4 w-9 h-9 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-xl border-2 border-white animate-bounce">
            <MousePointer2 size={20} className="fill-slate-950" />
          </div>

          {/* Step Progress Bar */}
          <div className="absolute -bottom-3 left-2 right-2 h-2 rounded-full bg-slate-900/80 overflow-hidden border border-amber-300/50 shadow-md">
            <div
              className={`h-full transition-all duration-75 ease-linear ${
                justSelected ? 'bg-emerald-400' : 'bg-gradient-to-r from-amber-400 to-orange-500'
              }`}
              style={{ width: `${elementProgressPercent}%` }}
            />
          </div>

          {/* Floating Element Identifier */}
          <div className="absolute -top-10 left-0 bg-slate-950 text-white text-xs font-black px-3 py-1 rounded-xl shadow-xl border border-amber-400 flex items-center gap-2 whitespace-nowrap z-50">
            <span className="text-amber-300">
              [{currentElementIndex + 1}/{sectionElements.length}]
            </span>
            <span className="max-w-[240px] truncate text-white">{currentElementLabel}</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-amber-400 text-slate-950 font-extrabold uppercase">
              {currentLang === 'te' ? 'అవును (YES)' : 'SAY YES'}
            </span>
          </div>
        </div>
      )}

      {/* 3. FLOATING HUD CONTROLLER */}
      <div
        id="live-cursor-dock"
        className="fixed bottom-5 right-5 z-50 max-w-sm sm:max-w-md w-[calc(100vw-40px)] sm:w-auto transition-all duration-300"
      >
        {isDockMinimized ? (
          /* Minimized Pill */
          <div className="bg-slate-950 text-white rounded-full p-2 pr-4 shadow-2xl border-2 border-amber-400 flex items-center gap-3">
            <button
              onClick={triggerYesAction}
              className="w-10 h-10 rounded-full bg-amber-400 text-slate-950 font-black flex items-center justify-center hover:bg-amber-300 active:scale-95 shadow-md"
              title="Click YES"
            >
              🎯
            </button>
            <div className="flex flex-col cursor-pointer" onClick={() => setIsDockMinimized(false)}>
              <span className="text-xs font-black text-amber-300">
                {navLevel === 'SECTION' ? 'Section Mode (1m)' : 'Inside Section Mode'}
              </span>
              <span className="text-[10px] text-emerald-300">
                {isListeningForVoice ? '👂 Say "Yes" / "Avunu"' : 'Press Space'}
              </span>
            </div>
            <button
              onClick={() => setIsDockMinimized(false)}
              className="p-1 rounded-full text-slate-400 hover:text-white"
            >
              <Maximize2 size={16} />
            </button>
          </div>
        ) : (
          /* Full Expanded HUD Card */
          <div className="bg-slate-950/95 backdrop-blur-md text-white rounded-3xl p-4 sm:p-5 shadow-2xl border-2 border-amber-400 flex flex-col gap-3.5">
            {/* Header with Nav Level Badge & Minimize */}
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold text-sm shadow-xs">
                  🎯
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40 font-black uppercase">
                      {navLevel === 'SECTION' ? 'LEVEL 1: SECTION SCAN' : 'LEVEL 2: INSIDE SECTION'}
                    </span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-black text-white tracking-tight mt-0.5">
                    {navLevel === 'SECTION'
                      ? activeSection?.name[currentLang] || activeSection?.name.en
                      : currentElementLabel || 'Scanning items...'}
                  </h4>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIsDockMinimized(true)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                  title="Minimize"
                >
                  <Minimize2 size={16} />
                </button>
                <button
                  onClick={() => onToggle(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800"
                  title="Turn Off Live Cursor"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* SECTION 1-MINUTE TIMER BADGE (in SECTION mode) */}
            {navLevel === 'SECTION' ? (
              <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-400/50 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">⏱️</span>
                  <div>
                    <div className="text-[11px] font-black text-amber-300">
                      {currentLang === 'te'
                        ? '1 నిమిషం తర్వాత తదుపరి విభాగానికి మారుతుంది'
                        : '1 Minute Timeout before shifting section'}
                    </div>
                    <div className="text-xs text-slate-300">
                      {currentLang === 'te' ? 'మిగిలిన సమయం:' : 'Time remaining:'}{' '}
                      <span className="font-mono font-bold text-amber-400">{sectionCountdownSec} సెకన్లు (s)</span>
                    </div>
                  </div>
                </div>
                <div className="text-lg font-mono font-black text-amber-300 px-2.5 py-1 rounded-xl bg-slate-900 border border-amber-400/40">
                  {sectionCountdownSec}s
                </div>
              </div>
            ) : (
              /* Inside Section Exit Button */
              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-900 border border-slate-800">
                <span className="text-xs text-slate-300 font-bold">
                  {currentLang === 'te'
                    ? `అంశం ${currentElementIndex + 1} / ${sectionElements.length}`
                    : `Item ${currentElementIndex + 1} of ${sectionElements.length}`}
                </span>
                <button
                  onClick={handleExitToSectionLevel}
                  className="px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-black flex items-center gap-1 border border-slate-700 active:scale-95"
                >
                  <CornerUpLeft size={14} />
                  <span>{currentLang === 'te' ? 'విభాగాల స్థాయికి (Back)' : 'Exit Section'}</span>
                </button>
              </div>
            )}

            {/* Voice Command Indicator */}
            <div className="p-2.5 rounded-2xl bg-gradient-to-r from-emerald-950/80 to-slate-900 border border-emerald-500/40 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    isListeningForVoice
                      ? 'bg-amber-400 text-slate-950 animate-pulse ring-2 ring-amber-300'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  🎙️
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-black text-amber-300 block uppercase">
                    {currentLang === 'te' ? 'వాయిస్ చెప్పండి:' : 'Speak:'}
                  </span>
                  <span className="text-xs font-black text-white truncate block">
                    🗣️ "{currentLang === 'te' ? 'అవును (Avunu)' : currentLang === 'hi' ? 'हाँ (Haan)' : 'YES'}"
                  </span>
                </div>
              </div>

              {lastHeardCommand && (
                <span className="text-[10px] px-2 py-0.5 rounded-lg bg-white/10 text-emerald-300 border border-white/10 max-w-[100px] truncate">
                  "{lastHeardCommand}"
                </span>
              )}
            </div>

            {/* BIG TRIGGER BUTTON (Affirmative YES / SPACEBAR) */}
            <button
              id="live-cursor-affirmative-yes-btn"
              type="button"
              onClick={triggerYesAction}
              className={`w-full py-3.5 px-4 rounded-2xl font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-all ${
                justSelected
                  ? 'bg-emerald-500 text-white ring-4 ring-emerald-300'
                  : 'bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 hover:to-amber-300 text-slate-950 ring-2 ring-white/50'
              }`}
            >
              <CheckCircle2 size={20} className="stroke-[2.5]" />
              <span>
                {navLevel === 'SECTION'
                  ? currentLang === 'te'
                    ? '🎯 అవును / ఈ విభాగంలోకి వెళ్ళండి (YES)'
                    : currentLang === 'hi'
                    ? '🎯 हाँ / इस सेक्शन में जाएं (YES)'
                    : '🎯 YES / ENTER THIS SECTION (SPACEBAR)'
                  : currentLang === 'te'
                  ? '🎯 అవును / ఎంచుకోండి (SELECT ITEM)'
                  : currentLang === 'hi'
                  ? '🎯 हाँ / चुनें (SELECT ITEM)'
                  : '🎯 YES / SELECT ITEM (SPACEBAR)'}
              </span>
            </button>

            {/* Navigation & Controls Bar */}
            <div className="flex items-center justify-between gap-2 pt-1">
              {/* Prev */}
              <button
                type="button"
                onClick={handlePrev}
                className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1 border border-slate-700 active:scale-95"
                title="Previous (Venakki / Left Arrow)"
              >
                <SkipBack size={15} />
                <span className="hidden sm:inline">{currentLang === 'te' ? 'వెనక్కి' : 'Prev'}</span>
              </button>

              {/* Pause / Resume */}
              <button
                type="button"
                onClick={() => setIsPaused(!isPaused)}
                className={`px-3 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1 border transition-all active:scale-95 ${
                  isPaused
                    ? 'bg-emerald-700 hover:bg-emerald-600 text-white border-emerald-500 ring-2 ring-emerald-400'
                    : 'bg-slate-900 hover:bg-slate-800 text-amber-300 border-slate-700'
                }`}
                title={isPaused ? 'Resume Timer' : 'Pause Timer'}
              >
                {isPaused ? <Play size={15} /> : <Pause size={15} />}
                <span>
                  {isPaused
                    ? currentLang === 'te'
                      ? 'ప్రారంభించు'
                      : 'Resume'
                    : currentLang === 'te'
                    ? 'ఆపండి'
                    : 'Pause'}
                </span>
              </button>

              {/* Next */}
              <button
                type="button"
                onClick={handleNext}
                className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1 border border-slate-700 active:scale-95"
                title="Next (Tarwatha / Right Arrow)"
              >
                <span className="hidden sm:inline">{currentLang === 'te' ? 'తర్వాత' : 'Next'}</span>
                <SkipForward size={15} />
              </button>

              {/* Section Timeout setting: 30s, 60s, 90s */}
              {navLevel === 'SECTION' && (
                <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-700">
                  {[
                    { sec: 30, label: '30s' },
                    { sec: 60, label: '60s' },
                    { sec: 90, label: '90s' },
                  ].map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => onUpdateAccessibility({ liveCursorSectionTimeout: s.sec })}
                      className={`px-2 py-1 rounded-lg text-[10px] font-black transition-all ${
                        (accessibility.liveCursorSectionTimeout || 60) === s.sec
                          ? 'bg-amber-400 text-slate-950 shadow-xs'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};
