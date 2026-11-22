import Image from "next/image"
import Link from 'next/link';

export default function NotFound() {
  return (
    <>
    <div className="min-h-screen flex items-center justify-center bg-[#E8F0FE] px-6">
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* بخش چپ - تصویر */}
        <div className="flex justify-center">
          <Image
            src="/image/InShot_20261105_184138556.png"
            alt="صفحه یافت نشد"
            className="w-full max-w-md"
            width={500}
            height={500}
          />
        </div>

        {/* بخش راست - متن و دکمه */}
        <div className="text-right space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1E3A5F]">
            اوه! انگار این صفحه در دسترس نیست
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed">
            ممکن است آدرس اشتباه باشد یا صفحه مورد نظر حذف شده باشد.
          </p>

          <Link
            href="/Project"
            className="inline-flex items-center gap-3 bg-[#1E3A5F] hover:bg-[#2C4A7A] text-white px-8 py-3.5 rounded-xl font-medium transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.25}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
              />
            </svg>
            بازگشت به صفحه اصلی
          </Link>
        </div>

      </div>
    </div>
    </>
  );
}