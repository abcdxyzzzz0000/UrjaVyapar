import { Mic, FileText, CheckCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function VoiceOrdering() {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [isListening, setIsListening] = useState(false);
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
    <section ref={sectionRef} className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 language-transition">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('voiceOrdering.title')}{' '}
            <span className="bg-gradient-to-r from-[#0FA958] to-[#004AAD] bg-clip-text text-transparent">
              {t('voiceOrdering.titleHighlight')}
            </span>
          </h2>
          <p className="text-xl text-gray-600">
            {t('voiceOrdering.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className={`${isVisible ? 'animate-fade-in-left' : 'opacity-0'}`}>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 shadow-2xl border border-gray-700 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#0FA958] rounded-full blur-3xl opacity-10" />

              <div className="relative">
                <div className="flex items-center justify-center mb-8">
                  <button
                    className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isListening
                        ? 'bg-gradient-to-r from-red-500 to-red-600 animate-pulse'
                        : 'bg-gradient-to-r from-[#0FA958] to-[#0FA958]/90 hover:scale-110'
                    }`}
                    onClick={() => setIsListening(!isListening)}
                  >
                    <Mic className="w-16 h-16 text-white" />
                  </button>
                </div>

                {isListening && (
                  <div className="flex items-center justify-center gap-2 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className="w-1 bg-[#0FA958] rounded-full animate-pulse"
                        style={{
                          height: `${20 + Math.random() * 40}px`,
                          animationDelay: `${i * 0.1}s`,
                        }}
                      />
                    ))}
                  </div>
                )}

                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 language-transition">
                  <div className="text-white/50 text-sm mb-4">{t('voiceOrdering.youSaid')}</div>
                  <p className="text-white text-lg leading-relaxed">
                    "{t('voiceOrdering.orderExample')}"
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-center gap-2 text-white/70 language-transition">
                  <CheckCircle className="w-5 h-5 text-[#0FA958]" />
                  <span className="text-sm">{t('voiceOrdering.voiceRecognized')}</span>
                </div>
              </div>
            </div>
          </div>

          <div className={`${isVisible ? 'animate-fade-in-right' : 'opacity-0'}`}>
            <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-200 language-transition">
              <div className="flex items-center gap-3 mb-6">
                <FileText className="w-6 h-6 text-[#004AAD]" />
                <h3 className="text-2xl font-bold text-gray-900">{t('voiceOrdering.autoInvoice')}</h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                  <span className="text-gray-600">{t('voiceOrdering.orderId')}</span>
                  <span className="font-semibold text-gray-900">#UVP-2024-8721</span>
                </div>

                <div className="bg-gradient-to-br from-[#0FA958]/10 to-[#004AAD]/10 rounded-2xl p-6 border border-[#0FA958]/20">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700">{t('voiceOrdering.supplier')}</span>
                      <span className="font-semibold text-gray-900">GreenGas Pune</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700">{t('voiceOrdering.quantity')}</span>
                      <span className="font-semibold text-gray-900">2,000 kg</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700">{t('voiceOrdering.unitPrice')}</span>
                      <span className="font-semibold text-gray-900">₹71.00/kg</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700">{t('voiceOrdering.deliveryDate')}</span>
                      <span className="font-semibold text-gray-900">{t('voiceOrdering.tomorrow')}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between py-4 border-t-2 border-gray-300">
                  <span className="text-lg font-bold text-gray-900">{t('voiceOrdering.totalAmount')}</span>
                  <span className="text-2xl font-bold text-[#0FA958]">₹1,42,000</span>
                </div>

                <div className="flex items-center gap-2 p-4 bg-green-50 rounded-xl border border-green-200">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-green-700 font-medium">{t('voiceOrdering.pesoVerified')}</span>
                </div>

                <button className="w-full mt-6 px-6 py-4 bg-gradient-to-r from-[#0FA958] to-[#004AAD] text-white rounded-xl font-semibold hover:shadow-xl hover:scale-105 transition-all">
                  {t('voiceOrdering.confirmOrder')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
