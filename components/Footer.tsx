
import React from 'react';
import { Instagram, Facebook, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-primary relative pt-20">
      {/* Animated Waves */}
      <div className="waves-container absolute top-0 left-0 w-full rotate-180 opacity-20 pointer-events-none">
        <svg className="waves" xmlns="http://www.w3.org/2000/svg" viewBox="0 24 150 28" preserveAspectRatio="none">
          <defs><path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" /></defs>
          <g className="parallax">
            <use href="#gentle-wave" x="48" y="0" />
            <use href="#gentle-wave" x="48" y="3" />
            <use href="#gentle-wave" x="48" y="5" />
            <use href="#gentle-wave" x="48" y="7" />
          </g>
        </svg>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 sm:px-16 flex flex-col md:flex-row justify-between items-start gap-10">
        <div className="max-w-[310px]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-gradient rounded-lg" />
            <span className="text-white text-xl font-bold">کلیسای مسیحی واشنگتن</span>
          </div>
          <p className="mt-4 text-dimWhite text-sm leading-relaxed">
            راهی جدید برای یافتن ایمان و اجتماع. قابل اعتماد و پذیرا. در خدمت فارسی‌زبانان عزیز در سراسر جهان.
          </p>
        </div>

        <div className="flex-1 w-full grid grid-cols-2 md:grid-cols-3 gap-6">
          <div>
            <h4 className="text-white font-bold mb-4">لینک‌های مفید</h4>
            <ul className="text-dimWhite text-sm space-y-3">
              <li><a href="#" className="hover:text-white">درباره ما</a></li>
              <li><a href="#" className="hover:text-white">موعظه‌ها</a></li>
              <li><a href="#" className="hover:text-white">رویدادها</a></li>
              <li><a href="#" className="hover:text-white">کتاب مقدس</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">جامعه</h4>
            <ul className="text-dimWhite text-sm space-y-3">
              <li><a href="#" className="hover:text-white">آیه امروز</a></li>
              <li><a href="#" className="hover:text-white">درخواست دعا</a></li>
              <li><a href="#" className="hover:text-white">تماس با ما</a></li>
            </ul>
          </div>
          <div className="hidden md:block">
            <h4 className="text-white font-bold mb-4">شبکه‌های اجتماعی</h4>
            <div className="flex gap-4">
               <Instagram size={20} className="text-dimWhite hover:text-white cursor-pointer" />
               <Facebook size={20} className="text-dimWhite hover:text-white cursor-pointer" />
               <Youtube size={20} className="text-dimWhite hover:text-white cursor-pointer" />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 mt-16 py-6 text-center text-[10px] text-dimWhite/50">
        حق نشر Ⓒ ۲۰۲۴ کلیسای مسیحی ایرانی. تمام حقوق محفوظ است. طراحی و توسعه توسط سامان آبیار.
      </div>
    </footer>
  );
};

export default Footer;
