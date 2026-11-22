// app/admin/login/page.tsx
import Link from "next/link";


export default function AdminLogin() {
  return (
    <div className="min-h-screen bg-[#E8F0FE] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        
        {/* کارت ورود */}
        <div className="bg-white rounded-3xl shadow-xl p-10">
          
          {/* هدر */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#1E3A5F] flex items-center justify-center">
              <span className="text-white text-3xl font-bold">👁</span>
            </div>
            <h1 className="text-2xl font-bold text-[#1E3A5F]">ورود به پنل ادمین</h1>
            <p className="text-gray-500 mt-1 text-sm">دکتر علی رضایی • متخصص قلب و عروق</p>
          </div>

          {/* فرم ورود */}
          <div className="space-y-5">
            
            {/* نام کاربری */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                نام کاربری
              </label>
              <input
                type="text"
                placeholder="نام کاربری خود را وارد کنید"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#1E3A5F] text-sm"
              />
            </div>

            {/* رمز عبور */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                رمز عبور
              </label>
              <input
                type="password"
                placeholder="رمز عبور خود را وارد کنید"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#1E3A5F] text-sm"
              />
            </div>

            {/* دکمه ورود */}
            <Link
              href="/Project/Admin/manage"
              className="block w-full mt-2 bg-[#1E3A5F] hover:bg-[#162d4a] text-white text-center py-3.5 rounded-xl font-medium transition-colors"
            >
              ورود به پنل مدیریت
            </Link>

          </div>

          <p className="text-center text-xs text-gray-400 mt-6">
            فقط مدیران مجاز به ورود هستند
          </p>

        </div>

      </div>
    </div>
  );
}