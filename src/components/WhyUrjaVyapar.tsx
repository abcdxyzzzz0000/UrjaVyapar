import { Shield, Database, DollarSign, Link2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';



export default function WhyUrjaVyapar() {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const features = [
    {
      icon: Shield,
      title: t('whyUrjaVyapar.features.peso.title'),
      description: t('whyUrjaVyapar.features.peso.description'),
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Database,
      title: t('whyUrjaVyapar.features.data.title'),
      description: t('whyUrjaVyapar.features.data.description'),
      color: 'from-green-500 to-green-600',
    },
    {
      icon: DollarSign,
      title: t('whyUrjaVyapar.features.pricing.title'),
      description: t('whyUrjaVyapar.features.pricing.description'),
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: Link2,
      title: t('whyUrjaVyapar.features.traceability.title'),
      description: t('whyUrjaVyapar.features.traceability.description'),
      color: 'from-purple-500 to-purple-600',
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

  return (
    <section ref={sectionRef} id="features" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 language-transition">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('whyUrjaVyapar.title')}{' '}
            <span className="bg-gradient-to-r from-[#0FA958] to-[#004AAD] bg-clip-text text-transparent">
              {t('whyUrjaVyapar.titleHighlight')}
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('whyUrjaVyapar.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative">
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>

                <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${feature.color} rounded-full w-0 group-hover:w-full transition-all duration-500`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
