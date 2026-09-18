import { ArrowRight } from "lucide-react";
import React from "react";

interface FeatureItem {
    icon: string;
    title: string;
    description: string;
}

const features: FeatureItem[] = [
    {
        icon: "/spyware-eye.svg",
        title: "Spyware detection",
        description:
            "Our advanced spyware detection engine can identify if a device contains spyware or bugging software.",
    },
    {
        icon: "/keylogger.svg",
        title: "Keylogger detection",
        description:
            "Find malicious keyboards installed on your device that could allow someone to record things you type (e.g. passwords).",
    },
    {
        icon: "/find-tracking.svg",
        title: "Find tracking apps",
        description:
            "Check which apps can access your location, microphone or camera. Get alerted if a known tracking app is installed.",
    },
    {
        icon: "/os-integrity.svg",
        title: "OS integrity check",
        description:
            "Analyze your operating system for signs of tampering that could compromise security, such as Jailbreaking.",
    },
    {
        icon: "/threat-removal.svg",
        title: "Threat removal",
        description:
            "Our intelligent scan will either safely remove threats for you or provide easy-to-follow instructions.",
    },
    {
        icon: "/easy-to-use.svg",
        title: "Easy to use",
        description:
            "We create easy to use apps that can check your device for vulnerabilities in a matter of minutes.",
    },
];

export default function Spyware() {
    return (
        <section className="font-inter bg-gradient-to-b from-[#F3F8FF] to-[#E7EFFA] w-full py-12 md:py-[84px] px-6 sm:px-8 lg:px-[264px] bg-white">
            {/* Synchronized container width to max-w-7xl */}
            <div className="max-w-7xl mx-auto text-center">
                {/* Section Heading */}
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight mb-12">
                    Get your freedom back, stop mobile <br className="hidden sm:block" />
                    spyware today
                </h2>

                {/* Card Container */}
                <div className="bg-white rounded-[48px] shadow-xl  sm:p-12">
                    {/* Features Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-8 px-2 sm:px-8 mb-12">
                        {features.map((feature, index) => (
                            <div key={index} className="flex flex-col items-center text-center">
                                <div className="w-14 h-14 mb-4 flex items-center justify-center">
                                    <img
                                        src={feature.icon}
                                        alt={feature.title}
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                                <h3 className="text-lg font-bold text-[#111827] mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Call to Action Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 ">
                        {/* Primary Button */}
                        <button className="w-full sm:w-auto inline-flex items-center justify-center bg-[#fbbf24] hover:bg-[#f59e0b] text-[#111827] font-extrabold px-8 py-3.5 rounded-full shadow-md transition-all duration-200 group">
                            Get Certo for iPhone
                            <ArrowRight className="w-4 h-4  transition-transform group-hover:translate-x-0.5" />
                        </button>

                        {/* Secondary Button */}
                        <button className="w-full sm:w-auto inline-flex items-center justify-center bg-white hover:bg-gray-50 text-[#111827] font-extrabold px-8 py-3.5 rounded-full border-2 border-[#111827] transition-all duration-200">
                            Get Certo for Android
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}