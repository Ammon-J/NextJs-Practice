"use client";

import React, { useState } from 'react';

const gallery = {
  images: [
    { id: 1, src: "/aventador.jpg", alt: 'Lamborghini Aventador', orientation: "horizontal" },
    { id: 2, src: "/cars-on-street.jpg", alt: 'Cars on street', orientation: "horizontal" },
    { id: 3, src: "/cuntach.jpg", alt: 'Lamborghini Countach', orientation: "vertical" },
    { id: 4, src: "/huracan.jpg", alt: 'Lamborghini Huracan', orientation: "horizontal" },
    { id: 5, src: "/svg-back.jpg", alt: 'SVG Background', orientation: "horizontal" },
  ]
};

export default function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === gallery.images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? gallery.images.length - 1 : prev - 1));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', width: '100%' }}>
      <div 
        style={{ 
          position: 'relative', 
          width: '100%', 
          aspectRatio: '16 / 9', 
          backgroundColor: '#f5f5f5', 
          borderRadius: '8px', 
          overflow: 'hidden',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        {/* Main Image */}
        <img
          src={gallery.images[currentIndex].src}
          alt={gallery.images[currentIndex].alt}
          style={{ 
            objectFit: gallery.images[currentIndex].orientation === "vertical" ? "contain" : "cover",
            width: "100%",
            height: "100%"
          }}
        />

        {/* Navigation Arrows */}
        <div 
          style={{ 
            position: 'absolute', 
            width: '100%', 
            height: '100%', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            padding: '16px'
          }}
        >
          <button onClick={prevSlide} style={{ background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '40px', height: '40px' }}>&lt;</button>
          <button onClick={nextSlide} style={{ background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '40px', height: '40px' }}>&gt;</button>
        </div>
      </div>

      {/* Caption and Counter */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <p style={{ fontWeight: 'bold', margin: 0 }}>
          {gallery.images[currentIndex].alt}
        </p>
        <p style={{ fontSize: '14px', color: '#666', margin: 0 }}>
          {currentIndex + 1} / {gallery.images.length}
        </p>
      </div>
    </div>
  );
}