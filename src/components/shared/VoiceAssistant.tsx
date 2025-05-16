
import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Mic, MicOff } from "lucide-react";
import { voiceAssistant } from '@/services/voiceAssistant';
import LanguageSelector from './LanguageSelector';
import { useAppContext } from '@/contexts/AppContext';

interface VoiceAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

const VoiceAssistant = ({ isOpen, onClose }: VoiceAssistantProps) => {
  const { t, i18n } = useTranslation();
  const { user } = useAppContext();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const micButtonRef = useRef<HTMLButtonElement>(null);
  
  // Example questions according to language
  const exampleQuestions = t('voice.exampleQuestions', { returnObjects: true }) as string[];
  
  useEffect(() => {
    if (isOpen) {
      // Initialize voice assistant
      voiceAssistant.setLanguage(i18n.language === 'en' ? 'en-NG' : i18n.language);
      
      // Set up event listeners
      voiceAssistant.startListening();
      setIsListening(true);
    } else {
      // Clean up
      voiceAssistant.stopListening();
      setIsListening(false);
      setTranscript('');
      setInterimTranscript('');
      setResponse('');
    }
    
    return () => {
      voiceAssistant.stopListening();
    };
  }, [isOpen, i18n.language]);
  
  useEffect(() => {
    const handleResult = async (finalTranscript: string) => {
      setTranscript(finalTranscript);
      setInterimTranscript('');
      
      // Process the transcript
      if (finalTranscript) {
        setIsProcessing(true);
        const aiResponse = await voiceAssistant.processInput(finalTranscript);
        setResponse(aiResponse);
        
        // Speak the response
        voiceAssistant.speak(aiResponse);
        setIsProcessing(false);
      }
    };
    
    const handleInterim = (text: string) => {
      setInterimTranscript(text);
    };
    
    const handleStart = () => {
      setIsListening(true);
    };
    
    const handleEnd = () => {
      setIsListening(false);
    };
    
    const handleError = (error: string) => {
      console.error(error);
      setIsListening(false);
    };
    
    // Set up the handlers
    voiceAssistant.setLanguage(i18n.language === 'en' ? 'en-NG' : i18n.language);
    
    return () => {
      // Clean up
    };
  }, [i18n.language]);
  
  const toggleListening = () => {
    if (isListening) {
      voiceAssistant.stopListening();
      setIsListening(false);
    } else {
      voiceAssistant.startListening();
      setIsListening(true);
    }
  };
  
  const handleLanguageChange = (language: string) => {
    i18n.changeLanguage(language);
    voiceAssistant.setLanguage(language === 'en' ? 'en-NG' : language);
  };
  
  return (
    <AlertDialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <AlertDialogContent className="max-w-2xl max-h-[80vh] flex flex-col sm:max-w-lg">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-center text-xl">
            {t('app.name')} {t('voice.assistant')}
          </AlertDialogTitle>
          <div className="flex justify-end">
            <LanguageSelector />
          </div>
        </AlertDialogHeader>
        
        <div className="flex-1 overflow-y-auto p-4 mb-4 bg-neutral-light/30 rounded-lg">
          {transcript && (
            <div className="mb-4">
              <p className="text-sm text-muted-foreground">You said:</p>
              <p className="p-3 bg-white rounded-lg shadow-sm">{transcript}</p>
            </div>
          )}
          
          {interimTranscript && (
            <div className="mb-4">
              <p className="text-sm text-muted-foreground">Listening...</p>
              <p className="p-3 bg-white/50 rounded-lg animate-pulse-light">{interimTranscript}</p>
            </div>
          )}
          
          {response && (
            <div className="mb-4">
              <p className="text-sm text-muted-foreground">KoGidi:</p>
              <div className="p-3 bg-primary/10 rounded-lg">
                <p>{response}</p>
              </div>
            </div>
          )}
          
          {!transcript && !interimTranscript && !response && (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">{t('voice.examples')}</p>
              <ul className="space-y-2">
                {exampleQuestions.map((question, index) => (
                  <li key={index} className="p-2 bg-white rounded-lg shadow-sm text-sm">
                    "{question}"
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        
        <div className="flex flex-col items-center justify-center gap-4">
          <Button
            ref={micButtonRef}
            onClick={toggleListening}
            disabled={isProcessing}
            size="lg"
            className={`rounded-full h-16 w-16 ${
              isListening 
                ? 'bg-primary animate-pulse-light hover:bg-primary/90'
                : 'bg-muted hover:bg-muted/90'
            }`}
          >
            {isListening ? <Mic size={24} /> : <MicOff size={24} />}
          </Button>
          <p className="text-sm text-muted-foreground">
            {isListening ? t('voice.listening') : t('voice.speak')}
          </p>
        </div>
        
        <AlertDialogDescription className="text-center text-xs text-muted-foreground mt-2">
          {t('voice.tapToSpeak')}
        </AlertDialogDescription>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default VoiceAssistant;
