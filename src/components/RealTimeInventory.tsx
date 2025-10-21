import { MapPin, Package, TrendingUp, Filter } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function RealTimeInventory() {
  const { t } = useLanguage();
  const [stock, setStock] = useState(0);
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

  useEffect(() => {
    if (isVisible) {
      let current = 0;
      const target = 8200;
      const increment = target / 50;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setStock(target);
          clearInterval(timer);
        } else {
          setStock(Math.floor(current));
        }
      }, 30);
      return () => clearInterval(timer);
    }
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 language-transition">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('realTimeInventory.title')}{' '}
            <span className="bg-gradient-to-r from-[#0FA958] to-[#004AAD] bg-clip-text text-transparent">
              {t('realTimeInventory.titleHighlight')}
            </span>
          </h2>
          <p className="text-xl text-gray-600">
            {t('realTimeInventory.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className={`${isVisible ? 'animate-fade-in-left' : 'opacity-0'}`}>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 shadow-2xl border border-gray-700 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#0FA958] rounded-full blur-3xl opacity-10" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#004AAD] rounded-full blur-3xl opacity-10" />

              <div className="relative">
                <div className="flex items-center justify-between mb-8 language-transition">
                  <h3 className="text-2xl font-bold text-white">{t('realTimeInventory.liveStock')}</h3>
                  <div className="flex items-center gap-2 bg-green-500/20 px-4 py-2 rounded-full">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-green-400 text-sm font-semibold">{t('realTimeInventory.live')}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 language-transition">
                    <div className="flex items-center gap-3 mb-3">
                      <Package className="w-6 h-6 text-[#0FA958]" />
                      <span className="text-gray-400 text-sm">{t('realTimeInventory.availableStock')}</span>
                    </div>
                    <div className="text-4xl font-bold text-white">{stock.toLocaleString()}</div>
                    <div className="text-gray-400 text-sm mt-1">{t('realTimeInventory.kgCBG')}</div>
                  </div>

                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 language-transition">
                    <div className="flex items-center gap-3 mb-3">
                      <TrendingUp className="w-6 h-6 text-[#FFA500]" />
                      <span className="text-gray-400 text-sm">{t('realTimeInventory.averagePrice')}</span>
                    </div>
                    <div className="text-4xl font-bold text-white">₹71</div>
                    <div className="text-gray-400 text-sm mt-1">{t('realTimeInventory.perKg')}</div>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { name: 'GreenGas Pune', stock: 2500, price: 71, purity: 98 },
                    { name: 'EcoFuel Delhi', stock: 3200, price: 69, purity: 97 },
                    { name: 'BioEnergy Mumbai', stock: 2500, price: 73, purity: 99 },
                  ].map((supplier, i) => (
                    <div
                      key={i}
                      className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-[#0FA958]" />
                          <span className="text-white font-semibold">{supplier.name}</span>
                        </div>
                        <span className="text-[#0FA958] font-bold">₹{supplier.price}/kg</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-gray-400">{supplier.stock} kg</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-400">{supplier.purity}% {t('realTimeInventory.purity')}</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-green-400">{t('realTimeInventory.pesoVerified')}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className={`${isVisible ? 'animate-fade-in-right' : 'opacity-0'}`}>
            <div className="bg-gradient-to-br from-[#0FA958]/10 to-[#004AAD]/10 rounded-3xl p-8 border border-[#0FA958]/20 language-transition">
              <div className="flex items-center gap-3 mb-6">
                <Filter className="w-6 h-6 text-[#004AAD]" />
                <h3 className="text-2xl font-bold text-gray-900">{t('realTimeInventory.smartFilters')}</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">{t('realTimeInventory.location')}</label>
                  <select className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0FA958] focus:border-transparent transition-all">
                    <option>{t('realTimeInventory.allIndia')}</option>
                    <option>{t('realTimeInventory.maharashtra')}</option>
                    <option>{t('realTimeInventory.gujarat')}</option>
                    <option>{t('realTimeInventory.uttarPradesh')}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">{t('realTimeInventory.minimumPurity')}</label>
                  <select className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0FA958] focus:border-transparent transition-all">
                    <option>{t('realTimeInventory.purity95')}</option>
                    <option>{t('realTimeInventory.purity97')}</option>
                    <option>{t('realTimeInventory.purity99')}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">{t('realTimeInventory.certification')}</label>
                  <div className="space-y-2">
                    {[
                      { key: 'realTimeInventory.pesoCertified', text: t('realTimeInventory.pesoCertified') },
                      { key: 'realTimeInventory.pngrbRegistered', text: t('realTimeInventory.pngrbRegistered') },
                      { key: 'realTimeInventory.iso9001', text: t('realTimeInventory.iso9001') }
                    ].map((cert) => (
                      <label key={cert.key} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-200 hover:border-[#0FA958] transition-colors cursor-pointer">
                        <input type="checkbox" defaultChecked className="w-5 h-5 text-[#0FA958] rounded focus:ring-[#0FA958]" />
                        <span className="text-gray-700 font-medium">{cert.text}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button className="w-full mt-6 px-6 py-4 bg-gradient-to-r from-[#0FA958] to-[#004AAD] text-white rounded-xl font-semibold hover:shadow-xl hover:scale-105 transition-all">
                  {t('realTimeInventory.searchSuppliers')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
