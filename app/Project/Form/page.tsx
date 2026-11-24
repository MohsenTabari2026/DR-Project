// app/form/page.tsx

import Link from "next/link";
import Header from "@/componen/header";

async function savePatientInfo(formData: FormData) {
  "use server";

  const name = formData.get('name');
  const last_name = formData.get('last_name');
  const national_id = formData.get('national_id');
  const birth_date = formData.get('birth_date');
  const gender = formData.get('gender');
  const insurance_type = formData.get('insurance_type');
  const medical_history = formData.get('medical_history');

  const res = await fetch("http://localhost:8000/api/patient/info", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify({
      name,
      last_name,
      national_id,
      birth_date,
      gender,
      insurance_type,
      medical_history,
    }),
  });

  if (!res.ok) {
    throw new Error("ثبت اطلاعات با خطا مواجه شد!");
  }
}

export default function PatientForm() {
  return (
    <>
      <main dir="rtl" className="min-h-screen bg-white text-slate-800">
        <div className="sticky top-0">
          <Header />
        </div>

        <div className="min-h-screen bg-blue-100 py-12 px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10">

              <h1 className="text-3xl font-bold text-[#1E3A5F] mb-2 text-center">
                تکمیل اطلاعات بیمار
              </h1>
              <p className="text-center text-gray-600 mb-8">
                لطفاً اطلاعات خود را با دقت وارد کنید
              </p>

              <form action={savePatientInfo} className="space-y-6">

                {/* نام و نام خانوادگی */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-[#1E3A5F] mb-2">نام</label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
                      placeholder="نام خود را وارد کنید"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1E3A5F] mb-2">نام خانوادگی</label>
                    <input
                      type="text"
                      name="last_name"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
                      placeholder="نام خانوادگی خود را وارد کنید"
                    />
                  </div>
                </div>

                {/* کد ملی */}
                <div>
                  <label className="block text-sm font-medium text-[#1E3A5F] mb-2">کد ملی</label>
                  <input
                    type="text"
                    name="national_id"
                    maxLength={10}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
                    placeholder="۱۰ رقم کد ملی"
                  />
                </div>

                {/* تاریخ تولد */}
                <div>
                  <label className="block text-sm font-medium text-[#1E3A5F] mb-2">تاریخ تولد</label>
                  <input
                    type="text"
                    name="birth_date"
                    placeholder="روز/ماه/سال"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
                  />
                </div>

                {/* جنسیت */}
                <div>
                  <label className="block text-sm font-medium text-[#1E3A5F] mb-2">جنسیت</label>
                  <select
                    name="gender"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] bg-white"
                  >
                    <option value="">انتخاب کنید</option>
                    <option value="male">مرد</option>
                    <option value="female">زن</option>
                  </select>
                </div>

                {/* نوع بیمه */}
                <div>
                  <label className="block text-sm font-medium text-[#1E3A5F] mb-2">نوع بیمه</label>
                  <select
                    name="insurance_type"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] bg-white"
                  >
                    <option value="">انتخاب کنید</option>
                    <option value="tamin">تأمین اجتماعی</option>
                    <option value="salamat">سلامت</option>
                    <option value="armed">نیروهای مسلح</option>
                    <option value="none">بدون بیمه</option>
                  </select>
                </div>

                {/* سابقه بیماری (اختیاری) */}
                <div>
                  <label className="block text-sm font-medium text-[#1E3A5F] mb-2">سابقه بیماری (اختیاری)</label>
                  <textarea
                    name="medical_history"
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] resize-none"
                    placeholder="در صورت وجود بیماری خاص، اینجا بنویسید..."
                  ></textarea>
                </div>

                {/* دکمه ارسال */}
                <button
                  type="submit"
                  className="w-full bg-[#1E3A5F] hover:bg-[#2C4A7A] text-white py-3.5 rounded-xl font-medium transition-all duration-300 hover:scale-[1.01]"
                >
                  ثبت اطلاعات و ادامه
                </button>

              </form>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}