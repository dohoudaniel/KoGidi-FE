// Voice Assistant Service
// Uses Web Speech API for speech recognition and synthesis

// TypeScript declarations for Web Speech API
interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  onstart: (event: Event) => void;
  onend: (event: Event) => void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

interface SpeechRecognitionEvent extends Event {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
  length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  isFinal: boolean;
  length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionConstructor {
  new (): SpeechRecognition;
}

// Augment the Window interface to include Web Speech API
declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

interface VoiceAssistantOptions {
  language?: string;
  onResult?: (text: string) => void;
  onInterim?: (text: string) => void;
  onError?: (error: string) => void;
  onStart?: () => void;
  onEnd?: () => void;
}

class VoiceAssistant {
  private recognition: SpeechRecognition | null = null;
  private synthesis: SpeechSynthesis | null = null;
  private isListening: boolean = false;
  private language: string;
  private callbacks: {
    onResult: (text: string) => void;
    onInterim: (text: string) => void;
    onError: (error: string) => void;
    onStart: () => void;
    onEnd: () => void;
  };
  
  constructor(options: VoiceAssistantOptions = {}) {
    this.language = options.language || 'en-NG';
    this.callbacks = {
      onResult: options.onResult || (() => {}),
      onInterim: options.onInterim || (() => {}),
      onError: options.onError || ((error) => console.error(error)),
      onStart: options.onStart || (() => {}),
      onEnd: options.onEnd || (() => {})
    };
    
    this.initSpeechRecognition();
    this.initSpeechSynthesis();
  }
  
  private initSpeechRecognition() {
    // Check if Speech Recognition API is available
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      console.error('Speech Recognition API is not supported in this browser');
      return;
    }
    
    this.recognition = new SpeechRecognition();
    this.recognition.continuous = true;
    this.recognition.interimResults = true;
    this.recognition.lang = this.language;
    
    this.recognition.onstart = () => {
      this.isListening = true;
      this.callbacks.onStart();
    };
    
    this.recognition.onend = () => {
      this.isListening = false;
      this.callbacks.onEnd();
    };
    
    this.recognition.onresult = (event) => {
      let interimTranscript = '';
      let finalTranscript = '';
      
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }
      
      if (interimTranscript) {
        this.callbacks.onInterim(interimTranscript);
      }
      
      if (finalTranscript) {
        this.callbacks.onResult(finalTranscript);
      }
    };
    
    this.recognition.onerror = (event) => {
      this.callbacks.onError(`Speech recognition error: ${event.error}`);
    };
  }
  
  private initSpeechSynthesis() {
    // Check if Speech Synthesis API is available
    if ('speechSynthesis' in window) {
      this.synthesis = window.speechSynthesis;
    } else {
      console.error('Speech Synthesis API is not supported in this browser');
    }
  }
  
  public setLanguage(language: string) {
    this.language = language;
    if (this.recognition) {
      this.recognition.lang = language;
    }
  }
  
  public startListening() {
    if (!this.recognition) {
      this.callbacks.onError('Speech Recognition is not supported');
      return;
    }
    
    if (!this.isListening) {
      try {
        this.recognition.start();
      } catch (error) {
        console.error('Error starting speech recognition:', error);
      }
    }
  }
  
  public stopListening() {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
    }
  }
  
  public speak(text: string, options: { rate?: number; pitch?: number; voice?: SpeechSynthesisVoice } = {}) {
    if (!this.synthesis) {
      this.callbacks.onError('Speech Synthesis is not supported');
      return;
    }
    
    // Stop any current speech
    this.synthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set language based on current language
    utterance.lang = this.language;
    
    // Set options
    if (options.rate) utterance.rate = options.rate;
    if (options.pitch) utterance.pitch = options.pitch;
    if (options.voice) utterance.voice = options.voice;
    
    this.synthesis.speak(utterance);
  }
  
  public getVoices(): Promise<SpeechSynthesisVoice[]> {
    return new Promise((resolve) => {
      if (!this.synthesis) {
        resolve([]);
        return;
      }
      
      // If voices are already loaded
      let voices = this.synthesis.getVoices();
      if (voices.length > 0) {
        resolve(voices);
        return;
      }
      
      // If voices are not loaded yet, wait for them to be loaded
      this.synthesis.onvoiceschanged = () => {
        voices = this.synthesis.getVoices();
        resolve(voices);
      };
    });
  }
  
  public isSupported() {
    return Boolean(this.recognition && this.synthesis);
  }
  
  public isActive() {
    return this.isListening;
  }
  
  // Simulate wake word detection
  // In a real implementation, this would use a dedicated wake word detection library
  public detectWakeWord(transcript: string): boolean {
    const wakeWords = ['hey kogidi', 'hey ko gidi', 'hi kogidi', 'hello kogidi'];
    const lowerTranscript = transcript.toLowerCase().trim();
    
    return wakeWords.some((wakeWord) => lowerTranscript.includes(wakeWord));
  }
  
  // Process user input and generate response
  // In a real implementation, this would call a backend service or an AI API
  public async processInput(text: string): Promise<string> {
    // Simple mock responses for demonstration
    const lowerText = text.toLowerCase().trim();
    
    if (lowerText.includes('hello') || lowerText.includes('hi')) {
      return 'Hello! How can I help you today?';
    }
    
    if (lowerText.includes('name')) {
      return 'My name is KoGidi, your learning assistant.';
    }
    
    if (lowerText.includes('mathematics') || lowerText.includes('math')) {
      return 'I can help you with mathematics. Would you like to learn about addition, subtraction, multiplication, or division?';
    }
    
    if (lowerText.includes('science')) {
      return 'Science is fascinating! I can help you with physics, chemistry, or biology. What would you like to learn about?';
    }
    
    if (lowerText.includes('english')) {
      return 'English is an important language. Would you like to learn about grammar, vocabulary, or reading comprehension?';
    }
    
    // Default response
    return "I'm sorry, I don't have an answer for that yet. But I'm always learning!";
  }
}

// Export an instance for use throughout the app
export const voiceAssistant = new VoiceAssistant();

// Also export the class for creating custom instances
export { VoiceAssistant };
export type { VoiceAssistantOptions };
