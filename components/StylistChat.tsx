import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, X, Send, Loader2, ShoppingBag } from 'lucide-react';
import { getStylistRecommendations } from '../services/geminiService';
import { StylistResponse, LoadingState } from '../types';

interface StylistChatProps {
  isOpen: boolean;
  onClose: () => void;
  onRecommend: (response: StylistResponse) => void;
}

export const StylistChat: React.FC<StylistChatProps> = ({ isOpen, onClose, onRecommend }) => {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);
  const [conversation, setConversation] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      if (conversation.length === 0) {
        setConversation([{
          role: 'ai',
          text: "Hi! I'm Sunny, your personal stylist. 🌻 Tell me about your mood, an event you're attending, or what vibes you're feeling today!"
        }]);
      }
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversation]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || status === LoadingState.LOADING) return;

    const userMessage = query;
    setQuery('');
    setConversation(prev => [...prev, { role: 'user', text: userMessage }]);
    setStatus(LoadingState.LOADING);

    try {
      const response = await getStylistRecommendations(userMessage);
      setConversation(prev => [...prev, { role: 'ai', text: response.stylistComment }]);
      setStatus(LoadingState.SUCCESS);
      onRecommend(response);
    } catch (error) {
      setConversation(prev => [...prev, { role: 'ai', text: "Oh no! I lost my train of thought. Can you try asking me again?" }]);
      setStatus(LoadingState.ERROR);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center pointer-events-none">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-natural-900/20 backdrop-blur-sm pointer-events-auto" onClick={onClose} />

      {/* Chat Modal */}
      <div className="pointer-events-auto w-full sm:w-[450px] h-[80vh] sm:h-[600px] bg-white sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden transition-all animate-[slideUp_0.3s_ease-out]">
        {/* Header */}
        <div className="p-4 bg-natural-50 border-b border-natural-100 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-sage-500 flex items-center justify-center text-white shadow-md">
              <Sparkles size={20} />
            </div>
            <div>
              <h3 className="font-serif font-semibold text-natural-800">Sunny</h3>
              <p className="text-xs text-natural-500 uppercase tracking-wider">AI Personal Shopper</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-natural-200 rounded-full text-natural-500 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
          {conversation.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-natural-800 text-white rounded-tr-none' 
                  : 'bg-natural-50 text-natural-800 border border-natural-100 rounded-tl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {status === LoadingState.LOADING && (
            <div className="flex justify-start">
              <div className="bg-natural-50 border border-natural-100 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
                <Loader2 className="animate-spin text-sage-500" size={16} />
                <span className="text-xs text-natural-500">Finding the perfect vibe...</span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-natural-100 bg-white">
          <form onSubmit={handleSubmit} className="relative">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="I need a cozy outfit for a cabin trip..."
              className="w-full pl-4 pr-12 py-3.5 bg-natural-50 border border-natural-200 rounded-full focus:outline-none focus:ring-2 focus:ring-sage-500 focus:border-transparent text-sm text-natural-800 placeholder:text-natural-400 shadow-inner"
              disabled={status === LoadingState.LOADING}
            />
            <button 
              type="submit"
              disabled={!query.trim() || status === LoadingState.LOADING}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-sage-600 text-white rounded-full hover:bg-sage-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};