import Carousels from "./Carousels";
import { Feature } from "./Feature";

export default function CarouselFeature() {
    return (
        <div className="w-full bg-gradient-to-b from-[#F7C95F] to-[#FDB235]  overflow-hidden">

            <div className="px-4 sm:px-8 md:px-12 lg:px-16 py-10 sm:py-12 md:py-14 lg:py-16">
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#02033B]  ">
                    Loved by thousands of iPhone<br /> and Android users alike
                </h2>
            </div>
            <Carousels />
            <div className="px-4 sm:px-16 md:px-20 lg:px-24 py-10 sm:py-12 md:py-14 lg:py-16">

                <Feature />
            </div>
        </div>
    )
}