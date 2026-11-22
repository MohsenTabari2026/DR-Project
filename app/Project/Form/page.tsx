// app/form/page.tsx
import Link from "next/link";
import Header from "@/componen/header";


export default function PatientForm(){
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
                            
                            <form className="space-y-6">

                                {/* نام و نام خانوادگی */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-[#1E3A5F] mb-2">نام</label>
                                        <input
                                            type="text"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
                                            placeholder="نام خود را وارد کنید"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-[#1E3A5F] mb-2">نام خانوادگی</label>
                                        <input
                                            type="text"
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
                                        maxLength={10}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
                                        placeholder="۱۰ رقم کد ملی"
                                    />
                                </div>

                                {/* تاریخ تولد */}
                                <div>
                                    <label className="block text-sm font-medium text-[#1E3A5F] mb-2">تاریخ تولد</label>
                                    <input
                                        type="text"
                                        placeholder="روز/ماه/سال"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
                                    />
                                    {/* <p className="text-xs text-gray-500 mt-1">مثال: ۱۳۷۵/۰۵/۱۲</p> */}
                                </div>

                                {/* جنسیت */}
                                <div>
                                    <label className="block text-sm font-medium text-[#1E3A5F] mb-2">جنسیت</label>
                                    <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] bg-white">
                                        <option value="">انتخاب کنید</option>
                                        <option value="male">مرد</option>
                                        <option value="female">زن</option>
                                    </select>
                                </div>

                                {/* نوع بیمه */}
                                <div>
                                    <label className="block text-sm font-medium text-[#1E3A5F] mb-2">نوع بیمه</label>
                                    <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] bg-white">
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
                                        rows={4}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] resize-none"
                                        placeholder="در صورت وجود بیماری خاص، اینجا بنویسید..."
                                    ></textarea>
                                </div>
                            <Link href="/Project/Date">
                                {/* دکمه ارسال */}
                                <button
                                    type="submit"
                                    className="w-full bg-[#1E3A5F] hover:bg-[#2C4A7A] text-white py-3.5 rounded-xl font-medium transition-all duration-300 hover:scale-[1.01]"
                                >
                                    ثبت اطلاعات و ادامه
                                </button>
                            </Link>
                            </form>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}