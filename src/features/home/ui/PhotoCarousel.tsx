'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const photos = [
    {
        src: "/photos/banda-musica.jpg",
        category: "CULTURA",
        title: "Talento Artístico",
        subtitle: "Una formación integral que abarca la cultura y la música.",
    },
    {
        src: "/photos/clausura-2025.jpg",
        category: "EVENTO",
        title: "Clausura 2025",
        subtitle: "Celebrando el éxito del año académico.",
    },
    {
        src: "/photos/discurso-clausura.jpg",
        category: "LIDERAZGO",
        title: "Liderazgo Institucional",
        subtitle: "Mensaje de clausura y compromiso educativo.",
    },
    {
        src: "/photos/spelling-bee-2025.jpg",
        category: "LOGRO",
        title: "Excelencia Académica",
        subtitle: "Spelling Bee Contest 2025: Fomentando el aprendizaje del inglés.",
    },
    {
        src: "/photos/entrega-juguetes.jpg",
        category: "SOLIDARIDAD",
        title: "Espíritu de Solidaridad",
        subtitle: "Compartiendo alegría con nuestra comunidad escolar.",
    },
];

export default function PhotoCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % photos.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + photos.length) % photos.length);
    };

    useEffect(() => {
        const timer = setInterval(() => {
            nextSlide();
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative group">
            <div className="overflow-hidden rounded-2xl shadow-lg border border-black/5 bg-gray-100 h-[240px] sm:h-[320px] lg:h-[420px]">
                <div
                    className="flex h-full transition-transform duration-700 ease-in-out"
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                    {photos.map((photo, index) => (
                        <div key={index} className="min-w-full h-full relative">
                            <Image
                                src={photo.src}
                                alt={photo.title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 1280px) 100vw, 1280px"
                                priority={index === 0}
                            />
                            {/* Premium Overlays */}
                            <div className="absolute inset-0 bg-black/10 z-[1]" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent z-[2]" />

                            {/* Tag */}
                            <div className="absolute top-5 left-5 z-[3]">
                                <span className="bg-white/15 text-white/90 rounded-full px-3 py-1 text-[10px] font-bold tracking-widest backdrop-blur-md border border-white/10 uppercase">
                                    {photo.category}
                                </span>
                            </div>

                            {/* Caption */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 z-[3] text-white">
                                <h3 className="font-bold text-xl sm:text-2xl lg:text-3xl leading-tight">
                                    {photo.title}
                                </h3>
                                <p className="mt-2 text-white/85 text-sm sm:text-base max-w-2xl font-medium leading-relaxed">
                                    {photo.subtitle}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Navigation Arrows */}
            {photos.length > 1 && (
                <>
                    <button
                        onClick={(e) => { e.stopPropagation(); prevSlide(); }}
                        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 outline-none ring-2 ring-transparent focus:ring-white/40"
                        aria-label="Imagen anterior"
                    >
                        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); nextSlide(); }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 outline-none ring-2 ring-transparent focus:ring-white/40"
                        aria-label="Siguiente imagen"
                    >
                        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </>
            )}

            {/* Dots */}
            {photos.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
                    {photos.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 ${index === currentIndex
                                    ? 'bg-white w-6 sm:w-8'
                                    : 'bg-white/40 hover:bg-white/60'
                                }`}
                            aria-label={`Ir a la imagen ${index + 1}`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
