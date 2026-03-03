import { motion } from 'framer-motion';

interface SlideProps {
  isDark: boolean;
  personalization: {
    getGreeting: () => string;
    visitCount: number;
  };
}

export default function TitleSlide({ isDark, personalization }: SlideProps) {
  const words = ['КАЧЕСТВО', 'НАДЁЖНОСТЬ', 'ИННОВАЦИИ', 'БЕЗОПАСНОСТЬ'];

  return (
    <div className="w-full h-full flex items-center justify-center relative">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] opacity-10"
        >
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <defs>
              <linearGradient id="circleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
            <circle cx="200" cy="200" r="180" fill="none" stroke="url(#circleGrad)" strokeWidth="0.5" />
            <circle cx="200" cy="200" r="150" fill="none" stroke="url(#circleGrad)" strokeWidth="0.5" />
            <circle cx="200" cy="200" r="120" fill="none" stroke="url(#circleGrad)" strokeWidth="0.5" />
          </svg>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <div className="text-center lg:text-left">
          {/* Personalized Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`text-lg mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
          >
            {personalization.getGreeting()}! 
            {personalization.visitCount > 1 && ` Рады видеть вас снова`}
          </motion.p>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-6xl lg:text-8xl font-bold mb-6"
            style={{ fontFamily: 'Space Grotesk' }}
          >
            <span className="gradient-text">MAKEL</span>
          </motion.h1>

          {/* Animated Tagline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-8"
          >
            <p className={`text-xl lg:text-2xl ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Электроустановочные изделия
            </p>
            <p className="text-3xl lg:text-4xl font-bold mt-2">
              <span className="gradient-text-gold">50 лет</span>
              <span className={`ml-3 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>совершенства</span>
            </p>
          </motion.div>

          {/* Animated Keywords */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap gap-3 justify-center lg:justify-start"
          >
            {words.map((word, index) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className={`px-4 py-2 rounded-full text-sm font-medium cursor-default ${
                  isDark 
                    ? 'bg-white/10 text-white border border-white/20' 
                    : 'bg-gray-900/10 text-gray-900 border border-gray-900/20'
                }`}
              >
                {word}
              </motion.span>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-10"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-2xl font-semibold text-lg shadow-lg"
            >
              Начать презентацию →
            </motion.button>
          </motion.div>
        </div>

        {/* Right - 3D Product Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="relative"
        >
          <div className="relative w-full aspect-square max-w-md mx-auto">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-full blur-3xl" />
            
            {/* Product Image Container */}
            <motion.div
              animate={{ 
                rotateY: [0, 10, 0, -10, 0],
                rotateX: [0, 5, 0, -5, 0]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 w-full h-full flex items-center justify-center"
              style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
            >
              <div className={`w-64 h-64 rounded-3xl flex items-center justify-center ${
                isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-white to-gray-100'
              } shadow-2xl`}>
                <img 
                  src="https://makelsan.com.tr/wp-content/uploads/2023/05/mimoza-serisi.png"
                  alt="MAKEL Product"
                  className="w-48 h-48 object-contain"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement!.innerHTML = '<div class="text-6xl">⚡</div>';
                  }}
                />
              </div>
            </motion.div>

            {/* Floating Labels */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className={`absolute top-10 right-0 px-4 py-2 rounded-xl text-sm font-medium ${
                isDark ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-green-500/10 text-green-600 border border-green-500/20'
              }`}
            >
              Премиум качество
            </motion.div>
            
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className={`absolute bottom-10 left-0 px-4 py-2 rounded-xl text-sm font-medium ${
                isDark ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-blue-500/10 text-blue-600 border border-blue-500/20'
              }`}
            >
              Сертифицировано
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
