import { ArrowRight } from "lucide-react"

export default function ReadStory() {
    return (
        <section className="w-full py-12 md:py-[84px] px-6 sm:px-8 lg:px-[264px] bg-white">
            {/* Inner grid layout */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">

                {/* Left Card: Read Our Story */}
                <div className="bg-gradient-to-b from-[#F7C95F] to-[#FDB235] rounded-[2.5rem] p-8 sm:p-12 flex flex-col justify-between shadow-sm h-full min-h-[320px]">
                    <div>
                        <h3 className="text-3xl sm:text-4xl font-extrabold text-[#02033B] mb-4 tracking-tight">
                            Read our story
                        </h3>
                        <p className="text-[#02033B] text-base sm:text-lg leading-relaxed">
                            Find out why thousands trust Certo to secure their mobile world.
                        </p>
                    </div>

                    <div className="pt-12">
                        <a
                            href="/about"
                            className="inline-flex items-center justify-center gap-2 bg-[#4335DE] hover:bg-[#3730A3] text-white font-extrabold px-6 py-3.5 rounded-full transition-colors text-sm group shadow-md"
                        >
                            About us
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                        </a>
                    </div>
                </div>

                {/* Right Card: Help Center */}
                <div className="bg-[#F8FAFC] md:bg-white border border-slate-100 md:border-none rounded-[2.5rem] p-8 sm:p-12 flex flex-col justify-between h-full min-h-[320px] shadow-sm md:shadow-none">
                    <div>
                        <h3 className="text-3xl sm:text-4xl font-extrabold text-[#02033B] mb-4 tracking-tight">
                            Help Center
                        </h3>
                        <p className="text-[#02033B] text-base sm:text-lg leading-relaxed">
                            Help topics, getting started guides and FAQs.
                        </p>
                    </div>

                    <div className="pt-12">
                        <a
                            href="/help"
                            className="inline-flex items-center justify-center border-2 border-[#02033B] hover:bg-[#02033B] hover:text-white text-[#02033B] font-extrabold px-6 py-3 rounded-full transition-colors text-sm"
                        >
                            Visit help center
                        </a>
                    </div>
                </div>

            </div>
        </section>
    )
}