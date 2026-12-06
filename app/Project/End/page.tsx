// app/Project/success/page.tsx

import Link from 'next/link';
import Header from "@/componen/header";

export default function SuccessPage() {
  return (
    <>
      <div className="sticky top-0">
        <Header />
      </div>

      <div className="min-h-screen bg-[#E8F0FE] flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full">

          <div className="bg-white rounded-3xl shadow-xl p-10 text-center">

            {/* آیکون تیک سبز بزرگ */}
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="w-16 h-16 text-green-600" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    d="M5 10l7-7m0 0l7 7m-7-7v18" 
                  />
                </svg>
              </div>
            </div>

            {/* پیام اصلی */}
            <h1 className="text-3xl font-bold text-[#1E3A5F] mb-3">
              نوبت شما رزرو شد
            </h1>
            <p className="text-gray-600 mb-8">
              نوبت شما با موفقیت ثبت گردید
            </p>

            {/* اطلاعات نوبت */}
            <div className="bg-[#E8F0FE] rounded-2xl p-6 text-right mb-8">
              <div className="space-y-3 text-[#1E3A5F]">
                <div className="flex justify-between items-center">
                  <span className="font-medium">روز:</span>
                  <span className="font-semibold">---</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">تاریخ:</span>
                  <span className="font-semibold">---</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">ساعت:</span>
                  <span className="font-semibold">---</span>
                </div>
              </div>
            </div>

            {/* متن حضور */}
            <div className="text-sm text-gray-600 mb-8 leading-relaxed">
              لطفاً در زمان تعیین‌شده در محل مطب حضور داشته باشید.<br />
              همراه داشتن کارت ملی الزامی است.
            </div>

            {/* دکمه بازگشت به صفحه اصلی */}
            <Link 
              href="/Project/page.tsx"
              className="block w-full bg-[#1E3A5F] hover:bg-[#162c47] text-white py-3.5 rounded-xl font-medium transition-all duration-300 hover:scale-[1.01]"
            >
              بازگشت به صفحه اصلی
            </Link>

          </div>

        </div>
      </div>
    </>
  );
}