import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Globe, Send, Linkedin, Instagram, Youtube, ArrowRight } from 'lucide-react';

interface SlideProps {
  isDark: boolean;
  personalization: {
    getGreeting: () => string;
    visitCount: number;
    preferredProducts?: string[];
  };
}

const contacts = [
  { icon: Phone, label: 'Телефон', value: '+7 (495) 123-45-67', href: 'tel:+74951234567' },
  { icon: Mail, label: 'Email', value: 'info@makel.ru', href: 'mailto:info@makel.ru' },
  { icon: MapPin, label: 'Офис', value: 'Москва, ул. Примерная, 123', href: '#' },
  { icon: Globe, label: 'Сайт', value: 'www.makel.ru', href: 'https://makel.ru' },
];

const socials = [
  { icon: Linkedin, label: 'LinkedIn', color: 'from-blue-600 to-blue-700' },
  { icon: Instagram, label: 'Instagram', color: 'from-pink-500 to-purple-500' },
  { icon: Youtube, label: 'YouTube', color: 'from-red-500 to-red-600' },
];

export default function ContactSlide({ isDark, personalization }: SlideProps) {
  return (
    <div className="w-full h-full flex flex-col justify-center max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h2 className="text-5xl lg:text-7xl font-bold mb-4" style={{ fontFamily: 'Space Grotesk' }}>
          <span className={isDark ? 'text-white' : 'text-gray-900'}>Давайте </span>
          <span className="gradient-text">сотрудничать</span>
        </h2>
        <p className={`text-xl ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          {personalization.visitCount > 1 
            ? 'Мы рады, что вы вернулись! Готовы обсудить ваш проект?'
            : 'Свяжитесь с нами для обсуждения вашего проекта'
          }
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Contact Cards */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          {contacts.map((contact, index) => {
            const Icon = contact.icon;
            return (
              <motion.a
                key={contact.label}
                href={contact.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ x: 10, scale: 1.02 }}
                className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${
                  isDark 
                    ? 'bg-white/5 border border-white/10 hover:bg-white/10' 
                    : 'bg-white border border-gray-200 hover:shadow-lg'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white shadow-lg">
                  <Icon size={24} />
                </div>
                <div className="flex-1">
                  <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {contact.label}
                  </div>
                  <div className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {contact.value}
                  </div>
                </div>
                <ArrowRight size={20} className={isDark ? 'text-gray-500' : 'text-gray-400'} />
              </motion.a>
            );
          })}

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex gap-3 pt-4"
          >
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <motion.button
                  key={social.label}
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${social.color} flex items-center justify-center text-white shadow-lg`}
                >
                  <Icon size={20} />
                </motion.button>
              );
            })}
          </motion.div>
        </motion.div>

        {/* CTA Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className={`p-8 rounded-3xl ${
            isDark 
              ? 'bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-white/10' 
              : 'bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200'
          }`}
        >
          <motion.div
            animate={{ 
              rotate: [0, 5, -5, 0],
              scale: [1, 1.05, 1]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white shadow-xl mb-6"
          >
            <Send size={32} />
          </motion.div>

          <h3 className={`text-2xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Запросить презентацию
          </h3>
          <p className={`mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Получите персональную презентацию продукции и специальное предложение для вашего бизнеса
          </p>

          {/* Quick Form */}
          <div className="space-y-3 mb-6">
            <input
              type="email"
              placeholder="Ваш email"
              className={`w-full px-4 py-3 rounded-xl outline-none transition-all ${
                isDark 
                  ? 'bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:border-blue-500' 
                  : 'bg-white border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-blue-500'
              }`}
            />
            <input
              type="text"
              placeholder="Название компании"
              className={`w-full px-4 py-3 rounded-xl outline-none transition-all ${
                isDark 
                  ? 'bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:border-blue-500' 
                  : 'bg-white border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-blue-500'
              }`}
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)" }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold text-lg shadow-lg flex items-center justify-center gap-2"
          >
            <span>Отправить запрос</span>
            <Send size={20} />
          </motion.button>
        </motion.div>
      </div>

      {/* Final Message */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-10 text-center"
      >
        <div className={`inline-flex items-center gap-4 px-8 py-4 rounded-2xl ${
          isDark ? 'bg-white/5 border border-white/10' : 'bg-gray-100 border border-gray-200'
        }`}>
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-3xl"
          >
            ⚡
          </motion.div>
          <div className="text-left">
            <div className={`font-bold text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>
              MAKEL — электроустановочные изделия №1
            </div>
            <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              50 лет качества • 120+ стран • Миллионы довольных клиентов
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
