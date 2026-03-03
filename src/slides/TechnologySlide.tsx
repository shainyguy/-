import { motion } from 'framer-motion';
import { Cpu, Microscope, Bot, Sparkles, FlaskConical, Cog, Wifi, BatteryCharging } from 'lucide-react';

interface SlideProps {
  isDark: boolean;
  personalization: {
    getGreeting: () => string;
    visitCount: number;
  };
}

const technologies = [
  {
    icon: Cpu,
    title: 'Автоматизация 4.0',
    description: 'Полностью роботизированные линии производства',
    stat: '98%',
    statLabel: 'автоматизации',
  },
  {
    icon: Microscope,
    title: 'Лаборатории',
    description: 'Собственные испытательные центры',
    stat: '50+',
    statLabel: 'типов тестов',
  },
  {
    icon: Bot,
    title: 'AI контроль',
    description: 'Машинное зрение для проверки качества',
    stat: '0.01%',
    statLabel: 'брака',
  },
  {
    icon: FlaskConical,
    title: 'R&D центр',
    description: '200+ инженеров разрабатывают будущее',
    stat: '30+',
    statLabel: 'патентов в год',
  },
];

const innovations = [
  { icon: Wifi, label: 'IoT интеграция' },
  { icon: BatteryCharging, label: 'Энергоэффективность' },
  { icon: Sparkles, label: 'Умные материалы' },
  { icon: Cog, label: 'Модульность' },
];

export default function TechnologySlide({ isDark }: SlideProps) {
  return (
    <div className="w-full h-full flex flex-col justify-center max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 mb-4"
        >
          <Cpu className="text-purple-500" size={20} />
          <span className="text-purple-500 font-semibold">Индустрия 4.0</span>
        </motion.div>
        
        <h2 className="text-5xl lg:text-6xl font-bold" style={{ fontFamily: 'Space Grotesk' }}>
          <span className={isDark ? 'text-white' : 'text-gray-900'}>Технологии </span>
          <span className="gradient-text">будущего</span>
        </h2>
        <p className={`mt-3 text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Инновации, которые меняют индустрию
        </p>
      </motion.div>

      {/* Main Tech Grid */}
      <div className="grid lg:grid-cols-4 gap-4 mb-8">
        {technologies.map((tech, index) => {
          const Icon = tech.icon;
          
          return (
            <motion.div
              key={tech.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`group relative p-6 rounded-2xl overflow-hidden ${
                isDark 
                  ? 'bg-gradient-to-br from-white/5 to-white/10 border border-white/10' 
                  : 'bg-gradient-to-br from-white to-gray-50 border border-gray-200'
              } shadow-xl`}
            >
              {/* Animated Background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
              />

              {/* Icon with Animation */}
              <motion.div
                animate={{ 
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
                className="relative z-10 w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4 shadow-lg"
              >
                <Icon size={28} className="text-white" />
              </motion.div>

              {/* Content */}
              <h3 className={`relative z-10 font-bold text-lg mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {tech.title}
              </h3>
              <p className={`relative z-10 text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {tech.description}
              </p>

              {/* Stat */}
              <div className="relative z-10">
                <div className="text-3xl font-bold gradient-text" style={{ fontFamily: 'Space Grotesk' }}>
                  {tech.stat}
                </div>
                <div className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                  {tech.statLabel}
                </div>
              </div>

              {/* Decorative */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 blur-2xl" />
            </motion.div>
          );
        })}
      </div>

      {/* Innovation Tags */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className={`p-6 rounded-2xl ${
          isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200'
        }`}
      >
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h3 className={`font-bold text-xl mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Направления инноваций
            </h3>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Области активных исследований и разработок
            </p>
          </div>
          
          <div className="flex gap-3">
            {innovations.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full ${
                    isDark 
                      ? 'bg-white/10 border border-white/20' 
                      : 'bg-gray-100 border border-gray-200'
                  }`}
                >
                  <Icon size={16} className="text-purple-500" />
                  <span className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-700'}`}>
                    {item.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Factory Visual */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-6 text-center"
      >
        <div className={`inline-flex items-center gap-4 px-6 py-3 rounded-2xl ${
          isDark ? 'bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20' 
          : 'bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200'
        }`}>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
            <Cog size={32} className="text-purple-500" />
          </motion.div>
          <div className="text-left">
            <div className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              6 заводов полного цикла
            </div>
            <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Производственные мощности в Турции и Европе
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
