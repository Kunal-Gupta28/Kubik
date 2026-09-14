import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CatCabStoryModal = ({ isOpen, onClose }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Scene 1: The Booking & Pickup",
      desc: "Cute fluffy Kitty requested a Kubik Taxi cab from the cozy city street corner with her tiny suitcase!",
      image: "/cat_cab_pickup.jpg",
      badge: "🚕 Dispatch Arrived",
      tagline: "Live GPS Pickup at Cozy Street",
    },
    {
      title: "Scene 2: Safe & Comfortable Ride",
      desc: "Kitty is strapped into her seatbelt in the yellow Kubik cab, enjoying the glowing neon city lights with Captain Doggo!",
      image: "/cat_cab_inside.jpg",
      badge: "⭐ 5-Star Captain Journey",
      tagline: "Destination: Fish & Milk Lounge",
    },
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-4xl bg-zinc-950 border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl text-white"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-zinc-800">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-2xl bg-amber-400 text-black font-extrabold text-lg">
                🐱🚕
              </div>
              <div>
                <h3 className="text-xl font-extrabold tracking-tight">
                  Kitty's Kubik Taxi Journey
                </h3>
                <p className="text-xs text-amber-400 font-medium">
                  3D Animated Cartoon Story
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <i className="ri-close-line text-2xl"></i>
            </button>
          </div>

          {/* Media Player Showcase */}
          <div className="relative w-full aspect-video bg-black overflow-hidden flex items-center justify-center">
            <img
              src={slides[currentSlide].image}
              alt={slides[currentSlide].title}
              className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
            />

            {/* Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 pointer-events-none" />

            {/* Badge Overlay */}
            <div className="absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              {slides[currentSlide].badge}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={() =>
                setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
              }
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 backdrop-blur-md transition-all active:scale-95 btn-interactive cursor-pointer z-10"
            >
              <i className="ri-arrow-left-s-line text-2xl"></i>
            </button>

            <button
              onClick={() =>
                setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 backdrop-blur-md transition-all active:scale-95 btn-interactive cursor-pointer z-10"
            >
              <i className="ri-arrow-right-s-line text-2xl"></i>
            </button>
          </div>

          {/* Footer Details & Slide Indicator */}
          <div className="p-6 bg-zinc-900/90 border-t border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-1">
                {slides[currentSlide].tagline}
              </span>
              <h4 className="text-lg font-bold text-white mb-1">
                {slides[currentSlide].title}
              </h4>
              <p className="text-xs text-zinc-400 max-w-xl">
                {slides[currentSlide].desc}
              </p>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center space-x-2 shrink-0">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    currentSlide === idx
                      ? "w-8 bg-amber-400"
                      : "w-2.5 bg-zinc-700 hover:bg-zinc-500"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CatCabStoryModal;
