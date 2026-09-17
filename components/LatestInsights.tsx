import * as React from "react"
import { ArrowRight } from "lucide-react"

const insights = [
    {
        tag: "Expertise",
        title: "Signs Your Ex Is Spying On You",
        description: "In an ideal world, after a relationship ends both you and your ex will move on. But what if they can't let go, and start spying on your...",
        image: "/figure1.svg", // Placeholder for card 1 image
        link: "#",
    },
    {
        tag: "Guides",
        title: "How to Remove a Hacker from Your Samsung Phone",
        description: "Samsung is the second most popular manufacturer of smartphones in the world, with a market share of 28.19% compared to Apple's 28.43% as...",
        image: "/figure2.svg", // Placeholder for card 2 image
        link: "#",
    },
    {
        tag: "Expertise",
        title: "Is Your Cell Phone Under Surveillance?",
        description: "In today's surveillance state, it can feel like your every move is being watched. Although your mind may be conjuring up images of CCTV...",
        image: "/figure3.svg", // Placeholder for card 3 image
        link: "#",
    },
]

export default function LatestInsights() {
    return (
        <section className="w-full py-20 px-4 sm:px-6 md:px-12 bg-[#F3F8FF]">
            <div className="max-w-6xl mx-auto flex flex-col items-center">

                {/* Section Title */}
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#02033B] mb-14 tracking-tight text-center">
                    Latest insights
                </h2>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full mb-12">
                    {insights.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col overflow-hidden group transition-all duration-300 hover:shadow-md"
                        >
                            {/* Card Image Container */}
                            <div className="relative h-56 w-full overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                {/* Tag Pill */}
                                <div className="absolute top-4 left-4">
                                    <span className="bg-white/90 backdrop-blur-md text-[#02033B] text-xs font-bold px-3.5 py-1.5 rounded-full shadow-sm">
                                        {item.tag}
                                    </span>
                                </div>
                            </div>

                            {/* Card Content */}
                            <div className="p-8 flex flex-col justify-between flex-grow">
                                <div>
                                    <h3 className="text-xl font-extrabold text-[#02033B] mb-3 leading-snug group-hover:text-[#4335DE] transition-colors">
                                        {item.title}
                                    </h3>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View All Insights Button */}
                <div>
                    <a
                        href="/insights"
                        className="inline-flex items-center justify-center gap-2 bg-[#FFB833] hover:bg-[#F2A922] text-[#02033B] font-extrabold px-8 py-4 rounded-full transition-colors text-sm shadow-sm group"
                    >
                        View all insights
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                </div>

            </div>
        </section>
    )
}