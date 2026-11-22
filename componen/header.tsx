import Link from "next/link"

export default function Header() {
    return (
        <>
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
                        <Link href="/Project" className="text-gray-400 hover:text-[#3B82A0] transition">خانه</Link>
                        <Link href="/Project#services" className=" text-gray-400 hover:text-[#3B82A0] transition">درباره ما</Link>
                        <Link href="/Project#services" className=" text-gray-400 hover:text-[#3B82A0] transition">خدمات</Link>
                        <Link href="/Project#footer" className="text-gray-400 hover:text-[#3B82A0] transition">تماس با ما</Link>
                    </nav>

                    {/* Login */}
                     <Link
                        href="/login"
                        className="bg-[#1D3557] text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-[#29496e] transition shadow-md shadow-blue-900/10"
                    >
                        ورود به حساب
                    </Link>
                </div>
            </header>
        </>
    )
}