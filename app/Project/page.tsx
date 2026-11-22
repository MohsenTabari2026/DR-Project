import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <main dir="rtl" className="min-h-screen bg-white text-slate-800">

        {/* Header */}
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-[#1D3557] rounded-2xl flex items-center justify-center text-white text-2xl">
                ✚
              </div>
              <div>
                <h1 className="font-bold text-2xl text-[#1D3557]">
                  دکتر رضایی
                </h1>
                <p className="text-sm text-slate-400">
                  پزشک متخصص
                </p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-9 text-lg font-medium text-slate-600 text-gray-400">
              <Link href="#" className="text-gray-400 hover:text-[#3B82A0] transition">خانه</Link>
              <a href="#about" className=" text-gray-400 hover:text-[#3B82A0] transition">درباره ما</a>
              <a href="#services" className=" text-gray-400 hover:text-[#3B82A0] transition">خدمات</a>
              <a href="#footer" className="text-gray-400 hover:text-[#3B82A0] transition">تماس با ما</a>
            </nav>

            {/* Login */}
            <a
              href="/login"
              className="bg-[#1D3557] text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-[#29496e] transition shadow-md shadow-blue-900/10"
            >
              ورود به حساب
            </a>

          </div>
        </header>


        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-5 pt-8 pb-12">

          <div className="relative overflow-hidden rounded-[32px] bg-[#E8F1FC]">

            <div className="grid md:grid-cols-2 items-center min-h-[540px] px-8 md:px-16 py-12 gap-12">

              {/* Text */}
              <div className="order-2 md:order-1">

                <div className="inline-flex items-center gap-2 bg-white/80 text-[#3B82A0] px-4 py-2 rounded-full text-sm mb-7">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  همراه شما در مسیر سلامتی
                </div>

                <h2 className="text-4xl md:text-5xl lg:text-[54px] font-bold leading-[1.7] text-[#1D3557] leading-tight">
                  <p> مراقبت حرفه‌ای</p>
                  <p className="text-blue-500"> از قلب و سلامتی شما</p>
                  {/* <span className="text-[#3B82A0]"> ♥</span> */}
                </h2>

                <p className=" text-lg max-w-lg text-gray-500 mt-10">
                  با سال‌ها تجربه در ارائه خدمات پزشکی، آماده‌ایم
                  تا بهترین خدمات را با کیفیتی مطمئن و در محیطی
                  آرام برای شما فراهم کنیم.
                </p>

                <div className="flex flex-wrap items-center gap-4 mt-9">

                  <Link
                    href="Project/otp"
                    className="group flex items-center gap-5 bg-[#1D3557] text-white px-8 py-4 rounded-2xl shadow-lg shadow-blue-900/20 hover:bg-[#29496e] transition"
                  >
                    <span>رزرو نوبت</span>
                    <span className="text-xl group-hover:-translate-x-1 transition">
                      ←
                    </span>

                  </Link>

                  <a
                    href="#about"
                    className="text-[#1D3557] font-medium text-sm hover:text-[#3B82A0] transition"
                  >
                    بیشتر بدانید
                  </a>

                </div>

                {/* Trust */}
                <div className="flex items-center gap-5 mt-12 pt-7 border-t border-blue-200/70">

                  <div>
                    <p className="text-2xl font-bold text-[#1D3557]">۱۰+</p>
                    <p className="text-sm text-slate-500 mt-1">سال تجربه</p>
                  </div>

                  <div className="w-px h-10 bg-blue-200"></div>

                  <div>
                    <p className="text-2xl font-bold text-[#1D3557]">۵۰۰۰+</p>
                    <p className="text-sm text-slate-500 mt-1">مراجعه موفق</p>
                  </div>
                  <div className="w-px h-10 bg-blue-200"></div>

                  <div>
                    <p className="text-2xl font-bold text-[#1D3557]">۹۸٪</p>
                    <p className="text-sm text-slate-500 mt-1">رضایت مراجعین</p>
                  </div>

                </div>

              </div>


              {/* Doctor Image */}
              <div className="order-1 md:order-2 relative">

                <div className="absolute -top-8 -right-5 w-32 h-32 bg-white/40 rounded-full blur-2xl"></div>

                <div className="relative bg-white rounded-[30px] overflow-hidden shadow-xl shadow-blue-900/10">

                  <Image
                    src={"/image/images (1).jpg"}
                    alt="دکتر رضایی"
                    className="w-full h-[520px] object-cover"
                    width={1000}
                    height={1000}
                  />

                </div>

                {/* Floating Card */}
                <div className="absolute -bottom-5 -right-5 md:-right-8 bg-white rounded-2xl p-4 shadow-xl flex items-center gap-3">

                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-2xl">
                    🩺
                  </div>

                  <div>
                    <p className="font-bold text-[#1D3557] text-xl">
                      مشاوره تخصصی
                    </p>
                    <p className="text-sm text-slate-400 mt-1">
                      همراه شما در سلامتی
                    </p>
                  </div>

                </div>

              </div>

            </div>
          </div>

        </section>


        {/* Services */}
        <section id="services" className="max-w-7xl mx-auto px-6 ">

          <div className="text-center">
            <span className="text-[#3B82A0] text-sm font-semibold">
              خدمات پزشکی
            </span>

            <h2 className="text-3xl font-bold text-[#1D3557] mt-4">
              خدماتی برای سلامتی شما
            </h2>

            <p className="text-slate-400 text-sm mt-4">
              ارائه خدمات تخصصی با بالاترین کیفیت
            </p>
          </div>


          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {[
              {
                icon: "🩺",
                title: "ویزیت و معاینه",
                desc: "بررسی وضعیت سلامت و ارائه راهکارهای درمانی مناسب."
              },
              {
                icon: "📋",
                title: "مشاوره پزشکی",
                desc: "ارائه مشاوره تخصصی و پاسخ به سوالات پزشکی شما."
              },
              {
                icon: "📅",
                title: "نوبت‌دهی آنلاین",
                desc: "امکان دریافت نوبت در هر زمان و بدون مراجعه حضوری."
              }
            ].map((item, index) => (

              <div
                key={index}
                className="bg-white border border-slate-100 rounded-3xl p-8 hover:shadow-xl hover:shadow-blue-900/5 hover:-translate-y-1 transition duration-300"
              >

                <div className="w-14 h-14 rounded-2xl bg-[#E8F1FC] flex items-center justify-center text-2xl mb-6">
                  {item.icon}
                </div>

                <h3 className="font-bold text-lg text-[#1D3557] mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-400 leading-8">
                  {item.desc}
                </p>

              </div>

            ))}

          </div>

        </section>


        {/* About */}
        {/* <section id="about" className="bg-[#F5F8FC] py-16">

        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">

          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1D3557]">
              سلامتی شما، اولویت ماست.
            </h2>

            <p className="text-slate-500 text-sm mt-4 leading-8 max-w-xl">
              هدف ما فراهم کردن تجربه‌ای آسان، مطمئن و حرفه‌ای
              برای دریافت خدمات پزشکی است.
            </p>
          </div>

          <a
            href="/appointment"className="shrink-0 bg-[#1D3557] text-white px-8 py-4 rounded-xl hover:bg-[#29496e] transition"
          >
            دریافت نوبت آنلاین ←
          </a>

        </div>

      </section>
 */}

        {/* Footer */}
        <footer id="footer" className="bg-blue-100 text-[#1d3557] mt-16 ">
          <div className="max-w-6xl mr-36 px-6 py-12 grid md:grid-cols-3 gap-10">

            {/* ستون اول - اطلاعات دکتر */}
            <div>
              <h3 className="text-xl font-bold mb-4">دکتر رضایی</h3>
              <p className="text-[#1d3557] text-sm leading-7">
                متخصص قلب و عروق<br />
                ۱۵ سال تجربه در درمان بیماری‌های قلبی
              </p>
            </div>

            {/* ستون دوم - لینک‌های سریع */}
            <div>
              <h4 className="font-semibold mb-4 text-[#1d3557]">دسترسی سریع</h4>
              <ul className="space-y-2 text-sm text-[#1d3557]">
                <li><a href="#" className="hover:text-gray-500 transition">صفحه اصلی</a></li>
                <li><a href="#" className="hover:text-gray-500 transition">درباره ما</a></li>
                <li><a href="#" className="hover:text-gray-500 transition">وبلاگ</a></li>
                <li><a href="#" className="hover:text-gray-500 transition">تماس با ما</a></li>
              </ul>
            </div>

            {/* ستون سوم - اطلاعات تماس */}
            <div>
              <h4 className="font-semibold mb-4 text-[#1d3557]">تماس با ما</h4>
              <div className="space-y-3 text-sm text-[#1d3557]">
                <p>تهران، خیابان ولیعصر، پلاک ۱۲۴، طبقه دوم</p>
                <p>۰۲۱-۸۸۷۷۶۵۴۳</p>
                <p>شنبه تا چهارشنبه: ۹ صبح تا ۵ عصر</p>
              </div>
            </div>
          </div>

          {/* خط پایین فوتر */}
          <div className="border-t border-white/20 py-5 text-center text-sm text-[#1d3557]">
            © {new Date().getFullYear()} دکتر علی رضایی — تمام حقوق محفوظ است.
          </div>
        </footer>
      </main>
    </>
  );

}
