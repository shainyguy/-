import { motion } from 'framer-motion';
import { Award, Globe, Users, Factory, Shield, Leaf } from 'lucide-react';

interface SlideProps {
  isDark: boolean;
  personalization: {
    getGreeting: () => string;
    visitCount: number;
  };
}

const milestones = [
  { year: '1974', event: 'Основание компании', icon: Factory },
  { year: '1990', event: 'Первый международный экспорт', icon: Globe },
  { year: '2005', event: 'Сертификация ISO 9001', icon: Shield },
  { year: '2015', event: 'Экологическое производство', icon: Leaf },
  { year: '2024', event: '50 лет инноваций!', icon: Award },
];

const stats = [
  { value: '50+', label: 'Лет опыта', color: 'from-amber-500 to-orange-500' },
  { value: '120+', label: 'Стран экспорта', color: 'from-blue-500 to-cyan-500' },
  { value: '5000+', label: 'Сотрудников', color: 'from-purple-500 to-pink-500' },
  { value: '10M+', label: 'Изделий в год', color: 'from-green-500 to-emerald-500' },
];

export default function AboutSlide({ isDark }: SlideProps) {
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
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 mb-4"
        >
          <Award className="text-amber-500" size={20} />
          <span className="text-amber-500 font-semibold">Юбилей</span>
        </motion.div>
        
        <h2 className="text-5xl lg:text-7xl font-bold" style={{ fontFamily: 'Space Grotesk' }}>
          <span className="gradient-text-gold">50 лет</span>
          <span className={`ml-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>истории</span>
        </h2>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className={`p-6 rounded-2xl text-center ${
              isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200'
            } shadow-xl`}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className={`text-4xl lg:text-5xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
              style={{ fontFamily: 'Space Grotesk' }}
            >
              {stat.value}
            </motion.div>
            <p className={`mt-2 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {stat.label}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Timeline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="relative"
      >
        {/* Timeline Line */}
        <div className={`absolute top-1/2 left-0 right-0 h-1 -translate-y-1/2 ${isDark ? 'bg-white/10' : 'bg-gray-200'}`}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ delay: 0.8, duration: 1.5 }}
            className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-amber-500"
          />
        </div>

        {/* Milestone Points */}
        <div className="relative flex justify-between">
          {milestones.map((milestone, index) => {
            const Icon = milestone.icon;
            return (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + index * 0.2 }}
                className="flex flex-col items-center"
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className={`w-14 h-14 rounded-full flex items-center justify-center mb-3 ${
                    index === milestones.length - 1
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white pulse-glow'
                      : isDark
                      ? 'bg-white/10 text-white border border-white/20'
                      : 'bg-gray-100 text-gray-700 border border-gray-200'
                  }`}
                >
                  <Icon size={24} />
                </motion.div>
                <span className={`text-lg font-bold ${
                  index === milestones.length - 1 ? 'gradient-text-gold' : isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {milestone.year}
                </span>
                <span className={`text-xs text-center max-w-20 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {milestone.event}
                </span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Bottom Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className="mt-10 grid grid-cols-3 gap-4"
      >
        {[
          { icon: Globe, text: 'Мировой лидер', sub: 'в электроустановочных изделиях' },
          { icon: Users, text: 'Миллионы клиентов', sub: 'доверяют нам' },
          { icon: Shield, text: 'Гарантия качества', sub: 'на всю продукцию' },
        ].map((item, index) => (
          <motion.div
            key={item.text}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.7 + index * 0.1 }}
            className={`flex items-center gap-3 p-4 rounded-xl ${
              isDark ? 'bg-white/5' : 'bg-gray-100'
            }`}
          >
            <item.icon className="text-blue-500 flex-shrink-0" size={24} />
            <div>
              <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>{item.text}</p>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{item.sub}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
