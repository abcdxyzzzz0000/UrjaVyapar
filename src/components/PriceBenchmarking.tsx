import { TrendingDown, Award, Clock, Leaf } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function PriceBenchmarking() {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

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

  return (
    <section ref={sectionRef} id="pricing" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 language-transition">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t('priceBenchmarking.title')}
          </h2>
          <p className="text-xl text-white/90">
            {t('priceBenchmarking.subtitle')}
          </p>
        </div>

        <div className={`mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 language-transition">
              <div className="text-center">
                <div className="text-sm text-white/70 mb-2">CBG</div>
                <div className="text-5xl font-bold text-[#0FA958] mb-2">₹71</div>
                <div className="text-white/70 text-sm">{t('priceBenchmarking.perKg')}</div>
              </div>
              <div className="text-center opacity-60">
                <div className="text-sm text-white/70 mb-2">CNG</div>
                <div className="text-5xl font-bold text-white mb-2">₹89</div>
                <div className="text-white/70 text-sm">{t('priceBenchmarking.perKg')}</div>
              </div>
              <div className="text-center opacity-60">
                <div className="text-sm text-white/70 mb-2">LNG</div>
                <div className="text-5xl font-bold text-white mb-2">₹95</div>
                <div className="text-white/70 text-sm">{t('priceBenchmarking.perKg')}</div>
              </div>
            </div>

            <div className="relative h-64">
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-around gap-4">
                <div className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-gradient-to-t from-[#0FA958] to-[#0FA958]/70 rounded-t-xl transition-all duration-1000 hover:scale-105 flex items-end justify-center pb-4" style={{ height: isVisible ? '100%' : '0%' }}>
                    <span className="text-white font-bold text-lg">CBG</span>
                  </div>
                </div>
                <div className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-white/20 rounded-t-xl transition-all duration-1000" style={{ height: isVisible ? '75%' : '0%' }}>
                    <div className="h-full flex items-end justify-center pb-4">
                      <span className="text-white/70 font-bold text-lg">CNG</span>
                    </div>
                  </div>
                </div>
                <div className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-white/20 rounded-t-xl transition-all duration-1000" style={{ height: isVisible ? '65%' : '0%' }}>
                    <div className="h-full flex items-end justify-center pb-4">
                      <span className="text-white/70 font-bold text-lg">LNG</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: TrendingDown,
              title: t('priceBenchmarking.features.fairPrice.title'),
              description: t('priceBenchmarking.features.fairPrice.description'),
            },
            {
              icon: Clock,
              title: t('priceBenchmarking.features.trends.title'),
              description: t('priceBenchmarking.features.trends.description'),
            },
            {
              icon: Award,
              title: t('priceBenchmarking.features.volume.title'),
              description: t('priceBenchmarking.features.volume.description'),
            },
            {
              icon: Leaf,
              title: t('priceBenchmarking.features.carbon.title'),
              description: t('priceBenchmarking.features.carbon.description'),
            },
          ].map((item, index) => (
            <div
              key={index}
              className={`bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all hover:scale-105 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-white/70 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
