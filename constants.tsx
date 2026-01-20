
import React from 'react';
import { Book, Verse } from './types';

export const BIBLE_BOOKS: Book[] = [
  { name: 'پیدایش', id: 'genesis', category: 'Old' },
  { name: 'خروج', id: 'exodus', category: 'Old' },
  { name: 'لاویان', id: 'leviticus', category: 'Old' },
  { name: 'اعداد', id: 'numbers', category: 'Old' },
  { name: 'تثنیه', id: 'deuteronomy', category: 'Old' },
  { name: 'یوشع', id: 'joshua', category: 'Old' },
  { name: 'داوران', id: 'judges', category: 'Old' },
  { name: 'روت', id: 'ruth', category: 'Old' },
  { name: 'اول سموئیل', id: '1samuel', category: 'Old' },
  { name: 'دوم سموئیل', id: '2samuel', category: 'Old' },
  { name: 'متی', id: 'matthew', category: 'New' },
  { name: 'مرقس', id: 'mark', category: 'New' },
  { name: 'لوقا', id: 'luke', category: 'New' },
  { name: 'یوحنا', id: 'john', category: 'New' },
  { name: 'اعمال رسولان', id: 'acts', category: 'New' },
  { name: 'مکاشفه', id: 'revelation', category: 'New' },
];

export const GENESIS_VERSES: Verse[] = [
  { id: 1, verseNum: 1, text: 'در ابتدا، خدا آسمانها و زمین را آفرید.', book: 'پیدایش', chapter: 1 },
  { id: 2, verseNum: 2, text: 'زمین‌ بی‌شکل و خالی بود و تاریکی بر عمق آبها بود، و روح خدا بر آبها در حرکت بود.', book: 'پیدایش', chapter: 1 },
  { id: 3, verseNum: 3, text: 'خدا گفت: «روشنایی باشد» و روشنایی شد.', book: 'پیدایش', chapter: 1 },
  { id: 4, verseNum: 4, text: 'خدا روشنایی را دید که نیکوست، و خدا روشنایی را از تاریکی جدا کرد.', book: 'پیدایش', chapter: 1 },
  { id: 5, verseNum: 5, text: 'خدا روشنایی را روز، و تاریکی را شب نامید. و شام شد و صبح شد، روز اول.', book: 'پیدایش', chapter: 1 },
  { id: 6, verseNum: 6, text: 'سپس خدا فرمود: «فضایی باشد بین آبها، تا آبهای بالا را از آبهای پائین جدا کند.»', book: 'پیدایش', chapter: 1 },
  { id: 7, verseNum: 7, text: 'پس خدا فضایی به وجود آورد تا آبهای پائین را از آبهای بالا جدا کند.', book: 'پیدایش', chapter: 1 },
  { id: 8, verseNum: 8, text: 'خدا این فضا را «آسمان» نامید. شب گذشت و صبح شد. این، روز دوم بود.', book: 'پیدایش', chapter: 1 },
];

export const ONBOARDING_STEPS = [
  {
    title: "خوش آمدید!",
    description: "به کلیسای مسیحی ایرانی واشنگتن دی‌سی خوش آمدید. این راهنمای کوتاه شما را با امکانات برنامه آشنا می‌کند."
  },
  {
    title: "انتخاب کتاب مقدس",
    description: "از منوی سمت راست می‌توانید تمام ۶۶ کتابِ کتاب‌مقدس را جستجو و انتخاب کنید.",
    targetId: "sidebar-tour"
  },
  {
    title: "کنترل پنل هوشمند",
    description: "از این بخش می‌توانید پخش صوتی، اندازه فونت، ترجمه و هایلایت‌ها را مدیریت کنید.",
    targetId: "player-toolbar-tour"
  },
  {
    title: "یار هوشمند AI",
    description: "هر سوالی درباره آیات داشتید، از هوش مصنوعی ما بپرسید. دکمه پایین سمت چپ برای همین است!",
    targetId: "ai-btn-tour"
  }
];
