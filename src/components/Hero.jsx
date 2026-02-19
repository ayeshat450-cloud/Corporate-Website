import img1 from "../assets/image1.png"
import img2 from "../assets/image2.png"
import img3 from "../assets/image3.png"
import img4 from "../assets/image4.png"
import f1 from "../assets/f11.png"
import image12 from "../assets/Adobe Express - file.png"
import img14 from "../assets/img14.png"
import image15 from "../assets/img15.png"
import { useState, useEffect, memo } from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"

const slides = [
  {
    images: [img1, image12, img14, image15],
    title: "Electric scooties",
    description:
      "Offer eco friendly, cost effective urban transportation featuring powerful brushless motors, LiFePO₄ lithium batteries for extended life, and smart technology like NFC unlocking. Key benefits include reduced maintenance and fuel costs, high safety standards with CBS disc brakes, and compact designs with ample storage."
  },
  {
    images: [img2, f1],
    title: "Smart Fridges",
    description:
      "Including up to 45 percent energy savings with R600a refrigerant, faster cooling, and advanced food preservation technologies like NatureLock and Vitamin Fresh. Featuring inverter technology, anti fungal gaskets, and wide body designs."
  },
  {
    images: [img3],
    title: "Air Conditioner",
    description:
      "Offer advanced energy efficient inverter technology, significant electricity savings, and rapid multi directional cooling with self cleaning and durable Gold Fin technology."
  },
  {
    images: [img4],
    title: "Bikes (two wheeler)",
    description:
      "Often in collaboration with Lifan, known for being budget friendly, reliable, and backed by a strong locally manufactured parts network."
  },
]

const ImageRotator = memo(function ImageRotator({ images }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!images || images.length <= 1) return

    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % images.length)
    }, 1500)

    return () => clearInterval(interval)
  }, [images])

  return (
    <img
      src={images[index]}
      alt="slide-image"
      className="w-full max-w-lg max-h-105 object-contain rounded-xl transition-opacity duration-500"
    />
  )
})

export default function ImageCarouselDemo() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [carouselApi, setCarouselApi] = useState(null)

  useEffect(() => {
    if (!carouselApi) return
    carouselApi.scrollTo(currentIndex)
  }, [currentIndex, carouselApi])

  return (
    <div
      className="relative w-full"
      style={{ height: "calc(100vh - 72px)" }}
    >
      <div className="absolute inset-0 animate-pulseBackground" />

      <div className="absolute inset-0 flex bg-linear-to-br from-[#240012] via[#090979] to-[#00D4FF] items-center justify-center px-4">
        <div className="w-full max-w-[90%]">
          <Carousel
            className="w-full h-full"
            setApi={setCarouselApi}
            opts={{ align: "start", loop: true }}
          >
            <CarouselContent className="h-full">
              {slides.map((slide, i) => (
                <CarouselItem key={i} className="h-full">
                  <div className="flex flex-col md:flex-row items-center h-full w-full gap-8 px-10">
                    
                    <div className="md:w-1/2 w-full text-left">
                      <h1 className="text-white text-3xl md:text-4xl font-semibold mb-3">
                        {slide.title}
                      </h1>

                      <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-md">
                        {slide.description}
                      </p>
                    </div>

                    <div className="md:w-1/2 w-full flex justify-center">
                      <ImageRotator images={slide.images} />
                    </div>

                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full border-2 border-white transition-all ${
              currentIndex === index ? "bg-white" : "bg-transparent"
            }`}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes pulseBackground {
          0% { background-color: #000000; }
          50% { background-color: #111111; }
          100% { background-color: #000000; }
        }
        .animate-pulseBackground {
          animation: pulseBackground 5s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
