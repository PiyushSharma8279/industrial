import React, { useState, useEffect, useRef, useCallback } from "react";

const slides = [
  {
    title: "Heavy Duty Industrial Racks",
    subtitle: "Strength. Durability. Efficiency.",
    img: "https://png.pngtree.com/thumb_back/fh260/background/20260103/pngtree-industrial-landscape-at-sunset-image_21012102.webp",
  },
  {
    title: "Custom Warehouse Solutions",
    subtitle: "Designed for your operations.",
    img: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Built to Last",
    subtitle: "Engineered for heavy loads and reliability.",
    img: "https://www.shutterstock.com/image-photo/laser-cut-engraving-metallurgy-milling-260nw-2475387515.jpg",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const autoplay = useRef(true);

  const go = useCallback(
    (i) => setIndex((i + slides.length) % slides.length),
    []
  );

  const prev = useCallback(() => go(index - 1), [index, go]);
  const next = useCallback(() => go(index + 1), [index, go]);

 
  useEffect(() => {
    const timer = setInterval(() => {
      if (autoplay.current) {
        setIndex((i) => (i + 1) % slides.length);
      }
    }, 3000);
    return () => clearInterval(timer);
  }, []);

 
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  return (
    <section
      className="relative h-screen overflow-hidden bg-black"
      onMouseEnter={() => (autoplay.current = false)}
      onMouseLeave={() => (autoplay.current = true)}
      aria-roledescription="carousel"
    >
    
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            i === index ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          aria-hidden={i !== index}
        >
      
          <img
            src={s.img}
            alt={s.title}
            loading="lazy"
            className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[6000ms] ${
              i === index ? "scale-105" : "scale-100"
            }`}
          />

      
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

      
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
              <div className="md:w-1/2 bg-black/40 backdrop-blur-md p-8 md:p-10 rounded-2xl shadow-2xl">
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
                  {s.title}
                </h1>
                <p className="mt-4 text-lg text-gray-200">
                  {s.subtitle}
                </p>

                <div className="mt-6 flex flex-wrap gap-4">
                  <a
                    href="#products"
                    className="bg-orange-600 hover:bg-orange-700 transition px-6 py-3 rounded-lg text-white font-semibold shadow-lg"
                  >
                    Explore Products
                  </a>
                  <a
                    href="#contact"
                    className="border border-white/80 hover:bg-white hover:text-gray-900 transition px-6 py-3 rounded-lg text-white font-semibold"
                  >
                    Contact Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

   
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/30 transition text-white p-3 md:p-4 rounded-full backdrop-blur shadow-xl z-20"
      >
        ❮
      </button>

      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/30 transition text-white p-3 md:p-4 rounded-full backdrop-blur shadow-xl z-20"
      >
        ❯
      </button>

 
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            className={`h-3 w-3 rounded-full transition-all ${
              i === index
                ? "bg-orange-500 scale-125 shadow"
                : "bg-white/50 hover:bg-white"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}


