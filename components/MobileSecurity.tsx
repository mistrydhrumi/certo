import * as React from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function MobileSecuritySection() {
    return (
        <section className="w-full bg-white py-16 px-6 md:px-12 lg:px-20">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                {/* Left Column: Text & Buttons */}
                <div className="flex flex-col items-start">
                    <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0d1b2a] leading-tight mb-6">
                        At Certo, mobile security is not an afterthought, it’s what we do.
                    </h2>

                    <p className="text-slate-600 text-base lg:text-lg leading-relaxed mb-8">
                        With years of experience in mobile security and spyware detection, our products have helped countless people safeguard their devices and find peace of mind.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                        {/* Primary Action Button */}
                        <Button
                            className="bg-[#ffb833] hover:bg-[#f3a922] text-[#0d1b2a] font-bold rounded-full px-6 py-6 text-base shadow-md flex items-center justify-center gap-2 group transition-all"
                        >
                            Get Certo for iPhone
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </Button>

                        {/* Secondary Outline Button */}
                        <Button
                            variant="outline"
                            className="border-2 border-[#0d1b2a] text-[#0d1b2a] hover:bg-[#0d1b2a] hover:text-white font-bold rounded-full px-6 py-6 text-base transition-all"
                        >
                            Get Certo for Android
                        </Button>
                    </div>
                </div>

                {/* Right Column: Image with Exact Figma Frame Specs */}
                <div className="relative flex justify-center lg:justify-end">
                    {/* Yellow Decorative Background Frame (Updated with #FFC247 and precise offset/rotation) */}
                    <div
                        className="absolute bg-[#FFC247]  "
                        style={{ width: '482px', height: '482px', top: '-7px', right: '-27px' }}
                    />

                    {/* Main Image Container */}
                    <div className="relative  overflow-hidden">
                        <img
                            src="/mobile-security.svg"
                            alt="User looking at smartphone securely"
                            className="w-[468px] h-[468px] object-cover aspect-[4/3] lg:aspect-[1.1/1]"
                        />
                    </div>
                </div>

            </div>
        </section>
    )
}