import { SupportedLanguage } from '../types';

class SpeechManager {
  private synth: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private recognition: any = null;
  private isListeningState: boolean = false;
  private isSpeakingState: boolean = false;
  private listeners: Set<(speaking: boolean) => void> = new Set();
  private voiceEnabled: boolean = true;
  private audioCtx: AudioContext | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
      // Pre-fetch voices
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => {
          this.synth?.getVoices();
        };
      }
    }
  }

  // Play a brief sound cue when mic turns on or when input is captured
  public playChime(type: 'start' | 'success' | 'click' = 'start') {
    try {
      if (typeof window === 'undefined') return;
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;

      if (!this.audioCtx || this.audioCtx.state === 'suspended') {
        this.audioCtx = new AudioContextClass();
      }

      const ctx = this.audioCtx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;

      if (type === 'start') {
        // High rising tone
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.15);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (type === 'success') {
        // Two-tone pleasant confirmation
        osc.frequency.setValueAtTime(587.33, now); // D5
        osc.frequency.setValueAtTime(880, now + 0.1); // A5
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      } else {
        // Subtle soft click
        osc.frequency.setValueAtTime(600, now);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
      }
    } catch {
      // AudioContext failure safely ignored
    }
  }

  public setVoiceEnabled(enabled: boolean) {
    this.voiceEnabled = enabled;
    if (!enabled) {
      this.stop();
    }
  }

  public isVoiceEnabled(): boolean {
    return this.voiceEnabled;
  }

  public addSpeakingListener(callback: (speaking: boolean) => void) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  private notifySpeaking(speaking: boolean) {
    this.isSpeakingState = speaking;
    this.listeners.forEach((cb) => cb(speaking));
  }

  public stop() {
    if (this.synth) {
      try {
        this.synth.cancel();
      } catch {
        // ignore
      }
      this.notifySpeaking(false);
    }
  }

  public isSpeaking(): boolean {
    return this.isSpeakingState || (this.synth?.speaking ?? false);
  }

  public speak(text: string, lang: SupportedLanguage = 'te', rate: number = 0.95): Promise<void> {
    if (!this.voiceEnabled) {
      return Promise.resolve();
    }

    if (!this.synth) {
      console.warn('SpeechSynthesis is not supported in this browser.');
      return Promise.resolve();
    }

    // Cancel any previous speech
    this.stop();

    if (!text || text.trim() === '') {
      return Promise.resolve();
    }

    return new Promise((resolve) => {
      // Resume if stuck in paused state
      if (this.synth?.paused) {
        try {
          this.synth.resume();
        } catch {
          // ignore
        }
      }

      // Clean string of symbols that sound awkward in TTS
      const cleanText = text
        .replace(/[•★✓►—]/g, ' ')
        .replace(/₹/g, lang === 'te' ? 'రూపాయలు ' : lang === 'hi' ? 'रुपये ' : 'Rupees ')
        .trim();

      const utterance = new SpeechSynthesisUtterance(cleanText);
      this.currentUtterance = utterance;

      const langMap: Record<SupportedLanguage, string> = {
        te: 'te-IN',
        hi: 'hi-IN',
        en: 'en-IN',
      };

      utterance.lang = langMap[lang] || 'te-IN';
      utterance.rate = rate;
      utterance.pitch = 1.0;

      // Select suitable voice
      const voices = this.synth.getVoices();
      if (voices.length > 0) {
        // Find language matching voice
        const targetLangCode = langMap[lang];
        const match = voices.find(
          (v) =>
            v.lang.toLowerCase() === targetLangCode.toLowerCase() ||
            v.lang.toLowerCase().replace('_', '-').startsWith(lang)
        );
        if (match) {
          utterance.voice = match;
        }
      }

      utterance.onstart = () => {
        this.notifySpeaking(true);
      };

      utterance.onend = () => {
        this.notifySpeaking(false);
        this.currentUtterance = null;
        resolve();
      };

      utterance.onerror = (e) => {
        console.warn('Speech synthesis error or canceled:', e);
        this.notifySpeaking(false);
        this.currentUtterance = null;
        resolve();
      };

      try {
        this.synth.speak(utterance);
      } catch (err) {
        console.error('Failed to invoke speech synthesis:', err);
        this.notifySpeaking(false);
        resolve();
      }
    });
  }

  /**
   * Specifically echoes back the user's voice input and reads out the response loud and clear
   */
  public speakVoiceFeedback(
    userInput: string,
    responseText: string,
    lang: SupportedLanguage = 'te'
  ): Promise<void> {
    let fullSpokenMessage = '';
    if (lang === 'te') {
      fullSpokenMessage = `మీరు చెప్పినది: ${userInput}. ${responseText}`;
    } else if (lang === 'hi') {
      fullSpokenMessage = `आपने कहा: ${userInput}। ${responseText}`;
    } else {
      fullSpokenMessage = `You said: ${userInput}. ${responseText}`;
    }

    return this.speak(fullSpokenMessage, lang, 0.95);
  }

  // Voice recognition (Speech-to-Text)
  public startListening(
    lang: SupportedLanguage,
    onResult: (transcript: string, isFinal: boolean) => void,
    onError: (errorMsg: string) => void,
    onEnd: () => void
  ): boolean {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      onError('Speech recognition is not supported in this browser.');
      return false;
    }

    if (this.isListeningState && this.recognition) {
      this.stopListening();
    }

    // Stop speaking when user wants to talk
    this.stop();
    this.playChime('start');

    try {
      this.recognition = new SpeechRecognition();
      const langCodes: Record<SupportedLanguage, string> = {
        te: 'te-IN',
        hi: 'hi-IN',
        en: 'en-IN',
      };

      this.recognition.lang = langCodes[lang] || 'te-IN';
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.maxAlternatives = 1;

      this.recognition.onstart = () => {
        this.isListeningState = true;
      };

      this.recognition.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        if (finalTranscript) {
          this.playChime('success');
          onResult(finalTranscript, true);
        } else if (interimTranscript) {
          onResult(interimTranscript, false);
        }
      };

      this.recognition.onerror = (event: any) => {
        this.isListeningState = false;
        let msg = 'Could not understand speech.';
        if (event.error === 'not-allowed') {
          msg = 'Microphone permission was denied. Please allow microphone access in browser settings.';
        } else if (event.error === 'no-speech') {
          msg = 'No speech was detected. Please try speaking again.';
        }
        onError(msg);
      };

      this.recognition.onend = () => {
        this.isListeningState = false;
        onEnd();
      };

      this.recognition.start();
      return true;
    } catch (err: any) {
      console.error('Failed to start speech recognition:', err);
      onError('Microphone initialization failed.');
      return false;
    }
  }

  // Check if voice command matches any affirmative/select triggers
  public isAffirmativeCommand(phrase: string): boolean {
    if (!phrase) return false;
    const clean = phrase.trim().toLowerCase();
    const triggers = [
      'yes', 'yeah', 'yep', 'yup', 'click', 'select', 'open', 'confirm', 'ok', 'okay', 'choose', 'enter',
      'avunu', 'avnu', 'avvunu', 'sare', 'enchuko', 'teravu', 'oppuko', 'cheyi',
      'అవును', 'సరే', 'ఓకే', 'ఎంచుకో', 'తెరవు', 'క్లిక్', 'చేయి', 'ఒప్పుకో',
      'haan', 'ha', 'haa', 'sahi', 'kholo', 'chuno', 'chuniye', 'theek', 'theek hai',
      'हाँ', 'हां', 'सही', 'खोलो', 'चुनो', 'चुनिए', 'ठीक', 'ओके'
    ];
    return triggers.some((t) => clean.includes(t.toLowerCase()));
  }

  public isNextCommand(phrase: string): boolean {
    if (!phrase) return false;
    const clean = phrase.trim().toLowerCase();
    const triggers = ['next', 'forward', 'tarwatha', 'munduku', 'తర్వాత', 'ముందుకు', 'aage', 'आगे', 'agla', 'अगला'];
    return triggers.some((t) => clean.includes(t.toLowerCase()));
  }

  public isPreviousCommand(phrase: string): boolean {
    if (!phrase) return false;
    const clean = phrase.trim().toLowerCase();
    const triggers = ['back', 'previous', 'prev', 'venakki', 'వెనక్కి', 'peeche', 'पीछे', 'pichla', 'पिछला'];
    return triggers.some((t) => clean.includes(t.toLowerCase()));
  }

  public isPauseCommand(phrase: string): boolean {
    if (!phrase) return false;
    const clean = phrase.trim().toLowerCase();
    const triggers = ['pause', 'stop', 'hold', 'wait', 'aagu', 'aagandi', 'ఆగు', 'ఆగండి', 'ruko', 'rukna', 'रुको', 'रुकिए'];
    return triggers.some((t) => clean.includes(t.toLowerCase()));
  }

  public isResumeCommand(phrase: string): boolean {
    if (!phrase) return false;
    const clean = phrase.trim().toLowerCase();
    const triggers = ['resume', 'start', 'continue', 'play', 'prarambhinchu', 'chalu', 'ప్రారంభించు', 'చాలు', 'shuru', 'शुरू', 'chalaye', 'चलाएं'];
    return triggers.some((t) => clean.includes(t.toLowerCase()));
  }

  public stopListening() {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch {
        // ignore
      }
      this.isListeningState = false;
    }
  }

  public isListening(): boolean {
    return this.isListeningState;
  }
}

export const speech = new SpeechManager();
