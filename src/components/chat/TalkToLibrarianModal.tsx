'use client';

import React, { useState, useEffect, useRef } from 'react';
import { X, Send, UserCheck, MessageSquare, Phone, Mail, ShieldCheck } from 'lucide-react';
import { User, ChatMessage } from '@/types';

interface TalkToLibrarianModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
  onOpenLogin: () => void;
}

export default function TalkToLibrarianModal({
  isOpen,
  onClose,
  currentUser,
  onOpenLogin,
}: TalkToLibrarianModalProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [selectedUser, setSelectedUser] = useState<string>('student');
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const isLibrarian = currentUser?.role === 'admin';

  useEffect(() => {
    if (!isOpen) return;

    if (!currentUser) return;

    setLoading(true);
    const targetQuery = isLibrarian ? '' : `?username=${currentUser.username}`;
    fetch(`/api/chat${targetQuery}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.messages) setMessages(data.messages);
      })
      .catch(console.error)
      .finally(() => setLoading(false));

    if (isLibrarian) {
      fetch('/api/users')
        .then((res) => res.json())
        .then((data) => {
          if (data.users) {
            const nonAdmins = data.users.filter((u: User) => u.role !== 'admin');
            setAllUsers(nonAdmins);
            if (nonAdmins.length > 0) setSelectedUser(nonAdmins[0].username);
          }
        });
    }
  }, [isOpen, currentUser, isLibrarian]);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!isOpen) return null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !currentUser) return;

    const recipient = isLibrarian ? selectedUser : '111';

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          senderUsername: currentUser.username,
          senderName: currentUser.name,
          senderRole: currentUser.role,
          recipientUsername: recipient,
          text: inputText.trim(),
        }),
      });

      const data = await res.json();
      if (data.success && data.message) {
        setMessages((prev) => [...prev, data.message]);
        setInputText('');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filteredMessages = isLibrarian
    ? messages.filter(
        (m) =>
          m.senderUsername.toLowerCase() === selectedUser.toLowerCase() ||
          m.recipientUsername.toLowerCase() === selectedUser.toLowerCase()
      )
    : messages;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[85vh] bg-[#F6F1E4] dark:bg-[#0D1526] text-stone-900 dark:text-white rounded-3xl shadow-2xl border border-purple-900/20 dark:border-amber-500/30 flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-purple-800 to-indigo-900 text-white p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center font-bold">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg font-sans tracking-tight">
                {isLibrarian ? 'Librarian Multi-User Desk Inbox' : 'Direct Chat with Head Librarian'}
              </h3>
              <p className="text-xs text-amber-300">
                Mr. Tryambk Upadhyay (+91 70074 16512 | tryambkupadhyay@gmail.com)
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-white/80 hover:text-white cursor-pointer">
            <X className="w-6 h-6" />
          </button>
        </div>

        {!currentUser ? (
          <div className="p-8 text-center space-y-4">
            <UserCheck className="w-12 h-12 text-amber-500 mx-auto" />
            <h4 className="font-extrabold text-lg">Please Log In to Message the Librarian</h4>
            <p className="text-xs text-stone-600 dark:text-stone-300 max-w-md mx-auto">
              Students and staff can ask about reserved book pickups, curriculum reference kits, and loan extensions.
            </p>
            <button
              onClick={() => {
                onClose();
                onOpenLogin();
              }}
              className="px-6 py-2.5 bg-amber-500 font-extrabold text-xs text-stone-950 rounded-full cursor-pointer shadow"
            >
              Open Login Portal
            </button>
          </div>
        ) : (
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-[380px]">
            {/* Librarian Left Sidebar: Users List */}
            {isLibrarian && (
              <div className="w-full md:w-64 bg-white/70 dark:bg-slate-900 border-r border-purple-900/10 overflow-y-auto p-2 space-y-1">
                <div className="p-2 text-[11px] font-bold text-stone-500 uppercase tracking-wider">
                  Students & Staff ({allUsers.length})
                </div>
                {allUsers.map((u) => (
                  <button
                    key={u.username}
                    onClick={() => setSelectedUser(u.username)}
                    className={`w-full text-left p-2.5 rounded-xl text-xs transition-colors flex flex-col ${
                      selectedUser === u.username
                        ? 'bg-purple-800 text-white font-bold'
                        : 'hover:bg-purple-50 dark:hover:bg-slate-800 text-stone-800 dark:text-purple-200'
                    }`}
                  >
                    <span>{u.name}</span>
                    <span className="text-[10px] opacity-75">
                      {u.roleLabel} • ID: {u.username}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* Chat Body & Messages */}
            <div className="flex-1 flex flex-col justify-between bg-[#F6F1E4] dark:bg-[#0D1526]">
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {filteredMessages.length === 0 ? (
                  <div className="text-center py-12 text-stone-500 dark:text-stone-400 text-xs">
                    No messages in this thread yet. Send a greeting to start!
                  </div>
                ) : (
                  filteredMessages.map((m) => {
                    const isMe = m.senderUsername === currentUser.username;
                    return (
                      <div
                        key={m.id}
                        className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`p-3 rounded-2xl max-w-[80%] text-xs leading-relaxed ${
                            isMe
                              ? 'bg-purple-800 text-white rounded-br-none'
                              : 'bg-white dark:bg-slate-900 border border-purple-900/10 text-stone-900 dark:text-white rounded-bl-none shadow-sm'
                          }`}
                        >
                          <p>{m.text}</p>
                          <span className="block text-[9px] opacity-75 mt-1 text-right">
                            {m.senderName} • {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={chatBottomRef} />
              </div>

              {/* Compose Form */}
              <form
                onSubmit={handleSend}
                className="p-3 bg-white dark:bg-slate-900 border-t border-purple-900/10 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type your message to the librarian..."
                  className="flex-1 bg-purple-50/50 dark:bg-slate-800 text-stone-900 dark:text-white px-4 py-2.5 rounded-full text-xs outline-none border border-purple-900/15"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="px-5 py-2.5 rounded-full bg-purple-800 hover:bg-purple-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-40 shadow"
                >
                  <Send className="w-3.5 h-3.5" /> Send
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
