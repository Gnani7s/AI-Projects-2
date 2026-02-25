/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Menu, 
  Search, 
  Star, 
  Plus, 
  Mail, 
  Video, 
  User,
  Archive,
  Trash2,
  Clock,
  Send,
  ChevronLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

interface Email {
  id: string;
  sender: string;
  avatar: string;
  subject: string;
  preview: string;
  time: string;
  isUnread: boolean;
  isStarred: boolean;
  color: string;
}

// --- Mock Data ---

const INITIAL_EMAILS: Email[] = [
  {
    id: '1',
    sender: 'Uber One',
    avatar: 'U',
    subject: 'Join Uber One and share bene...',
    preview: 'Add an additional adult and teen to your Uber One membership for no extra cost. Start sharing today!',
    time: '8:07 am',
    isUnread: true,
    isStarred: false,
    color: 'bg-zinc-700'
  },
  {
    id: '2',
    sender: 'LinkedIn Sales Navigator',
    avatar: 'L',
    subject: 'You\'re so close, Gnanendra! Ju...',
    preview: 'Your free month of Sales Navigator is waiting. See who\'s viewing your profile and reach out directly.',
    time: '7:33 am',
    isUnread: true,
    isStarred: true,
    color: 'bg-pink-600'
  },
  {
    id: '3',
    sender: 'Trello',
    avatar: 'T',
    subject: 'Changes to your Trello subscri...',
    preview: 'Your subscription has ended. Hi Gnanendra, we wanted to let you know that your Trello Gold has expired.',
    time: '24 Feb',
    isUnread: true,
    isStarred: false,
    color: 'bg-emerald-600'
  },
  {
    id: '4',
    sender: 'Tactiq',
    avatar: 'T',
    subject: 'Congratulations! You transcrib...',
    preview: 'Turn your transcript into key takeaways with our new AI features. Check out your latest meeting notes.',
    time: '24 Feb',
    isUnread: true,
    isStarred: true,
    color: 'bg-zinc-700'
  },
  {
    id: '5',
    sender: 'LinkedIn',
    avatar: 'L',
    subject: 'Gnanendra, add Kasturi BM',
    preview: 'Final Year Information Science & Engineering student at BMS Institute of Technology and Management.',
    time: '24 Feb',
    isUnread: true,
    isStarred: false,
    color: 'bg-zinc-700'
  },
  {
    id: '6',
    sender: 'Microsoft via LinkedIn',
    avatar: 'M',
    subject: 'February 2026',
    preview: 'What\'s on your list of health care career goals for this year? Explore new opportunities at Microsoft.',
    time: '24 Feb',
    isUnread: true,
    isStarred: false,
    color: 'bg-emerald-700'
  },
  {
    id: '7',
    sender: 'Deb at Zapier',
    avatar: 'D',
    subject: 'Welcome to Zapier!',
    preview: 'Let\'s get you started with your first automation. It only takes a few minutes to save hours of work.',
    time: '23 Feb',
    isUnread: false,
    isStarred: false,
    color: 'bg-orange-600'
  }
];

// --- Components ---

const EmailItem: React.FC<{ email: Email; onToggleStar: (id: string) => void }> = ({ email, onToggleStar }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative flex items-start gap-4 p-4 hover:bg-white/5 transition-colors cursor-pointer border-b border-white/5"
    >
      {/* Avatar */}
      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-lg shrink-0 ${email.color}`}>
        {email.avatar}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center mb-0.5">
          <h3 className={`text-[17px] truncate ${email.isUnread ? 'font-bold text-white' : 'font-medium text-zinc-300'}`}>
            {email.sender}
          </h3>
          <div className="flex items-center gap-2 shrink-0">
            <span className={`text-xs ${email.isUnread ? 'text-indigo-400 font-bold' : 'text-zinc-500'}`}>
              {email.time}
            </span>
            {email.isUnread && (
              <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
            )}
          </div>
        </div>
        
        <h4 className={`text-[15px] truncate mb-1 ${email.isUnread ? 'font-semibold text-zinc-100' : 'text-zinc-400'}`}>
          {email.subject}
        </h4>
        
        <p className="text-[14px] text-zinc-500 line-clamp-2 leading-snug">
          {email.preview}
        </p>
      </div>

      {/* Star Icon - Increased touch target to 48px */}
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onToggleStar(email.id);
        }}
        className="w-12 h-12 -mr-2 -mt-2 flex items-center justify-center text-zinc-500 hover:text-yellow-400 transition-colors active:scale-90"
        aria-label={email.isStarred ? "Unstar email" : "Star email"}
      >
        <Star 
          size={20} 
          fill={email.isStarred ? "currentColor" : "none"} 
          className={email.isStarred ? "text-yellow-400" : ""}
        />
      </button>
    </motion.div>
  );
};

export default function App() {
  const [emails, setEmails] = useState<Email[]>(INITIAL_EMAILS);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleStar = (id: string) => {
    setEmails(prev => prev.map(email => 
      email.id === id ? { ...email, isStarred: !email.isStarred } : email
    ));
  };

  return (
    <div className="min-h-screen bg-[#0F1115] text-zinc-100 font-sans selection:bg-indigo-500/30">
      {/* Top Search Bar with improved padding */}
      <header className="sticky top-0 z-20 bg-[#0F1115]/80 backdrop-blur-md px-4 pt-6 pb-4">
        <div className="max-w-3xl mx-auto">
          <div className="relative flex items-center bg-[#1E2128] rounded-full px-4 h-14 shadow-lg border border-white/5 group focus-within:ring-2 focus-within:ring-indigo-500/50 transition-all">
            <button className="p-2 text-zinc-400 hover:text-white transition-colors">
              <Menu size={22} />
            </button>
            <input 
              type="text"
              placeholder="Search in emails"
              className="flex-1 bg-transparent border-none outline-none px-3 text-[16px] placeholder:text-zinc-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="w-9 h-9 rounded-full overflow-hidden border border-white/10 cursor-pointer hover:opacity-80 transition-opacity">
              <img 
                src="https://picsum.photos/seed/user/100/100" 
                alt="User profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Email List */}
      <main className="max-w-3xl mx-auto pb-32">
        <AnimatePresence mode="popLayout">
          {emails.map((email) => (
            <EmailItem 
              key={email.id} 
              email={email} 
              onToggleStar={toggleStar} 
            />
          ))}
        </AnimatePresence>
        
        {/* Empty state padding for FAB */}
        <div className="h-20" />
      </main>

      {/* Floating Compose Button - Reduced overlap and improved styling */}
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-24 right-6 z-30 flex items-center gap-3 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-4 rounded-2xl shadow-[0_8px_24px_rgba(79,70,229,0.4)] transition-colors"
      >
        <Plus size={24} />
        <span className="font-semibold text-[16px]">Compose</span>
      </motion.button>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#16191F] border-t border-white/5 px-6 py-3">
        <div className="max-w-3xl mx-auto flex justify-around items-center">
          <button className="flex flex-col items-center gap-1 text-indigo-400 relative">
            <div className="bg-indigo-500/20 px-5 py-1 rounded-full mb-1">
              <Mail size={24} />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider">Mail</span>
            <div className="absolute -top-1 right-2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-[#16191F]">
              99+
            </div>
          </button>
          
          <button className="flex flex-col items-center gap-1 text-zinc-500 hover:text-zinc-300 transition-colors">
            <div className="px-5 py-1 rounded-full mb-1">
              <Video size={24} />
            </div>
            <span className="text-[11px] font-medium uppercase tracking-wider">Meet</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
