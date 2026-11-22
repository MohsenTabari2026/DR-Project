// app/otp/page.
import Link from 'next/link';
import Image from 'next/image';
import Header from "@/componen/header";

export default function OTPPage() {
  return (
    <>
      <main dir="rtl" className="min-h-screen bg-white text-slate-800">

        <div className="sticky top-0">
          <Header />
        </div>
        <div className="min-h-screen bg-blue-100 flex items-center justify-center p-6" dir="rtl">
          <div className="max-w-5xl w-full grid md:grid-cols-2 gap-8 items-center">

            {/* بخش فرم OTP */}
            <div className="bg-white rounded-3xl shadow-xl p-10 w-full max-w-md mx-auto">
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-[#1E3A5F] mb-2">ورود / ثبت‌نام</h1>
                <p className="text-[#1E3A5F]/70">لطفاً شماره موبایل خود را وارد کنید</p>
              </div>

              {/* شماره موبایل */}
              <div className="mb-5">
                <label className="block text-sm font-medium text-[#1E3A5F] mb-2">
                  شماره موبایل
                </label>
                <input
                  type="tel"
                  placeholder="09123456789"
                  maxLength={11}
                  className="w-full px-4 py-3 border border-[#1E3A5F]/20 rounded-2xl text-lg focus:outline-none focus:border-[#1E3A5F] transition-colors"
                />
              </div>

              {/* دکمه دریافت کد */}
              <button
                className="w-full mb-6 py-3.5 bg-[#1E3A5F] text-white font-medium rounded-2xl hover:bg-[#162c47] transition-all active:scale-[0.985]"
              >
                دریافت کد تایید
              </button>

              {/* کد تایید */}
              <div className="mb-5">
                <label className="block text-sm font-medium text-[#1E3A5F] mb-2">
                  کد تایید
                </label>
                <input
                  type="text"
                  placeholder="کد ۵ رقمی"
                  maxLength={5}
                  className="w-full px-4 py-3 border border-[#1E3A5F]/20 rounded-2xl text-lg tracking-[4px] text-center focus:outline-none focus:border-[#1E3A5F] transition-colors"
                />
              </div>

              {/* دکمه ورود */}
              <Link href="/Project/Form">
                <button
                  className="w-full py-3.5 bg-[#1E3A5F] text-white font-medium rounded-2xl hover:bg-[#162c47] transition-all active:scale-[0.985]"
                >
                  ورود
                </button>
              </Link>

              <p className="text-center text-sm text-[#1E3A5F]/60 mt-6">
                کد تایید به شماره شما ارسال می‌شود
              </p>
            </div>

            {/* بخش عکس / تصویر */}
            <div className="hidden md:flex items-center justify-center">
              <div className="relative w-full max-w-[420px]">
                {/* اینجا عکس PNG تلفن یا تصویر رو قرار بده */}
                <div className="bg-white-900 rounded-3xl p-8 flex items-center justify-center h-[420px]">
                  <Image
                    src="/image/IMG_4413 (1).PNG"
                    alt="تصویر تلفن همراه"
                    width={900}
                    height={900}
                    className="max-w-[280px] w-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );

}