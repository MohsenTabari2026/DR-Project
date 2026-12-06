// app/Project/Date/page.tsx   (یا مسیر دلخواهت)

import Header from "@/componen/header";

async function saveAppointment(formData: FormData) {
  "use server";

  const date = formData.get('date');
  const time = formData.get('time');

  const res = await fetch("http://localhost:8000/api/appointment", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify({
      date,
      time,
    }),
  });

  if (!res.ok) {
    throw new Error("ثبت نوبت با خطا مواجه شد!");
  }
}

export default function DateSelection() {
  return (
    <>
      <div className="sticky top-0">
        <Header />
      </div>

      <div className="min-h-screen bg-[#E8F0FE] py-12 px-4">
        <div className="max-w-3xl mx-auto">

          {/* هدر صفحه */}
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-[#1E3A5F]">رزرو نوبت</h1>
            <p className="text-gray-600 mt-2">دکتر علی رضایی - متخصص قلب و عروق</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10">

            <form action={saveAppointment} className="space-y-8">

              {/* انتخاب تاریخ */}
              <div>
                <label className="block text-lg font-semibold text-[#1E3A5F] mb-3">
                  تاریخ مراجعه
                </label>
                <input
                  type="date"
                  name="date"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] text-lg"
                />
              </div>

              {/* انتخاب ساعت */}
              <div>
                <label className="block text-lg font-semibold text-[#1E3A5F] mb-3">
                  ساعت مراجعه
                </label>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {[
                    "۰۹:۰۰", "۰۹:۳۰", "۱۰:۰۰", "۱۰:۳۰",
                    "۱۱:۰۰", "۱۱:۳۰", "۱۴:۰۰", "۱۴:۳۰",
                    "۱۵:۰۰", "۱۵:۳۰", "۱۶:۰۰", "۱۶:۳۰"
                  ].map((time, index) => (
                    <label key={index} className="cursor-pointer">
                      <input
                        type="radio"
                        name="time"
                        value={time}
                        required
                        className="peer hidden"
                      />
                      <div className="peer-checked:bg-[#1E3A5F] peer-checked:text-white border border-gray-300 hover:border-[#1E3A5F] text-center py-3 rounded-xl transition-all">
                        {time}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* خلاصه نوبت */}
              {/* <div className="bg-[#E8F0FE] rounded-xl p-6">
                <h3 className="font-semibold text-[#1E3A5F] mb-4">خلاصه نوبت</h3>
                <div className="space-y-2 text-sm text-gray-700">
                  <div className="flex justify-between">
                    <span>پزشک:</span>
                    <span className="font-medium">دکتر علی رضایی</span>
                  </div>
                  <div className="flex justify-between">
                    <span>تخصص:</span>
                    <span className="font-medium">قلب و عروق</span>
                  </div>
                  <div className="flex justify-between">
                    <span>تاریخ:</span>
                    <span className="font-medium">---</span>
                  </div>
                  <div className="flex justify-between">
                    <span>ساعت:</span>
                    <span className="font-medium">---</span>
                  </div>
                </div>
              </div> */}

              {/* دکمه ثبت نوبت */}
              <button
                type="submit"
                className="w-full bg-[#1E3A5F] hover:bg-[#2C4A7A] text-white py-4 rounded-xl text-lg font-medium transition-all duration-300 hover:scale-[1.01]"
              >
                ثبت نوبت
              </button>

            </form>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            پس از ثبت نوبت، کد پیگیری برای شما ارسال خواهد شد.
          </p>
        </div>
      </div>
    </>
  );
}