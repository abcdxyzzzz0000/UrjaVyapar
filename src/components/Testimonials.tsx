import { Quote, Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';



export default function Testimonials() {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const testimonials = [
    {
      name: t('testimonials.review1.name'),
      position: t('testimonials.review1.position'),
      company: t('testimonials.review1.company'),
      logo: 'IOCL',
      text: t('testimonials.review1.text'),
      rating: 5,
    },
    {
      name: t('testimonials.review2.name'),
      position: t('testimonials.review2.position'),
      company: t('testimonials.review2.company'),
      logo: 'BGCL',
      text: t('testimonials.review2.text'),
      rating: 5,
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
    <section ref={sectionRef} id="about" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 language-transition">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('testimonials.title')}{' '}
            <span className="bg-gradient-to-r from-[#0FA958] to-[#004AAD] bg-clip-text text-transparent">
              {t('testimonials.titleHighlight')}
            </span>
          </h2>
          <p className="text-xl text-gray-600">
            {t('testimonials.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`group bg-white rounded-3xl p-8 md:p-12 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 relative overflow-hidden ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#0FA958]/5 to-[#004AAD]/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />

              <div className="relative">
                <Quote className="w-12 h-12 text-[#0FA958]/20 mb-6" />

                <div className="flex items-center gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#FFA500] text-[#FFA500]" />
                  ))}
                </div>

                <p className="text-gray-700 text-lg leading-relaxed mb-8">
                  "{testimonial.text}"
                </p>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-gray-900 text-lg">{testimonial.name}</div>
                    <div className="text-gray-600 text-sm">{testimonial.position}</div>
                    <div className="text-[#0FA958] text-sm font-semibold mt-1">{testimonial.company}</div>
                  </div>

                  <div className="w-16 h-16 bg-gradient-to-br from-[#0FA958] to-[#004AAD] rounded-2xl flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-sm">{testimonial.logo}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
