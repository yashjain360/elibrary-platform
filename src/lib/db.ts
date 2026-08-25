import fs from 'fs';
import path from 'path';
import { User, Book, BookLoan, BookRequisition, AuthorOfMonth, SchoolBulletin, ChatMessage, LibraryStats } from '../types';
import {
  INITIAL_USERS,
  INITIAL_BOOKS,
  INITIAL_LOANS,
  INITIAL_REQUISITIONS,
  INITIAL_AUTHORS,
  INITIAL_BULLETINS,
  INITIAL_CHATS,
} from '../data/mockData';

interface DatabaseSchema {
  users: User[];
  books: Book[];
  loans: BookLoan[];
  requisitions: BookRequisition[];
  authors: AuthorOfMonth[];
  bulletins: SchoolBulletin[];
  chats: ChatMessage[];
  visitorCount: number;
}

const DATA_FILE = path.join(process.cwd(), '.data-store.json');

class DatabaseEngine {
  private data: DatabaseSchema;

  constructor() {
    this.data = this.loadData();
  }

  private loadData(): DatabaseSchema {
    try {
      if (fs.existsSync(DATA_FILE)) {
        const raw = fs.readFileSync(DATA_FILE, 'utf-8');
        return JSON.parse(raw);
      }
    } catch (e) {
      console.warn('Could not read persistent DB file, seeding fresh in-memory data.', e);
    }

    return {
      users: [...INITIAL_USERS],
      books: [...INITIAL_BOOKS],
      loans: [...INITIAL_LOANS],
      requisitions: [...INITIAL_REQUISITIONS],
      authors: [...INITIAL_AUTHORS],
      bulletins: [...INITIAL_BULLETINS],
      chats: [...INITIAL_CHATS],
      visitorCount: 14892,
    };
  }

  private persist() {
    try {
      fs.writeFileSync(DATA_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (e) {
      console.warn('Failed to write database file', e);
    }
  }

  // --- Users ---
  public getUsers(): User[] {
    return this.data.users;
  }

  public getUserByUsername(username: string): User | undefined {
    return this.data.users.find((u) => u.username.toLowerCase() === username.trim().toLowerCase());
  }

  public getUserById(id: string): User | undefined {
    return this.data.users.find((u) => u.id === id);
  }

  public saveUser(user: User): User {
    const idx = this.data.users.findIndex((u) => u.username.toLowerCase() === user.username.toLowerCase());
    if (idx >= 0) {
      this.data.users[idx] = { ...this.data.users[idx], ...user };
    } else {
      this.data.users.push(user);
    }
    this.persist();
    return user;
  }

  public deleteUser(username: string): boolean {
    const prevLen = this.data.users.length;
    this.data.users = this.data.users.filter((u) => u.username.toLowerCase() !== username.toLowerCase());
    this.persist();
    return this.data.users.length < prevLen;
  }

  public bulkCreateUsers(newUsers: User[]): { added: number; updated: number } {
    let added = 0;
    let updated = 0;
    for (const nu of newUsers) {
      const idx = this.data.users.findIndex((u) => u.username.toLowerCase() === nu.username.toLowerCase());
      if (idx >= 0) {
        this.data.users[idx] = { ...this.data.users[idx], ...nu };
        updated++;
      } else {
        this.data.users.push(nu);
        added++;
      }
    }
    this.persist();
    return { added, updated };
  }

  // --- Books & Catalog ---
  public getBooks(): Book[] {
    return this.data.books;
  }

  public getBookById(id: string): Book | undefined {
    return this.data.books.find((b) => b.id === id);
  }

  public saveBook(book: Book): Book {
    const idx = this.data.books.findIndex((b) => b.id === book.id);
    if (idx >= 0) {
      this.data.books[idx] = { ...this.data.books[idx], ...book };
    } else {
      this.data.books.unshift(book);
    }
    this.persist();
    return book;
  }

  public deleteBook(id: string): boolean {
    const prevLen = this.data.books.length;
    this.data.books = this.data.books.filter((b) => b.id !== id);
    this.persist();
    return this.data.books.length < prevLen;
  }

  // --- Loans & Circulation ---
  public getLoans(): BookLoan[] {
    return this.data.loans;
  }

  public getLoansByUsername(username: string): BookLoan[] {
    return this.data.loans.filter((l) => l.username.toLowerCase() === username.toLowerCase());
  }

  public issueBook(data: {
    bookId: string;
    username: string;
    days?: number;
    barcode?: string;
  }): { success: boolean; loan?: BookLoan; error?: string } {
    const user = this.getUserByUsername(data.username);
    if (!user) return { success: false, error: 'User not found in registry.' };

    const book = this.getBookById(data.bookId);
    if (!book) return { success: false, error: 'Book not found in catalog.' };

    if (book.isPhysical && book.availableCopies <= 0) {
      return { success: false, error: 'All physical copies of this book are currently issued.' };
    }

    // Default loan period: 14 days for students, 30 days for teachers
    const loanDays = data.days || (user.role === 'teacher' ? 30 : 14);
    const now = new Date();
    const dueDate = new Date(now.getTime() + loanDays * 24 * 60 * 60 * 1000);

    const newLoan: BookLoan = {
      id: 'loan-' + Date.now(),
      bookId: book.id,
      bookTitle: book.title,
      bookAuthor: book.author,
      bookCover: book.coverImage,
      copyBarcode: data.barcode || 'BAR-' + Math.floor(1000 + Math.random() * 9000),
      userId: user.id,
      username: user.username,
      userName: user.name,
      userRole: user.role,
      userClass: user.className ? `${user.className} ${user.section || ''}`.trim() : undefined,
      issuedAt: now.toISOString(),
      dueDate: dueDate.toISOString(),
      renewCount: 0,
      status: 'ACTIVE',
      fineAmount: 0,
      finePaid: false,
    };

    if (book.isPhysical && book.availableCopies > 0) {
      book.availableCopies -= 1;
    }

    this.data.loans.unshift(newLoan);
    this.persist();
    return { success: true, loan: newLoan };
  }

  public returnBook(loanId: string): { success: boolean; loan?: BookLoan; fine?: number; error?: string } {
    const loan = this.data.loans.find((l) => l.id === loanId);
    if (!loan) return { success: false, error: 'Loan record not found.' };

    const now = new Date();
    const due = new Date(loan.dueDate);
    let fine = 0;

    if (now > due) {
      const diffDays = Math.ceil((now.getTime() - due.getTime()) / (1000 * 60 * 60 * 24));
      fine = diffDays * 2; // Rs 2 per day overdue
    }

    loan.returnedAt = now.toISOString();
    loan.status = 'RETURNED';
    loan.fineAmount = fine;
    loan.finePaid = fine === 0;

    const book = this.getBookById(loan.bookId);
    if (book && book.isPhysical && book.availableCopies < book.totalCopies) {
      book.availableCopies += 1;
    }

    this.persist();
    return { success: true, loan, fine };
  }

  public renewBook(loanId: string): { success: boolean; loan?: BookLoan; error?: string } {
    const loan = this.data.loans.find((l) => l.id === loanId);
    if (!loan) return { success: false, error: 'Loan record not found.' };

    if (loan.status === 'RETURNED') return { success: false, error: 'Cannot renew a returned book.' };
    if (loan.renewCount >= 2) return { success: false, error: 'Maximum renewals (2) reached for this loan.' };

    const currentDue = new Date(loan.dueDate);
    const newDue = new Date(currentDue.getTime() + 14 * 24 * 60 * 60 * 1000);

    loan.dueDate = newDue.toISOString();
    loan.renewCount += 1;
    loan.status = 'ACTIVE';

    this.persist();
    return { success: true, loan };
  }

  // --- Book Requisitions ---
  public getRequisitions(): BookRequisition[] {
    return this.data.requisitions;
  }

  public addRequisition(req: Omit<BookRequisition, 'id' | 'status' | 'requestedAt'>): BookRequisition {
    const newReq: BookRequisition = {
      ...req,
      id: 'req-' + Date.now(),
      status: 'Pending',
      requestedAt: new Date().toISOString(),
    };
    this.data.requisitions.unshift(newReq);
    this.persist();
    return newReq;
  }

  public updateRequisitionStatus(id: string, status: BookRequisition['status'], rejectionReason?: string): BookRequisition | null {
    const item = this.data.requisitions.find((r) => r.id === id);
    if (!item) return null;
    item.status = status;
    if (rejectionReason) item.rejectionReason = rejectionReason;
    this.persist();
    return item;
  }

  // --- Editorial: Authors & Bulletins ---
  public getAuthors(): AuthorOfMonth[] {
    return this.data.authors;
  }

  public saveAuthor(author: AuthorOfMonth): AuthorOfMonth {
    const idx = this.data.authors.findIndex((a) => a.id === author.id || a.group === author.group);
    if (idx >= 0) {
      this.data.authors[idx] = { ...author, updatedAt: new Date().toISOString() };
    } else {
      this.data.authors.push({ ...author, updatedAt: new Date().toISOString() });
    }
    this.persist();
    return author;
  }

  public getBulletins(): SchoolBulletin[] {
    return this.data.bulletins;
  }

  public saveBulletin(bulletin: Omit<SchoolBulletin, 'id' | 'date'> & { id?: string }): SchoolBulletin {
    if (bulletin.id) {
      const idx = this.data.bulletins.findIndex((b) => b.id === bulletin.id);
      if (idx >= 0) {
        this.data.bulletins[idx] = { ...this.data.bulletins[idx], ...bulletin };
        this.persist();
        return this.data.bulletins[idx];
      }
    }
    const newB: SchoolBulletin = {
      ...bulletin,
      id: 'bulletin-' + Date.now(),
      date: new Date().toISOString().slice(0, 10),
    };
    this.data.bulletins.unshift(newB);
    this.persist();
    return newB;
  }

  // --- Chats ---
  public getChatsForUser(username: string): ChatMessage[] {
    const u = username.toLowerCase();
    return this.data.chats.filter(
      (c) => c.senderUsername.toLowerCase() === u || c.recipientUsername.toLowerCase() === u
    );
  }

  public getAllChats(): ChatMessage[] {
    return this.data.chats;
  }

  public addChatMessage(msg: Omit<ChatMessage, 'id' | 'createdAt'>): ChatMessage {
    const newMsg: ChatMessage = {
      ...msg,
      id: 'msg-' + Date.now(),
      createdAt: new Date().toISOString(),
    };
    this.data.chats.push(newMsg);
    this.persist();
    return newMsg;
  }

  // --- Statistics ---
  public getStats(): LibraryStats {
    const totalBooks = this.data.books.length;
    const physicalCopies = this.data.books.reduce((acc, b) => acc + (b.isPhysical ? b.totalCopies : 0), 0);
    const digitalResources = this.data.books.filter((b) => b.isDigital).length;
    const totalUsers = this.data.users.length;
    const activeLoans = this.data.loans.filter((l) => l.status === 'ACTIVE').length;
    const overdueLoans = this.data.loans.filter((l) => {
      if (l.status === 'RETURNED') return false;
      return new Date(l.dueDate) < new Date();
    }).length;
    const totalRequisitions = this.data.requisitions.length;

    return {
      totalBooks,
      physicalCopies,
      digitalResources,
      totalUsers,
      activeLoans,
      overdueLoans,
      totalRequisitions,
      totalVisitors: ++this.data.visitorCount,
    };
  }
}

// Global singleton database instance
export const db = new DatabaseEngine();
