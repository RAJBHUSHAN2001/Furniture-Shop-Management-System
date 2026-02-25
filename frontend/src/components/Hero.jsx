import React, { useState, useEffect } from "react";

const Hero = () => {
  const images = [
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=2000",
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=2000"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState({
    hours: 1,
    minutes: 30,
    seconds: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else {
          if (minutes > 0) {
            minutes--;
            seconds = 59;
          } else if (hours > 0) {
            hours--;
            minutes = 59;
            seconds = 59;
          } else {
            clearInterval(timer);
          }
        }
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section
      className="relative w-full overflow-hidden shadow-lg"
      style={{ minHeight: '75vh' }}
    >
      {/* Background Slider */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
        >
          <img
            src={img}
            alt={`Luxury Slide ${index + 1}`}
            className="w-full h-full object-cover transform transition-transform duration-[10000ms] ease-linear scale-105"
            style={{ transform: index === currentIndex ? 'scale(1.1)' : 'scale(1.05)' }}
          />
          {/* Elegant Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-transparent opacity-80"></div>
        </div>
      ))}

      {/* Floating Content Box */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="glass-panel p-10 md:p-20 text-center transform -translate-y-8 animate-fade-in-up border-[var(--brand-primary)]/30 pointer-events-auto shadow-2xl">
          <p className="text-[var(--brand-primary)] tracking-[0.4em] uppercase text-[10px] font-bold mb-4">Limited Time Exclusive</p>
          <h2 className="text-4xl md:text-6xl font-bold text-[var(--text-primary)] mb-8 tracking-tight">
            Elevate Your Space.
          </h2>

          {/* Countdown Timer Badge */}
          <div className="flex gap-4 justify-center mb-8">
            <div className="bg-[var(--bg-surface)] border border-[var(--border-color)] px-4 py-3 min-w-[80px] rounded-lg shadow-sm">
              <span className="block text-3xl font-bold text-[var(--brand-primary)]">{String(timeLeft.hours).padStart(2, "0")}</span>
              <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-widest font-semibold">Hours</span>
            </div>
            <span className="text-3xl text-[var(--text-muted)] self-center font-bold">:</span>
            <div className="bg-[var(--bg-surface)] border border-[var(--border-color)] px-4 py-3 min-w-[80px] rounded-lg shadow-sm">
              <span className="block text-3xl font-bold text-[var(--brand-primary)]">{String(timeLeft.minutes).padStart(2, "0")}</span>
              <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-widest font-semibold">Mins</span>
            </div>
            <span className="text-3xl text-[var(--text-muted)] self-center font-bold">:</span>
            <div className="bg-[var(--bg-surface)] border border-[var(--border-color)] px-4 py-3 min-w-[80px] rounded-lg shadow-sm">
              <span className="block text-3xl font-bold text-[var(--brand-primary)]">{String(timeLeft.seconds).padStart(2, "0")}</span>
              <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-widest font-semibold">Secs</span>
            </div>
          </div>

          <button className="btn-premium w-full sm:w-auto">
            Explore Collection
          </button>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-30">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 shadow-sm border border-white/50 ${currentIndex === index
              ? "bg-[var(--brand-primary)] w-8"
              : "bg-white hover:bg-[var(--brand-light)]"
              }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
