import { motion } from 'framer-motion';
import { Check, X, Trophy, TrendingUp } from 'lucide-react';

interface SlideProps {
  isDark: boolean;
  personalization: {
    getGreeting: () => string;
    visitCount: number;
  };
}

const comparisonData = [
  { feature: 'Гарантия', makel: '10 лет', competitor: '2-3 года', makelWins: true },
  { feature: 'Циклы включения', makel: '100 000+', competitor: '40 000', makelWins: true },
  { feature: 'Сертификация ISO', makel: 'Да', competitor: 'Частично', makelWins: true },
  { feature: 'Экологичные материалы', makel: '100%', competitor: '30-50%', makelWins: true },
  { feature: 'Собственный R&D', makel: '200+ инженеров', competitor: 'Аутсорс', makelWins: true },
  { feature: 'Страны экспорта', makel: '120+', competitor: '20-40', makelWins: true },
  { feature: 'Smart Home', makel: 'Полная линейка', competitor: 'Ограничено', makelWins: true },
  { feature: 'Поддержка 24/7', makel: 'Да', competitor: 'Нет', makelWins: true },
];

export default function ComparisonSlide({ isDark }: SlideProps) {
  const makelWins = comparisonData.filter(item => item.makelWins).length;

  return (
    <div className="w-full h-full flex flex-col justify-center max-w-6xl mx-auto">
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
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 mb-4"
        >
          <Trophy className="text-green-500" size={20} />
          <span className="text-green-500 font-semibold">Честное сравнение</span>
        </motion.div>
        
        <h2 className="text-5xl lg:text-6xl font-bold" style={{ fontFamily: 'Space Grotesk' }}>
          <span className="gradient-text">MAKEL</span>
          <span className={`mx-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>vs</span>
          <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>Конкуренты</span>
        </h2>
      </motion.div>

      {/* Score Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="flex justify-center mb-6"
      >
        <div className={`flex items-center gap-4 px-6 py-3 rounded-2xl ${
          isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200'
        } shadow-xl`}>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-500">{makelWins}</div>
            <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Побед MAKEL</div>
          </div>
          <div className={`w-px h-10 ${isDark ? 'bg-white/10' : 'bg-gray-200'}`} />
          <div className="text-center">
            <div className={`text-3xl font-bold ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{comparisonData.length - makelWins}</div>
            <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Побед конкурентов</div>
          </div>
          <TrendingUp className="text-green-500 ml-2" size={24} />
        </div>
      </motion.div>

      {/* Comparison Table */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className={`rounded-2xl overflow-hidden ${
          isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200'
        } shadow-xl`}
      >
        {/* Table Header */}
        <div className={`grid grid-cols-3 p-4 ${isDark ? 'bg-white/5' : 'bg-gray-50'} border-b ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
          <div className={`font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Параметр</div>
          <div className="font-bold text-center gradient-text">MAKEL</div>
          <div className={`font-semibold text-center ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Конкуренты</div>
        </div>

        {/* Table Rows */}
        {comparisonData.map((row, index) => (
          <motion.div
            key={row.feature}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + index * 0.08 }}
            className={`grid grid-cols-3 p-4 items-center ${
              index !== comparisonData.length - 1 ? `border-b ${isDark ? 'border-white/5' : 'border-gray-100'}` : ''
            } ${row.makelWins ? (isDark ? 'bg-green-500/5' : 'bg-green-50/50') : ''}`}
          >
            {/* Feature Name */}
            <div className={`font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              {row.feature}
            </div>

            {/* MAKEL Value */}
            <div className="flex items-center justify-center gap-2">
              {row.makelWins && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.08, type: "spring" }}
                  className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center"
                >
                  <Check size={12} className="text-white" />
                </motion.div>
              )}
              <span className={`font-bold ${row.makelWins ? 'text-green-500' : isDark ? 'text-white' : 'text-gray-900'}`}>
                {row.makel}
              </span>
            </div>

            {/* Competitor Value */}
            <div className="flex items-center justify-center gap-2">
              {!row.makelWins && (
                <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                  <Check size={12} className="text-white" />
                </div>
              )}
              {row.makelWins && (
                <div className={`w-5 h-5 rounded-full ${isDark ? 'bg-gray-700' : 'bg-gray-200'} flex items-center justify-center`}>
                  <X size={12} className={isDark ? 'text-gray-500' : 'text-gray-400'} />
                </div>
              )}
              <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>
                {row.competitor}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom Message */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="mt-6 text-center"
      >
        <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Выбор очевиден: <span className="font-bold gradient-text">MAKEL побеждает по всем параметрам</span>
        </p>
      </motion.div>
    </div>
  );
}
