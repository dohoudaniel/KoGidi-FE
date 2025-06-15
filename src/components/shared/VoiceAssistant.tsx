
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from "@/components/ui/button";
import { Mic, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from '@/components/ui/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';

interface VoiceAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

// Example questions by language
const exampleQuestions: Record<string, string[]> = {
  en: [
    "What is photosynthesis?",
    "How do I solve this equation?",
    "Translate 'Hello' to Yoruba"
  ],
  yo: [
    "Kini photosynthesis?",
    "Bawo ni mo ṣe le yanju ìṣiro yii?",
    "Tumọ 'Pẹlẹ' si Gẹẹsi"
  ],
  ig: [
    "Gịnị bụ photosynthesis?",
    "Kedu ka m ga-esi dozie mgbakọ a?",
    "Tụgharịa 'Nnọọ' na Bekee"
  ],
  ha: [
    "Mene ne photosynthesis?",
    "Yaya zan warware wannan lissafi?",
    "Fassara 'Sannu' zuwa Turanci"
  ]
};

const VoiceAssistant = ({ isOpen, onClose }: VoiceAssistantProps) => {
  const { t, i18n } = useTranslation();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Hardcoded API key
  const apiKey = 'AIzaSyCe1pqmhmX-WyubjoPUp0ySA6rQUOz74_8';
  
  const currentLanguage = i18n.language || 'en';
  const questions = exampleQuestions[currentLanguage] || exampleQuestions.en;
  
  useEffect(() => {
    if (!isOpen) {
      setIsListening(false);
      setTranscript('');
      setResponse('');
      setIsProcessing(false);
    }
  }, [isOpen]);
  
  const handleListenClick = () => {
    if (!isListening) {
      startListening();
    } else {
      stopListening();
    }
  };
  
  const startListening = () => {
    setIsListening(true);
    setTranscript('');
    setResponse('');
    
    // Simulate recording with Web Speech API
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.lang = currentLanguage;
      recognition.continuous = false;
      recognition.interimResults = false;
      
      recognition.onresult = (event) => {
        const speechResult = event.results[0][0].transcript;
        setTranscript(speechResult);
        processQuery(speechResult);
      };
      
      recognition.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
        toast({
          title: t('voice.error', 'Speech Recognition Error'),
          description: t('voice.errorDescription', 'There was a problem with speech recognition. Please try again.'),
          variant: "destructive",
        });
      };
      
      recognition.onend = () => {
        setIsListening(false);
      };
      
      recognition.start();
    } else {
      // Fallback for browsers without Web Speech API
      setTimeout(() => {
        setIsListening(false);
        toast({
          title: t('voice.notSupported', 'Feature Not Supported'),
          description: t('voice.notSupportedDescription', 'Your browser does not support speech recognition.'),
          variant: "destructive",
        });
      }, 1000);
    }
  };
  
  const stopListening = () => {
    setIsListening(false);
    
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.stop();
    }
  };
  
  const processQuery = async (query: string) => {
    setIsProcessing(true);
    setResponse(t('voice.thinking', 'Thinking...'));
    
    try {
      console.log('Sending voice query to Google Gemini 2.0 Flash API:', query);
      
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are KoGidi AI Assistant, a helpful educational assistant for the KoGidi learning platform. Provide a clear, concise, and educational response to this question. Keep responses under 200 words for voice delivery. User question: ${query}`
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 300,
          }
        }),
      });

      console.log('Voice API Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Voice API Error:', errorText);
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      console.log('Voice API Response:', data);
      
      const assistantResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not generate a response.';
      
      setResponse(assistantResponse);
      
      // Text to speech
      if ('speechSynthesis' in window) {
        const speech = new SpeechSynthesisUtterance(assistantResponse);
        speech.lang = currentLanguage;
        speech.rate = 0.9;
        speech.pitch = 1;
        window.speechSynthesis.speak(speech);
      }
    } catch (error) {
      console.error('Voice processing error:', error);
      const errorMessage = t('voice.responses.default', 'I\'m sorry, I encountered an error processing your question. Could you try asking something else?');
      setResponse(errorMessage);
      
      toast({
        title: 'Voice Processing Error',
        description: 'Failed to process your voice query. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsProcessing(false);
    }
  };
  
  const handleQuestionClick = (question: string) => {
    setTranscript(question);
    processQuery(question);
  };
  
  return (
    <div className="bg-white rounded-lg shadow-lg w-full max-w-sm sm:max-w-md md:max-w-lg h-[600px] max-h-[90vh] flex flex-col">
      <div className="flex justify-between items-center p-4 border-b flex-shrink-0">
        <h3 className="font-semibold text-lg flex items-center">
          <Mic className="mr-2 h-5 w-5 text-kogidi-green" />
          {t('voice.assistant', 'Voice Assistant')}
        </h3>
        <Button 
          variant="ghost" 
          size="sm" 
          className="rounded-full h-8 w-8 p-0" 
          onClick={onClose}
          aria-label="Close"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </Button>
      </div>
      
      <ScrollArea className="flex-1 min-h-0">
        <div className="p-4 space-y-4">
          <div>
            <h4 className="font-medium mb-2">{currentLanguage}</h4>
            <p className="text-sm text-muted-foreground mb-2">
              {t('voice.tryAsking', 'Try asking:')}
            </p>
            
            <div className="space-y-2">
              {questions.map((question, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full justify-start text-left text-sm"
                    onClick={() => handleQuestionClick(question)}
                    disabled={isListening || isProcessing}
                  >
                    "{question}"
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
          
          {transcript && (
            <div className="p-3 bg-muted rounded-md">
              <p className="text-sm font-medium">{t('voice.query', 'Your question:')}</p>
              <p className="text-sm">{transcript}</p>
            </div>
          )}
          
          {response && (
            <motion.div
              className="p-3 bg-kogidi-green/10 text-kogidi-dark rounded-md"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-sm font-medium">KoGidi:</p>
              <p className="text-sm whitespace-pre-wrap">{response}</p>
            </motion.div>
          )}
        </div>
      </ScrollArea>
      
      <div className="p-4 border-t flex-shrink-0">
        <Button
          variant={isListening ? "destructive" : "brand"}
          className="w-full"
          onClick={handleListenClick}
          disabled={isProcessing}
        >
          {isListening 
            ? t('voice.listening', 'Listening...') 
            : isProcessing 
            ? 'Processing...'
            : t('voice.tapToSpeak', 'Tap to speak')
          }
        </Button>
      </div>
    </div>
  );
};

export default VoiceAssistant;
