import Carousels from "./Carousels";
import { Feature } from "./Feature";

export default function CarouselFeature() {
    return (
        <div className="w-full bg-gradient-to-b from-[#F7C95F] to-[#FDB235] py-21  overflow-hidden">

            <div className="px-24">
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#02033B] mb-10 ">
                    Loved by thousands of iPhone<br /> and Android users alike
                </h2>
            </div>
            <Carousels />
            <div className="px-24">

                <Feature />
            </div>
        </div>
    )
}