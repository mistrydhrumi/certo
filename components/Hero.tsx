
import Image from "next/image";
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Hero() {
    return (
        <section className="relative w-full min-h-[708px] bg-cover bg-center bg-no-repeat pt-[69px] items-center justify-between flex flex-col lg:flex-row overflow-hidden">
            {/* Left Content Area */}
            <div className="z-10 flex-1 max-w-[680px] px-6 lg:pl-[177px] pt-8 lg:pt-[66px]">
                <h1 className="font-inter font-extrabold text-[42px] md:text-[48px] lg:text-[60px] leading-[44px] sm:leading-[56px] lg:leading-[75px] text-[#02033B] tracking-[-1.2px] pb-[24px] lg:pb-[32px]">
                    Your mobile privacy is our mission
                </h1>
                <p className="font-inter font-normal text-[16px] sm:text-[18px] lg:text-[20px] leading-[26px] lg:leading-[30px] text-[#02033B] pb-[36px] lg:pb-[48px] max-w-[520px]">
                    Think your phone has been hacked? Our trusted apps make it easy for you to scan, detect and remove threats from your iPhone and Android devices.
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

            {/* Right Hero Image with Overlapping Phone Mockup */}
            <div className="relative flex-shrink-0 mt-12 lg:mt-0 w-full lg:w-auto flex justify-center lg:block">
                {/* Person Background Image with Blue Border */}
                <div className="relative z-0">
                    <Image
                        src="/home-header-2.png.svg"
                        alt="Person using phone"
                        width={680}
                        height={680}
                        className="hidden lg:block md:block md:w-fit object-cover border-t-[16px] lg:border-t-[26px] border-l-[16px] lg:border-l-[26px] border-[#4335DE] w-[340px] sm:w-[450px] lg:w-[680px] h-auto "
                        priority
                    />
                </div>

                {/* Overlapping Phone Mockup */}
                {/* Changed "absolute" to "hidden md:absolute" */}
                <div className=" md:absolute top-1/2 left-[50px] lg:left-[70px] -translate-y-1/2 z-10">
                    <Image
                        src="/android-dashboard-certo-2.png.svg"
                        alt="Certo app interface on phone"
                        width={280}
                        height={535}
                        className="hidden lg:block md:block md:w-fit w-[220px] lg:w-[285px] h-auto rounded-2xl"
                    />
                </div>

            </div>
        </section>
    );
}