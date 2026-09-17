import { ArrowRight } from "lucide-react"

export default function ReadStory() {
    return (
        <section className="w-full py-12 md:py-[84px] px-4 sm:px-8 md:px-12 lg:px-[264px] bg-white">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-[72px] items-center">

                {/* Left Card: Read Our Story */}
                <div className="bg-gradient-to-b from-[#F7C95F] to-[#FDB235] rounded-[2.5rem] p-8 md:p-12 flex flex-col justify-between shadow-sm h-full min-h-[320px]">
                    <div>
                        <h3 className="text-2xl md:text-3xl font-extrabold text-[#02033B] mb-3 tracking-tight">
                            Read our story
                        </h3>
                        <p className="text-[#02033B] text-base md:text-lg leading-relaxed max-w-md">
                            Find out why thousands trust Certo to secure their mobile world.
                        </p>
                    </div>

                    <div className="pt-8">
                        <a
                            href="/about"
                            className="inline-flex items-center justify-center gap-2 bg-[#4335DE] hover:bg-[#3730A3] text-white font-extrabold px-6 py-3.5 rounded-full transition-colors text-sm group"
                        >
                            About us
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                        </a>
                    </div>
                </div>

                <div className="bg-white p-8 md:p-12 flex flex-col justify-between h-full min-h-[320px]">
                    <div>
                        <h3 className="text-2xl md:text-3xl font-normal text-[#02033B] mb-3 tracking-tight">
                            Help Center
                        </h3>
                        <p className="text-[#02033B] text-base md:text-lg leading-relaxed max-w-md">
                            Help topics, getting <br className="hidden sm:inline" />
                            started guides and FAQs.
                        </p>
                    </div>

                    <div className="pt-8">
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