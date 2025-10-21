import { Shield, FileCheck, Lock, CheckCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';



export default function Compliance() {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const complianceFeatures = [
    {
      icon: Shield,
      title: t('compliance.features.pesoTracking.title'),
      description: t('compliance.features.pesoTracking.description'),
    },
    {
      icon: FileCheck,
      title: t('compliance.features.gstInvoicing.title'),
      description: t('compliance.features.gstInvoicing.description'),
    },
    {
      icon: Lock,
      title: t('compliance.features.auditLogs.title'),
      description: t('compliance.features.auditLogs.description'),
    },
    {
      icon: CheckCircle,
      title: t('compliance.features.mopngAligned.title'),
      description: t('compliance.features.mopngAligned.description'),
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
    <section ref={sectionRef} id="compliance" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 language-transition">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('compliance.title')}{' '}
            <span className="bg-gradient-to-r from-[#0FA958] to-[#004AAD] bg-clip-text text-transparent">
              {t('compliance.titleHighlight')}
            </span>
          </h2>
          <p className="text-xl text-gray-600">
            {t('compliance.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {complianceFeatures.map((feature, index) => (
            <div
              key={index}
              className={`group relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-200 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#0FA958]/5 to-[#004AAD]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-[#0FA958] to-[#004AAD] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>

                <div className="mt-6 flex items-center gap-2 text-[#0FA958]">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">{t('compliance.alwaysActive')}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`bg-gradient-to-br from-[#004AAD] to-[#0062CC] rounded-3xl p-12 shadow-2xl relative overflow-hidden ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20" />

          <div className="relative text-center language-transition">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              {t('compliance.trustedBy')}
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              {['IOCL', 'BPCL', 'HPCL', 'GAIL'].map((company, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all"
                >
                  <div className="text-2xl font-bold text-white">{company}</div>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-4 text-white/90 language-transition">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#0FA958]" />
                <span>{t('compliance.iso27001')}</span>
              </div>
              <div className="hidden md:block text-white/40">•</div>
              <div className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-[#0FA958]" />
                <span>{t('compliance.encryption')}</span>
              </div>
              <div className="hidden md:block text-white/40">•</div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#0FA958]" />
                <span>{t('compliance.soc2')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
