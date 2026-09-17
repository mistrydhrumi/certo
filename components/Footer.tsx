"use client"
export default function Footer() {
    return (
        <footer className="w-full bg-[#02033B] text-white py-16 px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">

                {/* Column 1: Brand / Socials / Legal (Spans 4 columns) */}
                <div className="lg:col-span-4 flex flex-col justify-between space-y-8">
                    <div>
                        <h2 className="text-xl md:text-2xl font-extrabold tracking-tight mb-6 text-white">
                            Scan. Detect. Remove.
                        </h2>

                        {/* Social Icons */}
                        <div className="flex items-center space-x-4 mb-8">
                            {/* Twitter / X */}
                            <a
                                href="https://twitter.com"
                                target="_blank"
                            >

                                <img src="/twitter.svg" alt="twitter" className="w-5 h-5 " />
                            </a>
                            {/* Facebook */}
                            <a
                                href="https://facebook.com"
                                target="_blank"
                            >

                                <img src="/facebbok.svg" alt="facebook" className="w-5 h-5 " />
                            </a>
                            {/* YouTube */}
                            <a
                                href="https://youtube.com"
                                target="_blank"
                            >

                                <img src="/youtube.svg" alt="youtube" className="w-5 h-5 " />
                            </a>
                        </div>

                        {/* Privacy & Terms Links */}
                        <div className="flex items-center space-x-6 text-sm text-white mb-8">
                            <a href="/privacy" className="underline">Privacy Policy</a>
                            <a href="/terms" className="underline">Terms of Service</a>
                        </div>

                        {/* Copyright / Registration info */}
                        <div className="text-xs text-white space-y-2 leading-relaxed">
                            <p>Copyright © 2026 Certo Software Limited | Registered in England & Wales No. 10072356</p>
                            <p>Designed & developed by <span className="text-white font-medium underline">Bigger Picture</span></p>
                        </div>
                    </div>
                </div>

                {/* Column 2: Navigation Links (Spans 3 columns) */}
                <div className="lg:col-span-3 flex flex-col space-y-4">
                    <h3 className="text-2xl font-extrabold leading-2 tracking-tight mb-10 text-white border-b-1 pb-[25px] ">
                        Certo
                    </h3>


                    <ul className="space-y-3 font-bold text-[#FFC247] text-base">
                        <li className="flex items-center space-x-3">
                            <span className="w-3 h-[2px] bg-[#FFC247] inline-block"></span>
                            <a href="/iphone" className="font-semibold hover:text-[#FFC247] transition-colors">iPhone</a>
                        </li>
                        <li className="flex items-center space-x-3">
                            <span className="w-3 h-[2px] bg-[#FFC247] inline-block"></span>
                            <a href="/android" className="font-semibold hover:text-[#FFC247] transition-colors">Android</a>
                        </li>
                        <li className="flex items-center space-x-3">
                            <span className="w-3 h-[2px] bg-[#FFC247] inline-block"></span>
                            <a href="/help" className="hover:text-[#FFC247] transition-colors">Help</a>
                        </li>
                        <li className="flex items-center space-x-3">
                            <span className="w-3 h-[2px] bg-[#FFC247] inline-block"></span>
                            <a href="/about" className="hover:text-[#FFC247] transition-colors">About</a>
                        </li>
                        <li className="flex items-center space-x-3">
                            <span className="w-3 h-[2px] bg-[#FFC247] inline-block"></span>
                            <a href="/insights" className="hover:text-[#FFC247] transition-colors">Insights</a>
                        </li>
                    </ul>
                </div>

                {/* Column 3: Newsletter Box (Spans 5 columns) */}
                <div className="lg:col-span-5">
                    <div className="bg-[#FFC247] bg-[url('/formlogo.svg')] bg-no-repeat bg-center  rounded-[2.5rem] p-8 md:p-10 text-[#02033B] shadow-lg">
                        <h3 className="text-xl md:text-2xl font-extrabold mb-3 tracking-tight">
                            Sign up to our newsletter
                        </h3>
                        <p className="text-slate-800 text-sm md:text-base mb-6 leading-relaxed">
                            Receive the latest mobile security news, exclusive discounts & offers straight to your inbox!
                        </p>

                        <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="bg-white px-4 py-3.5 rounded-full text-slate-800 text-sm focus:outline-none flex-grow shadow-inner"
                                required
                            />
                            <button
                                type="submit"
                                className="bg-[#02033B] hover:bg-[#11135c] text-white font-extrabold px-6 py-3.5 rounded-full text-sm transition-colors shadow-md whitespace-nowrap "
                            >
                                Submit
                            </button>
                        </form>
                    </div>
                </div>

            </div>

            {/* Disclaimer text at bottom */}
            <div className="max-w-7xl mx-auto mt-16 pt-8  border-white/10 text-xs text-slate-400 leading-relaxed">
                <p>
                    Apple, the Apple logo, and iPhone are trademarks of Apple Inc., registered in the U.S. and other countries. App Store is a service mark of Apple Inc. Android, Google Play and the Google Play logo are trademarks of Google LLC.
                </p>
            </div>
        </footer>
    )
}