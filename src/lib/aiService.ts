import { Book, User } from '../types';
import { db } from './db';

interface RAGDoc {
  topic: string;
  keywords: string[];
  content: string;
}

const KNOWLEDGE_BASE: RAGDoc[] = [
  {
    topic: 'Library Timings and General Policies',
    keywords: ['timing', 'hours', 'open', 'close', 'rules', 'policy', 'sunday', 'saturday'],
    content: `The Physical Library at Sunbeam School Sarnath is open Monday through Saturday from 8:00 AM to 4:30 PM. The Digital E-Library portal (LibriSphere OS) is accessible 24/7/365 from anywhere.
Loan Limits:
• Students: Up to 3 physical books for 14 days (with 1 online renewal).
• Faculty & Staff: Up to 10 physical books for 30 days (with up to 2 renewals).
• Overdue fine: ₹2 per day per book after the grace period.`,
  },
  {
    topic: 'Librarian and Administration Contacts',
    keywords: ['librarian', 'contact', 'phone', 'email', 'principal', 'tryambk', 'tanuja'],
    content: `You can reach out to:
• Head Librarian: Mr. Tryambk Upadhyay — Phone: +91 70074 16512 | Email: tryambkupadhyay@gmail.com
• Principal: Mrs. Tanuja Singh | Email: principal.sarnath@sunbeamschools.com
You can also use the "Talk to Librarian" chat drawer in this app for instant message queries.`,
  },
  {
    topic: 'CBSE Board & Competitive Exam Preparation',
    keywords: ['cbse', 'exam', 'sample paper', 'class 10', 'class 12', 'olympiad', 'ntse', 'jee', 'neet'],
    content: `For CBSE and Competitive Exam preparations:
1. Access CBSE Academic portal under "Exam Corner" for 2026-27 official sample question papers and marking schemes.
2. For Physics and Mathematics, consult Dr. H.C. Verma's Concepts of Physics (Shelf 7C) and NCERT Exemplar sets.
3. For Science and Math Olympiads, use the SOF Olympiad Trainer module in the Exam Corner.`,
  },
  {
    topic: 'Citation and Bibliography Guide',
    keywords: ['cite', 'citation', 'apa', 'mla', 'bibliography', 'reference format'],
    content: `How to cite library resources for your project reports:
• APA 7th: Author, A. A. (Year). Title of book (Edition). Publisher.
  Example: Kalam, A. P. J. (1999). Wings of Fire. Universities Press.
• MLA 9th: Author. Title of Book. Publisher, Publication Year.
  Example: Lee, Harper. To Kill a Mockingbird. Harper Perennial, 2006.`,
  },
];

export async function generateLibriAIResponse(
  query: string,
  userContext?: { role?: string; name?: string; className?: string; subject?: string }
): Promise<{ answer: string; suggestions?: string[]; relatedBookIds?: string[] }> {
  const q = query.toLowerCase().trim();
  const allBooks = db.getBooks();

  // 1. Direct Book Summary / Specific Title Match
  const matchedBook = allBooks.find(
    (b) => q.includes(b.title.toLowerCase()) || q.includes(b.author.toLowerCase())
  );

  if (matchedBook && (q.includes('summary') || q.includes('about') || q.includes('explain') || q.includes('who is') || q.includes('review'))) {
    return {
      answer: `📖 **Summary & Overview of "${matchedBook.title}"** (by ${matchedBook.author}):\n\n${matchedBook.desc}\n\n• **Category / Tag:** ${matchedBook.tag}\n• **Format:** ${matchedBook.isPhysical ? 'Physical Hardcopy' : ''} ${matchedBook.isDigital ? '(Digital e-Book Available)' : ''}\n• **Location:** ${matchedBook.rackLocation || 'Online Repository'}\n• **Availability:** ${matchedBook.availableCopies} of ${matchedBook.totalCopies} copies ready for issue.\n\n*Would you like to reserve this title or open the in-browser reader?*`,
      suggestions: ['How do I borrow this book?', 'Find similar books', 'Open e-Reader'],
      relatedBookIds: [matchedBook.id],
    };
  }

  // 2. RAG Knowledge Base Search
  for (const doc of KNOWLEDGE_BASE) {
    if (doc.keywords.some((kw) => q.includes(kw))) {
      return {
        answer: `💡 **LibriAI Knowledge Hub — ${doc.topic}**\n\n${doc.content}`,
        suggestions: ['How to request a new book', 'View exam sample papers', 'Talk to librarian'],
      };
    }
  }

  // 3. Subject / Category Recommendations
  if (q.includes('science') || q.includes('physics') || q.includes('chemistry') || q.includes('biology')) {
    const scienceBooks = allBooks.filter((b) => b.category === 'science' || b.tag.toLowerCase().includes('physics'));
    const titles = scienceBooks.map((b) => `• **${b.title}** by ${b.author} (${b.rackLocation || 'Digital'})`).join('\n');
    return {
      answer: `🔬 Here are the top recommended Science & Physics titles in our catalog:\n\n${titles}\n\nYou can borrow physical copies from Section 7 or read NCERT digital textbooks directly online!`,
      suggestions: ['Concepts of Physics by HC Verma', 'A Brief History of Time', 'NCERT e-Pathshala'],
      relatedBookIds: scienceBooks.map((b) => b.id),
    };
  }

  if (q.includes('history') || q.includes('india') || q.includes('independence') || q.includes('freedom')) {
    const historyBooks = allBooks.filter((b) => b.category === 'history' || b.tag.toLowerCase().includes('history'));
    const titles = historyBooks.map((b) => `• **${b.title}** by ${b.author} (${b.rackLocation || 'Digital'})`).join('\n');
    return {
      answer: `🏛️ Here are authoritative Indian History and Biography masterworks available in our library:\n\n${titles}\n\nThese titles are situated in Rack 2 & 3 (Indian Heritage & Biographies).`,
      suggestions: ['The Discovery of India', 'Wings of Fire', 'Project Gutenberg Classics'],
      relatedBookIds: historyBooks.map((b) => b.id),
    };
  }

  if (q.includes('kids') || q.includes('story') || q.includes('stories') || q.includes('children')) {
    return {
      answer: `🎨 **Kids Learning & Illustrated Storybooks**:
• **StoryWeaver**: Over 50,000 multilingual storybooks for early and middle readers.
• **National Geographic Kids**: Engaging science, animals, and geography exploration.
• **Chakmak & Mocomi**: Fun science activities, comic strips, and moral tales.
• **Malgudi Days** by R.K. Narayan in English Fiction (Rack 4C).`,
      suggestions: ['Open StoryWeaver', 'Browse Kids Zone', 'National Geographic Kids'],
    };
  }

  if (q.includes('how to borrow') || q.includes('issue book') || q.includes('renew')) {
    return {
      answer: `📚 **How Circulation Works on LibriSphere OS**:
1. **Discover**: Search for any book on the catalog or scan the barcode.
2. **Issue**: Bring the book to the library circulation desk or ask the librarian to scan your Student/Staff ID.
3. **Renewals**: You can renew active loans up to 2 times directly from "My Bookshelf" before the due date.
4. **Returns**: Drop the book at the return drop-box or desk to update your record in real-time.`,
      suggestions: ['View My Bookshelf', 'Library Timings & Fines', 'Talk to Librarian'],
    };
  }

  // 4. Default Intelligent Academic Assistant Response
  const greeting = userContext?.name ? `Hello ${userContext.name}!` : 'Hello!';
  return {
    answer: `${greeting} I am **LibriAI**, your 24/7 digital library companion.

I can help you:
1. 🔍 **Find Books & Research Papers**: Search physical shelf locations and millions of online e-books.
2. 📝 **Summaries & Chapter Guides**: Get quick study breakdowns for literature and science classics.
3. 🎯 **Exam Prep Assistance**: Discover CBSE Class 10/12 question banks, NTSE, and Olympiad mock tests.
4. 📋 **Citations & Bibliography**: Format references in APA, MLA, or Chicago style.
5. 💬 **Circulation & Policies**: Check loan periods, renewal rules, and fine structures.

What topic, subject, or author would you like to explore today?`,
    suggestions: [
      'Show me recommended physics books',
      'What are the library timings and fine policies?',
      'Summarize Wings of Fire',
      'How to cite a book in APA format',
    ],
  };
}

export function getPersonalizedRecommendations(user: User): Array<{ book: Book; reason: string; matchScore: number }> {
  const books = db.getBooks();
  const recommendations: Array<{ book: Book; reason: string; matchScore: number }> = [];

  if (user.role === 'teacher') {
    const facultyPicks = books.filter((b) => b.category === 'periodicals' || b.category === 'ai' || b.category === 'science');
    facultyPicks.slice(0, 4).forEach((b, i) => {
      recommendations.push({
        book: b,
        reason: `Recommended for ${user.subject || 'Faculty'} curriculum planning & research`,
        matchScore: 98 - i * 3,
      });
    });
    return recommendations;
  }

  const userClass = (user.className || '').toLowerCase();
  if (userClass.includes('10') || userClass.includes('12') || userClass.includes('science')) {
    const seniorPicks = books.filter((b) => b.category === 'science' || b.category === 'exam' || b.id === 'book-phys-2');
    seniorPicks.slice(0, 4).forEach((b, i) => {
      recommendations.push({
        book: b,
        reason: `Essential study reference for ${user.className || 'Senior Secondary'} board & competitive exams`,
        matchScore: 99 - i * 2,
      });
    });
  } else if (userClass.includes('1') || userClass.includes('2') || userClass.includes('3') || userClass.includes('4') || userClass.includes('5')) {
    const kidsPicks = books.filter((b) => b.category === 'kids' || b.category === 'library');
    kidsPicks.slice(0, 4).forEach((b, i) => {
      recommendations.push({
        book: b,
        reason: `Popular interactive storybook for Primary Grade readers`,
        matchScore: 96 - i * 3,
      });
    });
  } else {
    // Middle school default (Classes 6-9)
    const middlePicks = books.filter((b) => b.category === 'history' || b.category === 'fiction' || b.category === 'exam');
    middlePicks.slice(0, 4).forEach((b, i) => {
      recommendations.push({
        book: b,
        reason: `High interest reading for ${user.className || 'Middle School'} cohort`,
        matchScore: 97 - i * 3,
      });
    });
  }

  return recommendations;
}
