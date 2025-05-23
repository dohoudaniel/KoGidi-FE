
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
import { Mic, MicOff, Loader2 } from "lucide-react";
import { voiceAssistant } from '@/services/voiceAssistant';
import LanguageSelector from './LanguageSelector';
import { useAppContext } from '@/contexts/AppContext';
import { useToast } from '@/hooks/use-toast';

interface VoiceAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

const VoiceAssistant = ({ isOpen, onClose }: VoiceAssistantProps) => {
  const { t, i18n } = useTranslation();
  const { user } = useAppContext();
  const { toast } = useToast();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const micButtonRef = useRef<HTMLButtonElement>(null);
  
  // Example questions according to language
  const exampleQuestions = t('voice.exampleQuestions', { returnObjects: true }) as string[];
  
  useEffect(() => {
    if (isOpen) {
      // Initialize voice assistant
      voiceAssistant.setLanguage(i18n.language === 'en' ? 'en-NG' : i18n.language);
      
      // Set up event listeners for voice recognition
      voiceAssistant.onResult = handleResult;
      voiceAssistant.onInterim = handleInterim;
      voiceAssistant.onStart = () => setIsListening(true);
      voiceAssistant.onEnd = () => setIsListening(false);
      voiceAssistant.onError = (error) => {
        console.error(error);
        toast({
          title: t('voice.error'),
          description: error,
          variant: "destructive",
        });
        setIsListening(false);
      };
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
      if (voiceAssistant.synthesis && isSpeaking) {
        voiceAssistant.synthesis.cancel();
      }
    };
  }, [isOpen, i18n.language, toast, t, isSpeaking]);
  
  const handleResult = async (finalTranscript: string) => {
    setTranscript(finalTranscript);
    setInterimTranscript('');
    
    // Process the transcript
    if (finalTranscript) {
      setIsProcessing(true);
      try {
        const aiResponse = await voiceAssistant.processInput(finalTranscript);
        setResponse(aiResponse);
        
        // Speak the response
        setIsSpeaking(true);
        voiceAssistant.speak(aiResponse, {
          onEnd: () => setIsSpeaking(false),
          language: i18n.language === 'en' ? 'en-NG' : i18n.language
        });
      } catch (error) {
        console.error('Error processing input:', error);
        toast({
          title: t('voice.processingError'),
          description: t('voice.tryAgain'),
          variant: "destructive",
        });
      } finally {
        setIsProcessing(false);
      }
    }
  };
  
  const handleInterim = (text: string) => {
    setInterimTranscript(text);
  };
  
  const toggleListening = () => {
    if (isListening) {
      voiceAssistant.stopListening();
      setIsListening(false);
    } else {
      voiceAssistant.startListening();
      setIsListening(true);
    }
  };
  
  const handleExampleClick = async (question: string) => {
    setTranscript(question);
    setInterimTranscript('');
    setIsProcessing(true);
    
    try {
      const aiResponse = await voiceAssistant.processInput(question);
      setResponse(aiResponse);
      
      // Speak the response
      setIsSpeaking(true);
      voiceAssistant.speak(aiResponse, {
        onEnd: () => setIsSpeaking(false),
        language: i18n.language === 'en' ? 'en-NG' : i18n.language
      });
    } catch (error) {
      console.error('Error processing example question:', error);
      toast({
        title: t('voice.processingError'),
        description: t('voice.tryAgain'),
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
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
              <p className="text-sm text-muted-foreground">{t('voice.youSaid')}:</p>
              <p className="p-3 bg-white rounded-lg shadow-sm">{transcript}</p>
            </div>
          )}
          
          {interimTranscript && (
            <div className="mb-4">
              <p className="text-sm text-muted-foreground">{t('voice.listening')}...</p>
              <p className="p-3 bg-white/50 rounded-lg animate-pulse-light">{interimTranscript}</p>
            </div>
          )}
          
          {isProcessing && (
            <div className="mb-4 text-center py-4">
              <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
              <p className="mt-2 text-sm text-muted-foreground">{t('voice.processing')}</p>
            </div>
          )}
          
          {response && (
            <div className="mb-4">
              <p className="text-sm text-muted-foreground">{t('app.name')}:</p>
              <div className={`p-3 bg-primary/10 rounded-lg ${isSpeaking ? 'ring-2 ring-primary/20 animate-pulse-light' : ''}`}>
                <p>{response}</p>
              </div>
            </div>
          )}
          
          {!transcript && !interimTranscript && !response && !isProcessing && (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">{t('voice.examples')}</p>
              <ul className="space-y-2">
                {exampleQuestions.map((question, index) => (
                  <li 
                    key={index} 
                    className="p-2 bg-white rounded-lg shadow-sm text-sm cursor-pointer hover:bg-primary/5 transition-colors"
                    onClick={() => handleExampleClick(question)}
                  >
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
            disabled={isProcessing || isSpeaking}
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
