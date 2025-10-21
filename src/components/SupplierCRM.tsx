import { Truck, Star, Bell, BarChart3, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';



export default function SupplierCRM() {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const crmCards = [
    {
      icon: Truck,
      title: t('supplierCRM.features.delivery.title'),
      description: t('supplierCRM.features.delivery.description'),
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Star,
      title: t('supplierCRM.features.reliability.title'),
      description: t('supplierCRM.features.reliability.description'),
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: Bell,
      title: t('supplierCRM.features.autoTriggers.title'),
      description: t('supplierCRM.features.autoTriggers.description'),
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: BarChart3,
      title: t('supplierCRM.features.aiAlerts.title'),
      description: t('supplierCRM.features.aiAlerts.description'),
      color: 'from-green-500 to-green-600',
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % crmCards.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + crmCards.length) % crmCards.length);
  };

  return (
    <section ref={sectionRef} className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 language-transition">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('supplierCRM.title')}{' '}
            <span className="bg-gradient-to-r from-[#0FA958] to-[#004AAD] bg-clip-text text-transparent">
              {t('supplierCRM.titleHighlight')}
            </span>
          </h2>
          <p className="text-xl text-gray-600">
            {t('supplierCRM.subtitle')}
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {crmCards.map((card, index) => (
              <div
                key={index}
                className={`group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 ${
                  isVisible ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${card.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                  <card.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{card.title}</h3>
                <p className="text-gray-600 leading-relaxed">{card.description}</p>
              </div>
            ))}
          </div>

          <div className="md:hidden relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {crmCards.map((card, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-4">
                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                      <div className={`w-16 h-16 bg-gradient-to-br ${card.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                        <card.icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{card.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{card.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>

            <div className="flex items-center justify-center gap-2 mt-6">
              {crmCards.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? 'bg-[#0FA958] w-8' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className={`mt-16 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 shadow-2xl border border-gray-700 relative overflow-hidden ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#0FA958] rounded-full blur-3xl opacity-10" />

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 language-transition">
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-2">99.2%</div>
              <div className="text-white/70">{t('supplierCRM.stats.onTimeDelivery')}</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-2">4.8/5</div>
              <div className="text-white/70">{t('supplierCRM.stats.avgRating')}</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-2">24/7</div>
              <div className="text-white/70">{t('supplierCRM.stats.support')}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
