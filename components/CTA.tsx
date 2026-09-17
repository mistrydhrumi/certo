import { ArrowRight } from "lucide-react"

export default function CTA() {
    return (
        <section className="w-full py-20 md:py-28 px-20 sm:px-40 bg-gradient-to-b from-[#2925CC] to-[#4B48E5] text-center flex flex-col items-center justify-center">
            <div className="max-w-4xl mx-auto flex flex-col items-center">

                {/* Main Heading */}
                <h2 className="text-[34px] sm:text-4xl md:text-5xl font-extrabold text-white mb-12 tracking-tight">
                    Is someone spying on your phone?
                </h2>

                {/* Subtitle */}
                <p className="text-indigo-100 text-base sm:text-lg mb-14 font-normal">
                    Find out with Certo
                </p>

                {/* Buttons Container */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">

                    {/* iPhone Button */}
                    <a
                        href="/iphone"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FFB833] hover:bg-[#F2A922] text-[#02033B] font-extrabold px-8 py-4 rounded-full transition-colors text-sm shadow-md group"
                    >
                        Get Certo for iPhone
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </a>

                    {/* Android Button */}
                    <a
                        href="/android"
                        className="w-full sm:w-auto inline-flex items-center justify-center border-2 border-white hover:bg-white hover:text-[#4335DE] text-white font-extrabold px-8 py-4 rounded-full transition-colors text-sm"
                    >
                        Get Certo for Android
                    </a>

                </div>

            </div>
        </section>
    )
}