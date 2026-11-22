// app/admin/page.tsx

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-[#E8F0FE] py-10 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* هدر */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#1E3A5F]">پنل ادمین</h1>
            <p className="text-gray-600 mt-1">مدیریت نوبت‌های رزرو شده</p>
          </div>
          <div className="text-sm text-gray-500">
            دکتر علی رضایی • متخصص قلب و عروق
          </div>
        </div>

        {/* جدول نوبت‌ها */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="px-6 py-5 border-b">
            <h2 className="text-xl font-semibold text-[#1E3A5F]">
              لیست نوبت‌های رزرو شده
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#1E3A5F] text-white">
                <tr>
                  <th className="px-6 py-4 text-right font-medium">#</th>
                  <th className="px-6 py-4 text-right font-medium">نام</th>
                  <th className="px-6 py-4 text-right font-medium">نام خانوادگی</th>
                  <th className="px-6 py-4 text-right font-medium">کد ملی</th>
                  <th className="px-6 py-4 text-right font-medium">تاریخ تولد</th>
                  <th className="px-6 py-4 text-right font-medium">جنسیت</th>
                  <th className="px-6 py-4 text-right font-medium">نوع بیمه</th>
                  <th className="px-6 py-4 text-right font-medium">تاریخ مراجعه</th>
                  <th className="px-6 py-4 text-right font-medium">ساعت</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={9} className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center justify-center text-gray-900">
                      <div className="text-6xl mb-4">📋</div>
                      <p className="text-lg font-medium">هیچ نوبت رزرو شده‌ای وجود ندارد</p>
                      <p className="text-sm mt-1">نوبت‌های جدید به‌صورت خودکار در این جدول نمایش داده می‌شوند</p>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* فوتر جدول */}
          <div className="px-6 py-4 bg-gray-50 text-sm text-gray-500 flex justify-between items-center">
            <span>تعداد کل نوبت‌ها: ۰</span>
            <span>آخرین به‌روزرسانی: —</span>
          </div>
        </div>

      </div>
    </div>
  );
}