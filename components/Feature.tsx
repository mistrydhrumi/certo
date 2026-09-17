import * as React from "react"
import { Carousel, CarouselContent, CarouselItem } from "./ui/carousel"






const logos = [
    { src: "/cnbc.svg", alt: "CNBC" },
    { src: "/figure.svg", alt: "New York Post" },
    { src: "/figure (1).svg", alt: "Financial Times" },
    { src: "/figure (2).svg", alt: "Reader's Digest" },
    { src: "/figure (3).svg", alt: "ZDNet" },
    { src: "/figure (4).svg", alt: "WIRED" },
]

export function Feature() {
    return (
        <>
            {/* Featured In Section with Swipeable Carousel */}
            <div className="flex flex-col lg:flex-row items-center gap-6">
                <span className="font-bold text-slate-900 text-lg whitespace-nowrap self-start lg:self-center">
                    Featured in:
                </span>

                <div className="w-full relative">
                    <Carousel
                        opts={{
                            align: "start",

                            dragFree: true,
                        }}
                        className="w-full cursor-grab active:cursor-grabbing"
                    >
                        <CarouselContent className="-ml-2 md:-ml-4">
                            {logos.map((logo, index) => (
                                <CarouselItem key={index} className="pl-2 md:pl-4 basis-1/3 sm:basis-1/4 lg:basis-1/6 flex justify-center items-center">
                                    <div className="  rounded-xl flex items-center justify-center  ">
                                        <img
                                            src={logo.src}
                                            alt={logo.alt}
                                            className="object-contain w-[130px] h-[75px]"
                                        />
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                    </Carousel>

                    {/* Subtle fading edge hint on mobile to indicate scrollability */}
                    <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#FDB235] to-transparent pointer-events-none block sm:hidden" />
                </div>
            </div>
        </>
    )
}