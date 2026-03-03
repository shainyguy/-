import { motion } from 'framer-motion';
import { useState } from 'react';
import { Zap, Lightbulb, Cable, PlugZap } from 'lucide-react';

interface SlideProps {
  isDark: boolean;
  personalization: {
    getGreeting: () => string;
    visitCount: number;
    trackInterest?: (product: string) => void;
  };
}

const products = [
  {
    id: 1,
    name: 'Серия Mimoza',
    description: 'Элегантный дизайн для современных интерьеров',
    image: 'https://makelsan.com.tr/wp-content/uploads/2023/05/mimoza-serisi.png',
    icon: Lightbulb,
    color: 'from-blue-500 to-cyan-500',
    features: ['Премиум материалы', 'LED индикация', '10 цветов'],
  },
  {
    id: 2,
    name: 'Серия Defne',
    description: 'Классическая надёжность в каждой детали',
    image: 'https://makelsan.com.tr/wp-content/uploads/2023/05/defne-serisi.png',
    icon: Zap,
    color: 'from-purple-500 to-pink-500',
    features: ['Износостойкость', 'Простой монтаж', 'Гарантия 10 лет'],
  },
  {
    id: 3,
    name: 'Серия Manolya',
    description: 'Инновации для умного дома',
    image: 'https://makelsan.com.tr/wp-content/uploads/2023/05/manolya-serisi.png',
    icon: Cable,
    color: 'from-amber-500 to-orange-500',
    features: ['Smart Home', 'USB порты', 'Датчики движения'],
  },
  {
    id: 4,
    name: 'Кабельные системы',
    description: 'Профессиональные решения для проводки',
    image: 'https://makelsan.com.tr/wp-content/uploads/2023/05/kablo-kanali.png',
    icon: PlugZap,
    color: 'from-green-500 to-emerald-500',
    features: ['IP65 защита', 'Модульность', 'Быстрый монтаж'],
  },
];

export default function ProductsSlide({ isDark, personalization }: SlideProps) {
  const [activeProduct, setActiveProduct] = useState(0);
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  const handleProductClick = (index: number, name: string) => {
    setActiveProduct(index);
    personalization.trackInterest?.(name);
  };

  return (
    <div className="w-full h-full flex flex-col justify-center max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-5xl lg:text-6xl font-bold" style={{ fontFamily: 'Space Grotesk' }}>
          <span className={isDark ? 'text-white' : 'text-gray-900'}>Наша </span>
          <span className="gradient-text">продукция</span>
        </h2>
        <p className={`mt-3 text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Премиальные решения для любых задач
        </p>
      </motion.div>

      {/* Products Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Product Cards */}
        <div className="grid grid-cols-2 gap-4">
          {products.map((product, index) => {
            const Icon = product.icon;
            const isActive = activeProduct === index;
            const isHovered = hoveredProduct === index;
            
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                onHoverStart={() => setHoveredProduct(index)}
                onHoverEnd={() => setHoveredProduct(null)}
                onClick={() => handleProductClick(index, product.name)}
                className={`relative p-4 rounded-2xl cursor-pointer transition-all ${
                  isActive
                    ? `bg-gradient-to-br ${product.color} text-white shadow-2xl`
                    : isDark
                    ? 'bg-white/5 border border-white/10 hover:bg-white/10'
                    : 'bg-white border border-gray-200 hover:shadow-lg'
                }`}
              >
                {/* Icon */}
                <motion.div
                  animate={{ rotate: isHovered ? 360 : 0 }}
                  transition={{ duration: 0.5 }}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                    isActive ? 'bg-white/20' : `bg-gradient-to-br ${product.color} text-white`
                  }`}
                >
                  <Icon size={20} />
                </motion.div>

                {/* Content */}
                <h3 className={`font-bold ${isActive ? 'text-white' : isDark ? 'text-white' : 'text-gray-900'}`}>
                  {product.name}
                </h3>
                <p className={`text-xs mt-1 ${isActive ? 'text-white/80' : isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {product.description}
                </p>

                {/* Active Indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-white rounded-full"
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Active Product Detail */}
        <motion.div
          key={activeProduct}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className={`p-6 rounded-3xl ${
            isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200'
          } shadow-xl`}
        >
          <div className="flex items-center gap-4 mb-6">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br ${products[activeProduct].color} text-white shadow-lg`}
            >
              {(() => {
                const Icon = products[activeProduct].icon;
                return <Icon size={32} />;
              })()}
            </motion.div>
            <div>
              <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {products[activeProduct].name}
              </h3>
              <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                {products[activeProduct].description}
              </p>
            </div>
          </div>

          {/* Product Image */}
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className={`relative rounded-2xl overflow-hidden mb-6 ${
              isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-gray-100 to-gray-200'
            } p-8 flex items-center justify-center`}
          >
            <motion.img
              key={products[activeProduct].image}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              src={products[activeProduct].image}
              alt={products[activeProduct].name}
              className="h-40 object-contain"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
              }}
            />
            
            {/* Shine effect */}
            <div className="absolute inset-0 shine pointer-events-none" />
          </motion.div>

          {/* Features */}
          <div className="flex flex-wrap gap-2">
            {products[activeProduct].features.map((feature, index) => (
              <motion.span
                key={feature}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className={`px-3 py-1 rounded-full text-sm ${
                  isDark
                    ? 'bg-white/10 text-white border border-white/20'
                    : 'bg-gray-100 text-gray-700 border border-gray-200'
                }`}
              >
                {feature}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
