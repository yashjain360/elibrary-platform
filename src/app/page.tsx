'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Book, User, AuthorOfMonth, SchoolBulletin, LibraryStats } from '@/types';
import UtilityBar from '@/components/layout/UtilityBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/home/HeroSection';
import MarqueeTicker from '@/components/home/MarqueeTicker';
import SearchSection from '@/components/home/SearchSection';
import ResourceCard from '@/components/home/ResourceCard';
import BookOfTheDay from '@/components/home/BookOfTheDay';
import ReadingChallengeSection from '@/components/home/ReadingChallengeSection';
import AuthorOfTheMonthSection from '@/components/home/AuthorOfTheMonthSection';
import BulletinSection from '@/components/home/BulletinSection';
import DigitalReaderModal from '@/components/reader/DigitalReaderModal';
import TalkToLibrarianModal from '@/components/chat/TalkToLibrarianModal';
import BookRequisitionModal from '@/components/home/BookRequisitionModal';
import ProfileModal from '@/components/layout/ProfileModal';
import LibriAIChatWidget from '@/components/ai/LibriAIChatWidget';
import WhatsAppFloatingButton from '@/components/ui/WhatsAppFloatingButton';
import MotionReveal, { StaggerContainer, StaggerItem } from '@/components/ui/MotionReveal';

export default function HomePage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [stats, setStats] = useState<LibraryStats | null>(null);
  const [books, setBooks] = useState<Book[]>([]);
  const [authors, setAuthors] = useState<AuthorOfMonth[]>([]);
  const [bulletins, setBulletins] = useState<SchoolBulletin[]>([]);

  // Filtering & Search
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals
  const [selectedBookForReader, setSelectedBookForReader] = useState<Book | null>(null);
  const [isLibrarianChatOpen, setIsLibrarianChatOpen] = useState(false);
  const [isRequisitionOpen, setIsRequisitionOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    // 1. Fetch current session & stats
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        if (data.user) setCurrentUser(data.user);
        if (data.stats) setStats(data.stats);
      })
      .catch(console.error);

    // 2. Fetch catalog books
    fetch('/api/books')
      .then((res) => res.json())
      .then((data) => {
        if (data.books) setBooks(data.books);
      })
      .catch(console.error);

    // 3. Fetch Authors of the Month
    fetch('/api/editorial/authors')
      .then((res) => res.json())
      .then((data) => {
        if (data.authors) setAuthors(data.authors);
      })
      .catch(console.error);

    // 4. Fetch School Bulletins
    fetch('/api/editorial/bulletins')
      .then((res) => res.json())
      .then((data) => {
        if (data.bulletins) setBulletins(data.bulletins);
      })
      .catch(console.error);
  }, []);

  // Filtered books
  const filteredBooks = books.filter((b) => {
    const matchesCat = selectedCategory === 'all' || b.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.tag.toLowerCase().includes(q) ||
      b.desc.toLowerCase().includes(q) ||
      (b.rackLocation && b.rackLocation.toLowerCase().includes(q));

    return matchesCat && matchesQuery;
  });

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setCurrentUser(null);
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#0C0B0A] text-stone-900 dark:text-[#F8F6F2] flex flex-col font-sans transition-colors duration-300">
      {/* Top Utility Bar */}
      <UtilityBar
        user={currentUser}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenLogin={() => router.push('/login')}
        onLogout={handleLogout}
      />

      {/* Main Sticky Navbar */}
      <Navbar
        user={currentUser}
        onOpenLibrarianChat={() => setIsLibrarianChatOpen(true)}
        onOpenRequisitionModal={() => setIsRequisitionOpen(true)}
      />

      <main className="flex-1 space-y-6">
        {/* 1. Hero Section */}
        <HeroSection
          stats={stats || undefined}
          user={currentUser}
          onOpenLogin={() => router.push('/login')}
          onOpenRequisition={() => setIsRequisitionOpen(true)}
        />

        {/* 2. Continuous Marquee Ticker */}
        <MarqueeTicker />

        {/* 3. Search & Category Filter Section */}
        <SearchSection
          books={books}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* 4. Catalog Grid Display */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6">
          <MotionReveal direction="up" delay={0.1}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-[#C9A227]">
                  Curated Catalog
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-sans tracking-tight text-stone-900 dark:text-white">
                  {selectedCategory === 'all'
                    ? 'All Academic Resources & Physical Books'
                    : selectedCategory === 'library'
                    ? 'Digital Libraries & National Repositories'
                    : selectedCategory === 'news'
                    ? 'Newspapers & Current Affairs'
                    : selectedCategory === 'ai'
                    ? 'AI Academic Study Tools'
                    : selectedCategory === 'kids'
                    ? 'Kids Learning Zone (Classes 1–5)'
                    : selectedCategory === 'exam'
                    ? 'Exam Corner & Competitive Tests'
                    : 'Teacher Periodicals & Journals'}
                </h2>
              </div>
              <span className="text-xs font-extrabold bg-white dark:bg-[#151412] px-3.5 py-1.5 rounded-full border border-[#C9A227]/30 text-stone-700 dark:text-stone-300 shadow-sm">
                Showing {filteredBooks.length} items
              </span>
            </div>
          </MotionReveal>

          {filteredBooks.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-[#151412] rounded-3xl border border-[#C9A227]/30 p-8 shadow-sm">
              <p className="text-sm font-bold text-stone-600 dark:text-stone-300 mb-2">
                No matching books or resources found for "{searchQuery}".
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="px-5 py-2 bg-[#C9A227] text-stone-950 rounded-full text-xs font-black uppercase tracking-wider cursor-pointer"
              >
                Clear Search Filters
              </button>
            </div>
          ) : (
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" staggerDelay={0.06}>
              {filteredBooks.map((book) => (
                <StaggerItem key={book.id}>
                  <ResourceCard
                    book={book}
                    onOpenReader={(b) => setSelectedBookForReader(b)}
                  />
                </StaggerItem>
              ))}
            </StaggerContainer>
          )}
        </section>

        {/* 5. Book of the Day & Literary Quote */}
        <BookOfTheDay onOpenReader={(b) => setSelectedBookForReader(b)} />

        {/* 6. Reading Challenge Section */}
        <ReadingChallengeSection />

        {/* 7. Authors of the Month */}
        <AuthorOfTheMonthSection authors={authors} />

        {/* 8. School Bulletins & News */}
        <BulletinSection bulletins={bulletins} />
      </main>

      {/* Global Footer */}
      <Footer visitorCount={stats?.totalVisitors} />

      {/* Global Interactive Modals & Widgets */}
      <DigitalReaderModal
        book={selectedBookForReader}
        onClose={() => setSelectedBookForReader(null)}
      />

      <TalkToLibrarianModal
        isOpen={isLibrarianChatOpen}
        onClose={() => setIsLibrarianChatOpen(false)}
        currentUser={currentUser}
        onOpenLogin={() => router.push('/login')}
      />

      <BookRequisitionModal
        isOpen={isRequisitionOpen}
        onClose={() => setIsRequisitionOpen(false)}
        currentUser={currentUser}
        onOpenLogin={() => router.push('/login')}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        user={currentUser}
        onLogout={handleLogout}
      />

      <LibriAIChatWidget
        user={currentUser}
        onOpenLibrarianChat={() => setIsLibrarianChatOpen(true)}
      />

      <WhatsAppFloatingButton />
    </div>
  );
}
