import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Moon, Sun, Home, Package, BarChart3, Award, Clock, Phone, Zap } from 'lucide-react';

// Slide Components
import TitleSlide from './slides/TitleSlide';
import AboutSlide from './slides/AboutSlide';
import ProductsSlide from './slides/ProductsSlide';
import AdvantagesSlide from './slides/AdvantagesSlide';
import ComparisonSlide from './slides/ComparisonSlide';
import TechnologySlide from './slides/TechnologySlide';
import ContactSlide from './slides/ContactSlide';

const slides = [
  { id: 0, name: 'Главная', icon: Home, component: TitleSlide },
  { id: 1, name: '50 лет', icon: Clock, component: AboutSlide },
  { id: 2, name: 'Продукция', icon: Package, component: ProductsSlide },
  { id: 3, name: 'Преимущества', icon: Award, component: AdvantagesSlide },
  { id: 4, name: 'Сравнение', icon: BarChart3, component: ComparisonSlide },
  { id: 5, name: 'Технологии', icon: Zap, component: TechnologySlide },
  { id: 6, name: 'Контакты', icon: Phone, component: ContactSlide },
];

// AI Personalization Hook
const usePersonalization = () => {
  const [visitCount, setVisitCount] = useState(1);
  const [preferredProducts, setPreferredProducts] = useState<string[]>([]);
  const [timeOfDay, setTimeOfDay] = useState<'morning' | 'afternoon' | 'evening' | 'night'>('morning');

  useEffect(() => {
    const stored = localStorage.getItem('makel_visits');
    const count = stored ? parseInt(stored) + 1 : 1;
    setVisitCount(count);
    localStorage.setItem('makel_visits', count.toString());

    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) setTimeOfDay('morning');
    else if (hour >= 12 && hour < 17) setTimeOfDay('afternoon');
    else if (hour >= 17 && hour < 21) setTimeOfDay('evening');
    else setTimeOfDay('night');

    const storedProducts = localStorage.getItem('makel_interests');
    if (storedProducts) setPreferredProducts(JSON.parse(storedProducts));
  }, []);

  const trackInterest = (product: string) => {
    const updated = [...new Set([...preferredProducts, product])];
    setPreferredProducts(updated);
    localStorage.setItem('makel_interests', JSON.stringify(updated));
  };

  const getGreeting = () => {
    const greetings = {
      morning: 'Доброе утро',
      afternoon: 'Добрый день',
      evening: 'Добрый вечер',
      night: 'Доброй ночи'
    };
    return greetings[timeOfDay];
  };

  return { visitCount, preferredProducts, trackInterest, getGreeting, timeOfDay };
};

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isDark, setIsDark] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const personalization = usePersonalization();

  useEffect(() => {
    setMounted(true);
    // Check system preference
    if (typeof window !== 'undefined') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDark(prefersDark);
    }
    
    // Loading animation
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (mounted) {
      document.body.classList.toggle('dark', isDark);
    }
  }, [isDark, mounted]);

  const goToSlide = useCallback((index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  }, [currentSlide]);

  const nextSlide = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      }
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'Home') goToSlide(0);
      if (e.key === 'End') goToSlide(slides.length - 1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, goToSlide]);

  // Touch/swipe navigation
  useEffect(() => {
    let touchStartX = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].clientX;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      const touchEndX = e.changedTouches[0].clientX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) nextSlide();
        else prevSlide();
      }
    };
    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchend', handleTouchEnd);
    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [nextSlide, prevSlide]);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? '-100%' : '100%',
      opacity: 0,
      scale: 0.95,
    }),
  };

  if (!mounted) {
    return null;
  }

  // Loading Screen
  if (isLoading) {
    return (
      <div className={`fixed inset-0 flex items-center justify-center ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 mx-auto mb-6"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="45" fill="none" stroke="url(#grad)" strokeWidth="4" strokeDasharray="70 200" />
            </svg>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}
            style={{ fontFamily: 'Space Grotesk' }}
          >
            MAKEL
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className={`mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
          >
            Загрузка презентации...
          </motion.p>
        </motion.div>
      </div>
    );
  }

  const CurrentSlideComponent = slides[currentSlide].component;

  return (
    <div className={`fixed inset-0 overflow-hidden ${isDark ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Background Effects */}
      <div className="absolute inset-0 mesh-gradient opacity-50" />
      
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-2 h-2 rounded-full ${isDark ? 'bg-blue-500/30' : 'bg-blue-400/20'}`}
            style={{
              left: `${10 + i * 15}%`,
            }}
            animate={{
              y: [800, -20],
              x: [0, Math.sin(i) * 50],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              delay: i * 2,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gray-200/20 z-50">
        <motion.div
          className="h-full progress-bar"
          initial={{ width: 0 }}
          animate={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>

      {/* Header */}
      <header className="absolute top-4 left-4 right-4 z-50 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isDark ? 'bg-white/10' : 'bg-gray-900/10'}`}>
            <span className="text-xl font-bold gradient-text">M</span>
          </div>
          <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Space Grotesk' }}>
            MAKEL
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4"
        >
          <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {currentSlide + 1} / {slides.length}
          </span>
          <button
            onClick={() => setIsDark(!isDark)}
            className={`p-2 rounded-xl transition-all ${isDark ? 'bg-white/10 hover:bg-white/20' : 'bg-gray-900/10 hover:bg-gray-900/20'}`}
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </motion.div>
      </header>

      {/* Main Slide Area */}
      <main className="relative w-full h-full">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center justify-center p-8 pt-20 pb-24"
          >
            <CurrentSlideComponent isDark={isDark} personalization={personalization} />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation Arrows */}
      <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-40">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: currentSlide > 0 ? 1 : 0.3, x: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className={`pointer-events-auto p-3 rounded-full backdrop-blur-xl transition-all ${
            isDark ? 'bg-white/10 hover:bg-white/20' : 'bg-gray-900/10 hover:bg-gray-900/20'
          } ${currentSlide === 0 ? 'cursor-not-allowed' : ''}`}
        >
          <ChevronLeft size={24} />
        </motion.button>
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: currentSlide < slides.length - 1 ? 1 : 0.3, x: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className={`pointer-events-auto p-3 rounded-full backdrop-blur-xl transition-all ${
            isDark ? 'bg-white/10 hover:bg-white/20' : 'bg-gray-900/10 hover:bg-gray-900/20'
          } ${currentSlide === slides.length - 1 ? 'cursor-not-allowed' : ''}`}
        >
          <ChevronRight size={24} />
        </motion.button>
      </div>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-4 left-1/2 -translate-x-1/2 z-50">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`flex items-center gap-1 p-2 rounded-2xl backdrop-blur-xl ${
            isDark ? 'bg-white/10' : 'bg-gray-900/10'
          }`}
        >
          {slides.map((slide, index) => {
            const Icon = slide.icon;
            return (
              <motion.button
                key={slide.id}
                onClick={() => goToSlide(index)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all ${
                  currentSlide === index
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                    : isDark
                    ? 'hover:bg-white/10 text-gray-400 hover:text-white'
                    : 'hover:bg-gray-900/10 text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon size={16} />
                <span className={`text-xs font-medium transition-all ${currentSlide === index ? 'max-w-20' : 'max-w-0'} overflow-hidden whitespace-nowrap`}>
                  {slide.name}
                </span>
              </motion.button>
            );
          })}
        </motion.div>
      </nav>

      {/* Keyboard hints */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className={`absolute bottom-20 left-1/2 -translate-x-1/2 text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}
      >
        Используйте ← → или свайп для навигации
      </motion.div>
    </div>
  );
}
