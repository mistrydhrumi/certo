import { Card, CardContent } from "@/components/ui/card"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from "@/components/ui/carousel"

function StarRating() {
    return (
        <div className="flex gap-1 text-amber-400 mb-3">
            {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
        </div>
    )
}

const reviews = [
    {
        quote: "Does exactly what it says. Clear to read and understand. This is now the second iPhone we've used it on and would certainly recommend this app.",
        author: "colinandmandy94",
    },
    {
        quote: "Love the ease and efficiency. Awesome app. Very informative and insightful if wanting to know more about your device. The added breach check is a great bonus. Check any email of they've ever been named in a data breach from years ago. Sweet tool. Love it highly recommend.",
        author: "Jennifer Black",
    },
    {
        quote: "This app is good if you need to identify certain vulnerabilities on your iPhone. If you have any issues, their customer service was quite helpful and responsive.",
        author: "Phillip Colligan",
    },
    {
        quote: "I wish I knew about this earlier. Great interface and works smoothly across all devices. Truly a lifesaver for privacy checks.",
        author: "Leslie K.",
    },
    {
        quote: "Does exactly what it says. Clear to read and understand. This is now the second iPhone we've used it on and would certainly recommend this app.",
        author: "colinandmandy94",
    },
    {
        quote: "Does exactly what it says. Clear to read and understand. This is now the second iPhone we've used it on and would certainly recommend this app.",
        author: "colinandmandy94",
    },
]

export default function Carousels() {
    return (
        <div className="w-full relative py-4">
            {/* Left Fade Gradient for both Mobile and Large Desktops */}
            <div className="absolute left-0 top-0 bottom-0 w-16  to-transparent pointer-events-none z-20" />

            <Carousel
                opts={{
                    align: "start",
                    loop: true,
                    dragFree: false,
                }}
                className="w-full mb-16 cursor-grab active:cursor-grabbing"
            >
                <CarouselContent className="">
                    {reviews.map((review, index) => (
                        <CarouselItem key={index} className="pl-4 basis-full sm:basis-[400px] lg:basis-[400px] md:basis-[300px]">
                            <div className="p-2 sm:p-4 lg:p-8 md:p-4 ">
                                <Card className="p-[36px_36px_96px_36px] md:p-[36px_36px_48px_36px] ring-0 w-[400px] h-[310px] max-w-full rounded-[48px] bg-white border-none shadow-[12px_12px_20px_rgba(0,0,0,0.1)]">
                                    <CardContent className="flex flex-col justify-between h-full gap-[24px] p-0">
                                        <div>
                                            <StarRating />
                                            <p className="text-[#02033B] text-sm  md:text-xs lg:text-sm sm:text-xs leading-relaxed">
                                                {review.quote}
                                            </p>
                                        </div>
                                        <span className="font-bold text-[#02033B] text-sm  md:text-sm sm:text-xs">
                                            {review.author}
                                        </span>
                                    </CardContent>
                                </Card>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>

            {/* Right Fade Gradient for both Mobile and Large Desktops */}
            <div className="absolute right-0 top-0 bottom-0 w-16  to-transparent pointer-events-none z-20" />
        </div>
    )
}