'use client';

import React, { useState } from 'react';
import { ApplicantProfile } from '@janpass/contracts';
import { apiClient, ApiError } from '@/lib/api-client';
import { formatINR } from '@/lib/utils';
import {
  Send,
  User,
  Bot,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  RefreshCw,
  Mic,
  MicOff,
} from 'lucide-react';

interface ConversationalOnboardingProps {
  onSubmit: (profile: ApplicantProfile) => void;
  isLoading: boolean;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
}

const SAMPLE_PROMPTS = [
  'Mera naam Ramesh hai, Nagpur se hoon, SC category. Ek chhota repair shop start karna hai ₹1 Lakh ka, income 1.8 Lakh hai.',
  'I am Savitri from Varanasi, SC woman entrepreneur. I need ₹1.25 Lakh loan to expand my tailoring shop, annual income ₹2.4 Lakh.',
  'I am an SC engineering student from Bhopal. Need ₹4 Lakh loan for my B.Tech course fees. Family income ₹3 Lakh.',
];

export const ConversationalOnboarding: React.FC<ConversationalOnboardingProps> = ({
  onSubmit,
  isLoading,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Namaste! I am the JAN-PASS AI Assistant. You can speak or type freely in English, Hindi, or Hinglish about your loan requirement, location, and family income. I will structure your profile for official government scheme matching.',
    },
  ]);

  const [inputMessage, setInputMessage] = useState<string>('');
  const [isExtracting, setIsExtracting] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [extractedProfile, setExtractedProfile] = useState<ApplicantProfile | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text) return;

    setErrorMsg(null);
    const userMsg: ChatMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsExtracting(true);

    try {
      const res = await apiClient.extractProfileFromMessage(text, extractedProfile || undefined);
      setExtractedProfile(res.extracted_profile);

      const botReply: ChatMessage = {
        id: `bot_${Date.now()}`,
        sender: 'assistant',
        text: res.next_suggested_question
          ? `${res.ai_summary}\n\n${res.next_suggested_question}`
          : `${res.ai_summary}\n\nYour profile is ready! Click "Find My Eligible Schemes" below to run the deterministic rules engine.`,
      };
      setMessages((prev) => [...prev, botReply]);
    } catch (err: any) {
      if (err instanceof ApiError) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg('Unable to parse conversational input. Please try again or switch to Guided Form.');
      }
    } finally {
      setIsExtracting(false);
    }
  };

  const toggleVoiceListening = () => {
    if (typeof window === 'undefined') return;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setErrorMsg('Voice input is not supported in this browser. Please type your message.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'hi-IN'; // Hindi (India) & Hinglish
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInputMessage(transcript);
          handleSendMessage(transcript);
        }
      };

      recognition.onerror = () => {
        setIsListening(false);
        setErrorMsg('Voice recognition ended. You can type in the box directly.');
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (err) {
      setIsListening(false);
      setErrorMsg('Microphone permission required for voice input.');
    }
  };

  const handleProceed = () => {
    if (extractedProfile) {
      onSubmit(extractedProfile);
    }
  };

  return (
    <div className="p-5 sm:p-8 space-y-6">
      {/* Sample Quick Prompts */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-slate-600 block">
          Try a sample conversation (Click to test):
        </span>
        <div className="flex flex-wrap gap-2">
          {SAMPLE_PROMPTS.map((p, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleSendMessage(p)}
              className="text-left text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 p-2 rounded-lg border border-slate-200 transition-colors"
            >
              &ldquo;{p.slice(0, 55)}...&rdquo;
            </button>
          ))}
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Chat Messages Log */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 max-h-72 overflow-y-auto">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex items-start gap-2.5 text-xs sm:text-sm ${
              m.sender === 'user' ? 'flex-row-reverse' : ''
            }`}
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                m.sender === 'user' ? 'bg-gov-blue text-white' : 'bg-amber-100 text-amber-900'
              }`}
            >
              {m.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`p-3 rounded-xl max-w-[85%] whitespace-pre-line leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-gov-blue text-white rounded-tr-none'
                  : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none shadow-sm'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}

        {isExtracting && (
          <div className="flex items-center gap-2 text-xs text-slate-500 italic p-2">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-gov-blue" />
            <span>AI Assistant is structuring your profile against canonical schema...</span>
          </div>
        )}
      </div>

      {/* Message Input Box & Voice Button */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="flex items-center gap-2"
      >
        <button
          type="button"
          onClick={toggleVoiceListening}
          className={`p-2.5 rounded-lg border transition-colors flex items-center justify-center ${
            isListening
              ? 'bg-red-500 text-white border-red-600 animate-pulse'
              : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
          }`}
          title={isListening ? 'Listening... Speak now' : 'Click to Speak in Hindi / English'}
        >
          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>

        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder={isListening ? 'Listening to voice...' : "Type or speak (e.g. 'Mera naam Ramesh hai, Nagpur SC...')"}
          className="flex-1 p-2.5 border border-slate-300 rounded-lg text-xs sm:text-sm focus:ring-2 focus:ring-amber-500"
          disabled={isExtracting || isLoading}
        />
        <button
          type="submit"
          disabled={!inputMessage.trim() || isExtracting || isLoading}
          className="bg-gov-blue hover:bg-blue-900 disabled:opacity-50 text-white px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1.5"
        >
          <Send className="w-4 h-4" />
          <span>Send</span>
        </button>
      </form>

      {/* Live Extracted Canonical Profile Card */}
      {extractedProfile && (
        <div className="bg-emerald-50/70 border border-emerald-300 rounded-xl p-4 sm:p-5 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-emerald-200 pb-2">
            <div className="flex items-center gap-2 text-emerald-950 font-bold text-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>Extracted Canonical ApplicantProfile</span>
            </div>
            <span className="text-[11px] font-bold bg-emerald-200/80 text-emerald-900 px-2 py-0.5 rounded">
              Ready for Rules Engine
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-slate-700">
            <div>
              <span className="text-slate-500 text-[11px] block">Social Category</span>
              <strong className="text-slate-900 font-bold">
                {extractedProfile.identity.social_category.value}
              </strong>
            </div>
            <div>
              <span className="text-slate-500 text-[11px] block">Age / Gender</span>
              <strong className="text-slate-900 font-bold">
                {extractedProfile.identity.age.value} Yrs / {extractedProfile.identity.gender.value}
              </strong>
            </div>
            <div>
              <span className="text-slate-500 text-[11px] block">Location</span>
              <strong className="text-slate-900 font-bold">
                {extractedProfile.identity.district.value}, {extractedProfile.identity.state.value}
              </strong>
            </div>
            <div>
              <span className="text-slate-500 text-[11px] block">Annual Income</span>
              <strong className="text-slate-900 font-bold">
                {extractedProfile.financial.annual_family_income.value
                  ? formatINR(extractedProfile.financial.annual_family_income.value)
                  : 'Uncertain / Unknown'}
              </strong>
            </div>
          </div>

          <div className="pt-2 border-t border-emerald-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div className="text-xs text-emerald-900">
              Target Goal: <strong>{extractedProfile.life_goal.replace('_', ' ').toUpperCase()}</strong> • Est. Cost: <strong>{formatINR(extractedProfile.financial.proposed_project_cost.value || 100000)}</strong>
            </div>

            <button
              onClick={handleProceed}
              disabled={isLoading}
              className="bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2 rounded-lg text-xs sm:text-sm font-bold shadow-sm flex items-center gap-2 transition-colors"
            >
              <span>Find My Eligible Schemes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
