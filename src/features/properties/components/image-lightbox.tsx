"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ImageIcon, Camera } from "lucide-react";
import { gsap } from "gsap";

interface ImageLightboxProps {
  images: string[];
  coverImage: string;
}

export function ImageLightbox({ images, coverImage }: ImageLightboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const allImages = [coverImage, ...images].filter((v, i, a) => a.indexOf(v) === i);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setIsOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setIsOpen(false);
    document.body.style.overflow = "auto";
  };

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % allImages.length);
  }, [allImages.length]);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  }, [allImages.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, nextImage, prevImage]);

  // GSAP animation for lightbox entrance
  useEffect(() => {
    if (isOpen) {
      gsap.fromTo('.lightbox-overlay', 
        { opacity: 0 }, 
        { opacity: 1, duration: 0.4, ease: "power2.out" }
      );
      gsap.fromTo('.lightbox-image',
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, delay: 0.1, ease: "expo.out" }
      );
    }
  }, [isOpen, currentIndex]);

  return (
    <>
      {/* Hero Button Trigger */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
        <button onClick={() => openLightbox(0)} className="bg-white/90 backdrop-blur px-6 py-3 rounded-full text-sm font-bold text-[#2c2a24] hover:bg-white transition flex items-center gap-2 shadow-xl hover:-translate-y-1">
            <Camera className="size-4" /> View Full Gallery ({allImages.length})
        </button>
      </div>

      {/* Grid Previews triggering lightbox */}
      <div className="grid grid-cols-4 gap-1 md:gap-2 lg:gap-4 px-2 lg:px-12 mt-2 -translate-y-4 relative z-20">
         {allImages.slice(1, 5).map((src: string, i: number) => (
           <div key={i} onClick={() => openLightbox(i + 1)} className="relative h-24 md:h-32 lg:h-48 overflow-hidden rounded shadow cursor-pointer group">
             <Image src={src} alt="Gallery item" fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" className="object-cover group-hover:scale-110 transition duration-700" />
             <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
           </div>
         ))}
      </div>

      {isOpen && (
        <div className="lightbox-overlay fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col">
          <div className="flex items-center justify-between p-6 w-full z-10 text-white">
            <div className="text-sm font-bold tracking-widest uppercase">
              {currentIndex + 1} / {allImages.length}
            </div>
            <button onClick={closeLightbox} className="p-2 hover:bg-white/10 rounded-full transition">
              <X className="size-8" />
            </button>
          </div>
          
          <div className="flex-1 relative flex items-center justify-center p-4">
             <button onClick={prevImage} className="absolute left-6 z-10 p-4 rounded-full bg-black/50 hover:bg-white/20 text-white transition backdrop-blur-md hidden md:block border border-white/10">
               <ChevronLeft className="size-6" />
             </button>
             
             <div className="lightbox-image relative w-full max-w-6xl h-full max-h-[75vh]">
                <Image src={allImages[currentIndex]} alt={`Gallery image ${currentIndex + 1}`} fill className="object-contain" sizes="100vw" priority />
             </div>

             <button onClick={nextImage} className="absolute right-6 z-10 p-4 rounded-full bg-black/50 hover:bg-white/20 text-white transition backdrop-blur-md hidden md:block border border-white/10">
               <ChevronRight className="size-6" />
             </button>
          </div>

          <div className="h-32 w-full flex items-center justify-center gap-2 overflow-x-auto px-4 pb-6">
            {allImages.map((src, idx) => (
              <div 
                key={idx} 
                onClick={() => setCurrentIndex(idx)}
                className={`relative h-20 w-32 shrink-0 cursor-pointer overflow-hidden rounded transition-all duration-300 ${currentIndex === idx ? 'ring-2 ring-white scale-105 opacity-100' : 'opacity-40 hover:opacity-100'}`}
              >
                <Image src={src} alt="thumbnail" fill className="object-cover" sizes="128px" />
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
