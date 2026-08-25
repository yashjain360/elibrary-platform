'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, Phone, BookOpen, RefreshCw } from 'lucide-react';
import { User } from '@/types';

interface LibriAIChatWidgetProps {
  user: User | null;
  onOpenLibrarianChat: () => void;
}

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  suggestions?: string[];
}

export default function LibriAIChatWidget({ user, onOpenLibrarianChat }: LibriAIChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      sender: 'bot',
      text: `Hello ${user ? user.name : 'there'}! I am **LibriAI**, your 24/7 academic research companion. How can I assist your studies or book search today?`,
      suggestions: [
        'What are the library timings and fine rules?',
        'Recommend physics books for Class 10/12',
        'Summarize Wings of Fire',
        'How to cite a book in APA format',
      ],
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || input.trim();
    if (!query || isLoading) return;

    const userMsg: Message = {
      id: 'usr-' + Date.now(),
      sender: 'user',
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          userContext: {
            name: user?.name,
            role: user?.role,
            className: user?.className,
            subject: user?.subject,
          },
        }),
      });

      const data = await res.json();

      const botMsg: Message = {
        id: 'bot-' + Date.now(),
        sender: 'bot',
        text: data.answer || 'I am ready to help you with your library queries!',
        suggestions: data.suggestions,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        {
          id: 'bot-err-' + Date.now(),
          sender: 'bot',
          text: 'I am temporarily experiencing network connectivity. Please reach out to Mr. Tryambk (+91 70074 16512) directly.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-3.5 right-3.5 sm:bottom-6 sm:right-6 z-50 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-[#6D28D9] via-[#EC4899] to-[#F59E0B] text-white shadow-xl flex items-center justify-center cursor-pointer border-2 border-white hover:scale-110 active:scale-95 transition-all animate-bounce"
        aria-label="Open LibriAI Library Assistant"
      >
        {isOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Bot className="w-5 h-5 sm:w-7 sm:h-7" />}
      </button>

      {/* Chat Panel Drawer */}
      {isOpen && (
        <div className="fixed bottom-16 sm:bottom-24 right-3.5 sm:right-6 z-50 w-[calc(100vw-28px)] sm:w-96 h-[480px] sm:h-[520px] max-h-[78vh] bg-[#F6F1E4] dark:bg-[#0D1526] text-stone-900 dark:text-white rounded-2xl sm:rounded-3xl shadow-2xl border-2 border-purple-900/20 dark:border-amber-500/30 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#6D28D9] to-[#4C1D95] text-white p-4 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center font-bold">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm leading-tight flex items-center gap-1.5 font-sans tracking-tight">
                  Ask LibriAI <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                </h3>
                <span className="text-[10px] text-purple-200 block">Sunbeam Sarnath Study Copilot</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white p-1">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`p-3.5 rounded-2xl max-w-[85%] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#6D28D9] text-white rounded-br-none shadow-sm'
                      : 'bg-white dark:bg-slate-900 border border-purple-900/10 dark:border-white/10 text-stone-900 dark:text-purple-100 rounded-bl-none shadow-sm'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>

                {/* Query suggestions pills */}
                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {msg.suggestions.map((sug) => (
                      <button
                        key={sug}
                        onClick={() => handleSendMessage(sug)}
                        className="text-[11px] bg-purple-100 dark:bg-purple-950/80 text-purple-900 dark:text-amber-300 font-semibold px-2.5 py-1 rounded-full border border-purple-300/40 hover:bg-purple-200 cursor-pointer transition-colors"
                      >
                        {sug}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2 text-stone-500 dark:text-stone-400 italic text-xs">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-purple-600" />
                <span>LibriAI is searching library records...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Talk to human librarian fallback button */}
          <div className="px-4 py-2 bg-amber-50 dark:bg-slate-800/80 border-t border-amber-200/50 dark:border-slate-700 flex items-center justify-between text-[11px]">
            <span className="text-stone-600 dark:text-purple-300 font-medium">Need physical desk assistance?</span>
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenLibrarianChat();
              }}
              className="text-purple-800 dark:text-amber-400 font-extrabold flex items-center gap-1 hover:underline"
            >
              <Phone className="w-3 h-3" /> Talk to Librarian
            </button>
          </div>

          {/* Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-white dark:bg-slate-900 border-t border-purple-900/10 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question or search book..."
              className="flex-1 bg-purple-50/50 dark:bg-slate-800 text-stone-900 dark:text-white px-3.5 py-2 rounded-full text-xs outline-none border border-purple-900/15 focus:border-purple-600"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="w-8 h-8 rounded-full bg-purple-800 text-white flex items-center justify-center disabled:opacity-40 cursor-pointer shadow"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
