import { motion } from 'framer-motion';
import { Shield, Zap, Award, Globe, Recycle, Wrench, Clock, HeartHandshake } from 'lucide-react';

interface SlideProps {
  isDark: boolean;
  personalization: {
    getGreeting: () => string;
    visitCount: number;
  };
}

const advantages = [
  {
    icon: Shield,
    title: 'Гарантия 10 лет',
    description: 'Беспрецедентная уверенность в качестве',
    color: 'from-blue-500 to-blue-600',
    delay: 0.2,
  },
  {
    icon: Award,
    title: 'Сертификация',
    description: 'ISO 9001, CE, EAC и другие стандарты',
    color: 'from-amber-500 to-orange-500',
    delay: 0.3,
  },
  {
    icon: Globe,
    title: '120+ стран',
    description: 'Глобальное присутствие и доверие',
    color: 'from-green-500 to-emerald-500',
    delay: 0.4,
  },
  {
    icon: Zap,
    title: 'Инновации',
    description: 'Собственный R&D центр с 200+ инженерами',
    color: 'from-purple-500 to-pink-500',
    delay: 0.5,
  },
  {
    icon: Recycle,
    title: 'Экологичность',
    description: '100% перерабатываемые материалы',
    color: 'from-teal-500 to-cyan-500',
    delay: 0.6,
  },
  {
    icon: Wrench,
    title: 'Простой монтаж',
    description: 'Интуитивная установка за минуты',
    color: 'from-rose-500 to-red-500',
    delay: 0.7,
  },
  {
    icon: Clock,
    title: 'Долговечность',
    description: '100 000+ циклов включения',
    color: 'from-indigo-500 to-violet-500',
    delay: 0.8,
  },
  {
    icon: HeartHandshake,
    title: 'Поддержка 24/7',
    description: 'Всегда на связи с клиентами',
    color: 'from-pink-500 to-rose-500',
    delay: 0.9,
  },
];

export default function AdvantagesSlide({ isDark }: SlideProps) {
  return (
    <div className="w-full h-full flex flex-col justify-center max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h2 className="text-5xl lg:text-6xl font-bold" style={{ fontFamily: 'Space Grotesk' }}>
          <span className={isDark ? 'text-white' : 'text-gray-900'}>Почему </span>
          <span className="gradient-text">MAKEL?</span>
        </h2>
        <p className={`mt-3 text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          8 причин выбрать нас
        </p>
      </motion.div>

      {/* Advantages Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {advantages.map((advantage, index) => {
          const Icon = advantage.icon;
          
          return (
            <motion.div
              key={advantage.title}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: advantage.delay, type: "spring" }}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                transition: { duration: 0.2 }
              }}
              className={`group relative p-5 rounded-2xl cursor-pointer overflow-hidden ${
                isDark 
                  ? 'bg-white/5 border border-white/10' 
                  : 'bg-white border border-gray-200'
              } shadow-lg hover:shadow-2xl transition-shadow`}
            >
              {/* Background Gradient on Hover */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${advantage.color} opacity-0 group-hover:opacity-10 transition-opacity`}
              />

              {/* Icon */}
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`relative z-10 w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br ${advantage.color} text-white shadow-lg`}
              >
                <Icon size={24} />
              </motion.div>

              {/* Content */}
              <h3 className={`relative z-10 font-bold text-lg mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {advantage.title}
              </h3>
              <p className={`relative z-10 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {advantage.description}
              </p>

              {/* Number Badge */}
              <div className={`absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                isDark ? 'bg-white/10 text-white/50' : 'bg-gray-100 text-gray-400'
              }`}>
                {index + 1}
              </div>

              {/* Decorative Corner */}
              <div className={`absolute -bottom-4 -right-4 w-16 h-16 rounded-full bg-gradient-to-br ${advantage.color} opacity-10 blur-xl group-hover:opacity-30 transition-opacity`} />
            </motion.div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="mt-10 text-center"
      >
        <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-full ${
          isDark ? 'bg-white/5 border border-white/10' : 'bg-gray-100 border border-gray-200'
        }`}>
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-3 h-3 rounded-full bg-green-500"
          />
          <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>
            Более <strong>10 миллионов</strong> довольных клиентов по всему миру
          </span>
        </div>
      </motion.div>
    </div>
  );
}
