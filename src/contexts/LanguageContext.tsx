import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation data
const translations = {
  en: {
    // Navbar
    'navbar.features': 'Features',
    'navbar.pricing': 'Pricing',
    'navbar.compliance': 'Compliance',
    'navbar.about': 'About',
    'navbar.login': 'Login',
    'navbar.requestDemo': 'Request Demo',
    
    // Hero Section
    'hero.badge': "India's First AI-Powered CBG Marketplace",
    'hero.title': 'UrjaVyapar — India\'s AI-Powered',
    'hero.titleHighlight': 'CBG Marketplace',
    'hero.titleEnd': 'for Bulk Buyers',
    'hero.subtitle': 'Source verified, PESO-compliant CBG instantly—from 50+ certified producers across India.',
    'hero.requestDemo': 'Request Demo',
    'hero.visitMarketplace': 'Visit Marketplace',
    'hero.stats.producers': 'CBG Producers',
    'hero.stats.buyers': 'Bulk Buyers',
    'hero.stats.traded': 'kg Traded',
    'hero.stats.compliant': 'PESO Compliant',
    
    // Why UrjaVyapar Section
    'whyUrjaVyapar.title': 'Why Oil & Gas Leaders Choose',
    'whyUrjaVyapar.titleHighlight': 'UrjaVyapar',
    'whyUrjaVyapar.subtitle': 'The most trusted platform for sourcing Compressed Biogas at scale',
    'whyUrjaVyapar.features.peso.title': 'PESO & PNGRB Compliant',
    'whyUrjaVyapar.features.peso.description': 'Every supplier verified with real-time PESO certification tracking and compliance monitoring.',
    'whyUrjaVyapar.features.data.title': 'Backed by Live Production Data',
    'whyUrjaVyapar.features.data.description': 'Real-time inventory updates from production facilities ensuring accurate availability.',
    'whyUrjaVyapar.features.pricing.title': 'Competitive Pricing vs. CNG/LNG',
    'whyUrjaVyapar.features.pricing.description': 'Save up to 30% compared to traditional fossil fuels with transparent pricing.',
    'whyUrjaVyapar.features.traceability.title': 'Full Traceability & Transparency',
    'whyUrjaVyapar.features.traceability.description': 'Complete supply chain visibility from production to delivery with blockchain verification.',
    
    // Real Time Inventory Section
    'realTimeInventory.title': 'Your Procurement,',
    'realTimeInventory.titleHighlight': 'Simplified',
    'realTimeInventory.subtitle': 'Real-time inventory tracking across India\'s largest CBG network',
    'realTimeInventory.liveStock': 'Live CBG Stock',
    'realTimeInventory.live': 'Live',
    'realTimeInventory.availableStock': 'Available Stock',
    'realTimeInventory.averagePrice': 'Average Price',
    'realTimeInventory.perKg': 'per kg',
    'realTimeInventory.kgCBG': 'kg CBG',
    'realTimeInventory.purity': 'purity',
    'realTimeInventory.pesoVerified': 'PESO Verified',
    'realTimeInventory.smartFilters': 'Smart Filters',
    'realTimeInventory.location': 'Location',
    'realTimeInventory.allIndia': 'All India',
    'realTimeInventory.maharashtra': 'Maharashtra',
    'realTimeInventory.gujarat': 'Gujarat',
    'realTimeInventory.uttarPradesh': 'Uttar Pradesh',
    'realTimeInventory.minimumPurity': 'Minimum Purity',
    'realTimeInventory.purity95': '95% and above',
    'realTimeInventory.purity97': '97% and above',
    'realTimeInventory.purity99': '99% and above',
    'realTimeInventory.certification': 'Certification',
    'realTimeInventory.pesoCertified': 'PESO Certified',
    'realTimeInventory.pngrbRegistered': 'PNGRB Registered',
    'realTimeInventory.iso9001': 'ISO 9001',
    'realTimeInventory.searchSuppliers': 'Search Suppliers',
    
    // Price Benchmarking Section
    'priceBenchmarking.title': 'Smart Price Benchmarking',
    'priceBenchmarking.subtitle': 'Save up to 30% compared to traditional fossil fuels',
    'priceBenchmarking.perKg': 'per kg',
    'priceBenchmarking.features.fairPrice.title': 'Fair Market Price',
    'priceBenchmarking.features.fairPrice.description': 'Dynamic pricing based on real-time market conditions and production costs',
    'priceBenchmarking.features.trends.title': 'Historical Trends',
    'priceBenchmarking.features.trends.description': 'Access 12-month pricing data to make informed procurement decisions',
    'priceBenchmarking.features.volume.title': 'Volume Discounts',
    'priceBenchmarking.features.volume.description': 'Negotiate better rates with bulk orders and long-term contracts',
    'priceBenchmarking.features.carbon.title': 'Carbon Credit Value',
    'priceBenchmarking.features.carbon.description': 'Additional savings through carbon credit monetization on every purchase',
    
    // Voice Ordering Section
    'voiceOrdering.title': 'Order with Your',
    'voiceOrdering.titleHighlight': 'Voice',
    'voiceOrdering.subtitle': 'AI-powered voice ordering in English, Hindi, and regional languages',
    'voiceOrdering.youSaid': 'You said:',
    'voiceOrdering.orderExample': 'Order 2,000 kg from GreenGas Pune at ₹71/kg for delivery tomorrow.',
    'voiceOrdering.voiceRecognized': 'Voice command recognized',
    'voiceOrdering.autoInvoice': 'Auto-Generated Invoice',
    'voiceOrdering.orderId': 'Order ID',
    'voiceOrdering.supplier': 'Supplier',
    'voiceOrdering.quantity': 'Quantity',
    'voiceOrdering.unitPrice': 'Unit Price',
    'voiceOrdering.deliveryDate': 'Delivery Date',
    'voiceOrdering.tomorrow': 'Tomorrow',
    'voiceOrdering.totalAmount': 'Total Amount',
    'voiceOrdering.pesoVerified': 'PESO Compliance Verified',
    'voiceOrdering.confirmOrder': 'Confirm Order',
    
    // Supplier CRM Section
    'supplierCRM.title': 'Dedicated',
    'supplierCRM.titleHighlight': 'Supplier CRM',
    'supplierCRM.subtitle': 'Manage all your suppliers and orders from a single dashboard',
    'supplierCRM.features.delivery.title': 'Delivery Tracking',
    'supplierCRM.features.delivery.description': 'Real-time GPS tracking of all shipments with estimated arrival times and route optimization.',
    'supplierCRM.features.reliability.title': 'Reliability Score',
    'supplierCRM.features.reliability.description': 'AI-powered supplier ratings based on delivery time, quality consistency, and compliance history.',
    'supplierCRM.features.autoTriggers.title': 'Auto Triggers',
    'supplierCRM.features.autoTriggers.description': 'Automated reordering when stock reaches threshold levels or based on consumption patterns.',
    'supplierCRM.features.aiAlerts.title': 'AI Alerts',
    'supplierCRM.features.aiAlerts.description': 'Predictive alerts for price fluctuations, supply disruptions, and optimal ordering windows.',
    'supplierCRM.stats.onTimeDelivery': 'On-Time Delivery Rate',
    'supplierCRM.stats.avgRating': 'Average Supplier Rating',
    'supplierCRM.stats.support': 'Support & Monitoring',
    
    // Compliance Section
    'compliance.title': 'Built for',
    'compliance.titleHighlight': 'Compliance & Scale',
    'compliance.subtitle': 'Enterprise-grade security and regulatory compliance built-in',
    'compliance.features.pesoTracking.title': 'PESO ID Tracking',
    'compliance.features.pesoTracking.description': 'Real-time verification of PESO certification for every supplier and shipment.',
    'compliance.features.gstInvoicing.title': 'GST e-Invoicing',
    'compliance.features.gstInvoicing.description': 'Automated GST-compliant invoicing integrated with government portals.',
    'compliance.features.auditLogs.title': 'Audit Logs',
    'compliance.features.auditLogs.description': 'Complete transaction history with immutable blockchain records.',
    'compliance.features.mopngAligned.title': 'MoPNG & PNGRB Aligned',
    'compliance.features.mopngAligned.description': 'Fully compliant with Ministry of Petroleum and PNGRB regulations.',
    'compliance.alwaysActive': 'Always Active',
    'compliance.trustedBy': 'Trusted by India\'s Leading Energy Companies',
    'compliance.iso27001': 'ISO 27001 Certified',
    'compliance.encryption': '256-bit Encryption',
    'compliance.soc2': 'SOC 2 Compliant',
    
    // Testimonials Section
    'testimonials.title': 'Trusted by',
    'testimonials.titleHighlight': 'Industry Leaders',
    'testimonials.subtitle': 'See what our customers have to say about UrjaVyapar',
    'testimonials.review1.text': 'UrjaVyapar has transformed our CBG procurement process. The real-time inventory visibility and automated compliance checks have reduced our sourcing time by 60%. The platform\'s reliability is unmatched.',
    'testimonials.review1.name': 'Rajesh Kumar',
    'testimonials.review1.position': 'Head of Procurement',
    'testimonials.review1.company': 'IndianOil Corporation',
    'testimonials.review2.text': 'The voice ordering feature is a game-changer. Our team can now place orders on-the-go, and the AI-powered price benchmarking has helped us save significantly on procurement costs while meeting our green energy goals.',
    'testimonials.review2.name': 'Priya Sharma',
    'testimonials.review2.position': 'Sustainability Director',
    'testimonials.review2.company': 'Bharat Gas',
    
    // CTA Section
    'cta.title': 'Ready to Secure Your',
    'cta.titleHighlight': 'Green Gas Supply?',
    'cta.subtitle': 'Join 120+ bulk buyers already sourcing CBG on UrjaVyapar',
    'cta.requestDemo': 'Request Demo',
    'cta.downloadApp': 'Download Buyer App',
    'cta.quickSetup': 'Quick Setup',
    'cta.expertSupport': 'Expert Support',
    'cta.trialPeriod': 'Trial Period',
    
    // Common
    'common.learnMore': 'Learn More',
    'common.getStarted': 'Get Started',
    'common.contactUs': 'Contact Us',
    'common.readMore': 'Read More'
  },
  hi: {
    // Navbar
    'navbar.features': 'विशेषताएं',
    'navbar.pricing': 'मूल्य निर्धारण',
    'navbar.compliance': 'अनुपालन',
    'navbar.about': 'हमारे बारे में',
    'navbar.login': 'लॉगिन',
    'navbar.requestDemo': 'डेमो का अनुरोध करें',
    
    // Hero Section
    'hero.badge': 'भारत का पहला AI-संचालित CBG मार्केटप्लेस',
    'hero.title': 'उर्जाव्यापार — भारत का AI-संचालित',
    'hero.titleHighlight': 'CBG मार्केटप्लेस',
    'hero.titleEnd': 'थोक खरीदारों के लिए',
    'hero.subtitle': 'भारत भर के 50+ प्रमाणित उत्पादकों से तुरंत सत्यापित, PESO-अनुपालित CBG प्राप्त करें।',
    'hero.requestDemo': 'डेमो का अनुरोध करें',
    'hero.visitMarketplace': 'मार्केटप्लेस देखें',
    'hero.stats.producers': 'CBG उत्पादक',
    'hero.stats.buyers': 'थोक खरीदार',
    'hero.stats.traded': 'किलो व्यापार',
    'hero.stats.compliant': 'PESO अनुपालित',
    
    // Why UrjaVyapar Section
    'whyUrjaVyapar.title': 'तेल और गैस नेता क्यों चुनते हैं',
    'whyUrjaVyapar.titleHighlight': 'उर्जाव्यापार',
    'whyUrjaVyapar.subtitle': 'बड़े पैमाने पर संपीड़ित बायोगैस की सोर्सिंग के लिए सबसे भरोसेमंद प्लेटफॉर्म',
    'whyUrjaVyapar.features.peso.title': 'PESO और PNGRB अनुपालित',
    'whyUrjaVyapar.features.peso.description': 'रियल-टाइम PESO प्रमाणन ट्रैकिंग और अनुपालन निगरानी के साथ हर आपूर्तिकर्ता सत्यापित।',
    'whyUrjaVyapar.features.data.title': 'लाइव उत्पादन डेटा द्वारा समर्थित',
    'whyUrjaVyapar.features.data.description': 'उत्पादन सुविधाओं से रियल-टाइम इन्वेंटरी अपडेट सटीक उपलब्धता सुनिश्चित करते हैं।',
    'whyUrjaVyapar.features.pricing.title': 'CNG/LNG बनाम प्रतिस्पर्धी मूल्य निर्धारण',
    'whyUrjaVyapar.features.pricing.description': 'पारदर्शी मूल्य निर्धारण के साथ पारंपरिक जीवाश्म ईंधन की तुलना में 30% तक की बचत।',
    'whyUrjaVyapar.features.traceability.title': 'पूर्ण ट्रेसेबिलिटी और पारदर्शिता',
    'whyUrjaVyapar.features.traceability.description': 'ब्लॉकचेन सत्यापन के साथ उत्पादन से डिलीवरी तक पूर्ण आपूर्ति श्रृंखला दृश्यता।',
    
    // Real Time Inventory Section
    'realTimeInventory.title': 'आपकी खरीद,',
    'realTimeInventory.titleHighlight': 'सरलीकृत',
    'realTimeInventory.subtitle': 'भारत के सबसे बड़े CBG नेटवर्क में रियल-टाइम इन्वेंटरी ट्रैकिंग',
    'realTimeInventory.liveStock': 'लाइव CBG स्टॉक',
    'realTimeInventory.live': 'लाइव',
    'realTimeInventory.availableStock': 'उपलब्ध स्टॉक',
    'realTimeInventory.averagePrice': 'औसत मूल्य',
    'realTimeInventory.perKg': 'प्रति किलो',
    'realTimeInventory.kgCBG': 'किलो CBG',
    'realTimeInventory.purity': 'शुद्धता',
    'realTimeInventory.pesoVerified': 'PESO सत्यापित',
    'realTimeInventory.smartFilters': 'स्मार्ट फिल्टर',
    'realTimeInventory.location': 'स्थान',
    'realTimeInventory.allIndia': 'पूरा भारत',
    'realTimeInventory.maharashtra': 'महाराष्ट्र',
    'realTimeInventory.gujarat': 'गुजरात',
    'realTimeInventory.uttarPradesh': 'उत्तर प्रदेश',
    'realTimeInventory.minimumPurity': 'न्यूनतम शुद्धता',
    'realTimeInventory.purity95': '95% और उससे अधिक',
    'realTimeInventory.purity97': '97% और उससे अधिक',
    'realTimeInventory.purity99': '99% और उससे अधिक',
    'realTimeInventory.certification': 'प्रमाणन',
    'realTimeInventory.pesoCertified': 'PESO प्रमाणित',
    'realTimeInventory.pngrbRegistered': 'PNGRB पंजीकृत',
    'realTimeInventory.iso9001': 'ISO 9001',
    'realTimeInventory.searchSuppliers': 'आपूर्तिकर्ता खोजें',
    
    // Price Benchmarking Section
    'priceBenchmarking.title': 'स्मार्ट मूल्य बेंचमार्किंग',
    'priceBenchmarking.subtitle': 'पारंपरिक जीवाश्म ईंधन की तुलना में 30% तक की बचत',
    'priceBenchmarking.perKg': 'प्रति किलो',
    'priceBenchmarking.features.fairPrice.title': 'निष्पक्ष बाजार मूल्य',
    'priceBenchmarking.features.fairPrice.description': 'रियल-टाइम बाजार स्थितियों और उत्पादन लागत के आधार पर गतिशील मूल्य निर्धारण',
    'priceBenchmarking.features.trends.title': 'ऐतिहासिक रुझान',
    'priceBenchmarking.features.trends.description': 'सूचित खरीद निर्णय लेने के लिए 12-महीने के मूल्य निर्धारण डेटा तक पहुंच',
    'priceBenchmarking.features.volume.title': 'वॉल्यूम छूट',
    'priceBenchmarking.features.volume.description': 'थोक ऑर्डर और दीर्घकालिक अनुबंधों के साथ बेहतर दरों पर बातचीत करें',
    'priceBenchmarking.features.carbon.title': 'कार्बन क्रेडिट मूल्य',
    'priceBenchmarking.features.carbon.description': 'हर खरीदारी पर कार्बन क्रेडिट मुद्रीकरण के माध्यम से अतिरिक्त बचत',
    
    // Voice Ordering Section
    'voiceOrdering.title': 'अपनी',
    'voiceOrdering.titleHighlight': 'आवाज़',
    'voiceOrdering.subtitle': 'अंग्रेजी, हिंदी और क्षेत्रीय भाषाओं में AI-संचालित वॉयस ऑर्डरिंग',
    'voiceOrdering.youSaid': 'आपने कहा:',
    'voiceOrdering.orderExample': 'GreenGas Pune से कल डिलीवरी के लिए ₹71/किलो की दर से 2,000 किलो ऑर्डर करें।',
    'voiceOrdering.voiceRecognized': 'वॉयस कमांड पहचाना गया',
    'voiceOrdering.autoInvoice': 'स्वचालित-जनरेटेड इनवॉइस',
    'voiceOrdering.orderId': 'ऑर्डर ID',
    'voiceOrdering.supplier': 'आपूर्तिकर्ता',
    'voiceOrdering.quantity': 'मात्रा',
    'voiceOrdering.unitPrice': 'यूनिट मूल्य',
    'voiceOrdering.deliveryDate': 'डिलीवरी तारीख',
    'voiceOrdering.tomorrow': 'कल',
    'voiceOrdering.totalAmount': 'कुल राशि',
    'voiceOrdering.pesoVerified': 'PESO अनुपालन सत्यापित',
    'voiceOrdering.confirmOrder': 'ऑर्डर की पुष्टि करें',
    
    // Supplier CRM Section
    'supplierCRM.title': 'समर्पित',
    'supplierCRM.titleHighlight': 'आपूर्तिकर्ता CRM',
    'supplierCRM.subtitle': 'एक ही डैशबोर्ड से अपने सभी आपूर्तिकर्ताओं और ऑर्डर का प्रबंधन करें',
    'supplierCRM.features.delivery.title': 'डिलीवरी ट्रैकिंग',
    'supplierCRM.features.delivery.description': 'अनुमानित आगमन समय और रूट अनुकूलन के साथ सभी शिपमेंट की रियल-टाइम GPS ट्रैकिंग।',
    'supplierCRM.features.reliability.title': 'विश्वसनीयता स्कोर',
    'supplierCRM.features.reliability.description': 'डिलीवरी समय, गुणवत्ता स्थिरता और अनुपालन इतिहास के आधार पर AI-संचालित आपूर्तिकर्ता रेटिंग।',
    'supplierCRM.features.autoTriggers.title': 'ऑटो ट्रिगर',
    'supplierCRM.features.autoTriggers.description': 'जब स्टॉक थ्रेशहोल्ड स्तर तक पहुंचता है या उपभोग पैटर्न के आधार पर स्वचालित पुनः ऑर्डरिंग।',
    'supplierCRM.features.aiAlerts.title': 'AI अलर्ट',
    'supplierCRM.features.aiAlerts.description': 'मूल्य उतार-चढ़ाव, आपूर्ति व्यवधान और इष्टतम ऑर्डरिंग विंडो के लिए भविष्यवाणी अलर्ट।',
    'supplierCRM.stats.onTimeDelivery': 'समय पर डिलीवरी दर',
    'supplierCRM.stats.avgRating': 'औसत आपूर्तिकर्ता रेटिंग',
    'supplierCRM.stats.support': 'सहायता और निगरानी',
    
    // Compliance Section
    'compliance.title': 'के लिए निर्मित',
    'compliance.titleHighlight': 'अनुपालन और स्केल',
    'compliance.subtitle': 'एंटरप्राइज़-ग्रेड सुरक्षा और नियामक अनुपालन अंतर्निहित',
    'compliance.features.pesoTracking.title': 'PESO ID ट्रैकिंग',
    'compliance.features.pesoTracking.description': 'हर आपूर्तिकर्ता और शिपमेंट के लिए PESO प्रमाणन का रियल-टाइम सत्यापन।',
    'compliance.features.gstInvoicing.title': 'GST ई-इनवॉइसिंग',
    'compliance.features.gstInvoicing.description': 'सरकारी पोर्टल के साथ एकीकृत स्वचालित GST-अनुपालित इनवॉइसिंग।',
    'compliance.features.auditLogs.title': 'ऑडिट लॉग',
    'compliance.features.auditLogs.description': 'अपरिवर्तनीय ब्लॉकचेन रिकॉर्ड के साथ पूर्ण लेनदेन इतिहास।',
    'compliance.features.mopngAligned.title': 'MoPNG और PNGRB संरेखित',
    'compliance.features.mopngAligned.description': 'पेट्रोलियम मंत्रालय और PNGRB नियमों के साथ पूर्णतः अनुपालित।',
    'compliance.alwaysActive': 'हमेशा सक्रिय',
    'compliance.trustedBy': 'भारत की अग्रणी ऊर्जा कंपनियों द्वारा भरोसेमंद',
    'compliance.iso27001': 'ISO 27001 प्रमाणित',
    'compliance.encryption': '256-बिट एन्क्रिप्शन',
    'compliance.soc2': 'SOC 2 अनुपालित',
    
    // Testimonials Section
    'testimonials.title': 'द्वारा भरोसेमंद',
    'testimonials.titleHighlight': 'उद्योग नेता',
    'testimonials.subtitle': 'देखें कि हमारे ग्राहक उर्जाव्यापार के बारे में क्या कहते हैं',
    'testimonials.review1.text': 'उर्जाव्यापार ने हमारी CBG खरीद प्रक्रिया को बदल दिया है। रियल-टाइम इन्वेंटरी दृश्यता और स्वचालित अनुपालन जांच ने हमारे सोर्सिंग समय को 60% कम कर दिया है। प्लेटफॉर्म की विश्वसनीयता बेजोड़ है।',
    'testimonials.review1.name': 'राजेश कुमार',
    'testimonials.review1.position': 'खरीद प्रमुख',
    'testimonials.review1.company': 'इंडियनऑयल कॉर्पोरेशन',
    'testimonials.review2.text': 'वॉयस ऑर्डरिंग फीचर एक गेम-चेंजर है। हमारी टीम अब चलते-फिरते ऑर्डर दे सकती है, और AI-संचालित मूल्य बेंचमार्किंग ने हमारे हरित ऊर्जा लक्ष्यों को पूरा करते हुए खरीद लागत पर काफी बचत करने में मदद की है।',
    'testimonials.review2.name': 'प्रिया शर्मा',
    'testimonials.review2.position': 'स्थिरता निदेशक',
    'testimonials.review2.company': 'भारत गैस',
    
    // CTA Section
    'cta.title': 'अपनी सुरक्षित करने के लिए तैयार हैं',
    'cta.titleHighlight': 'ग्रीन गैस आपूर्ति?',
    'cta.subtitle': '120+ थोक खरीदारों में शामिल हों जो पहले से ही उर्जाव्यापार पर CBG सोर्स कर रहे हैं',
    'cta.requestDemo': 'डेमो का अनुरोध करें',
    'cta.downloadApp': 'खरीदार ऐप डाउनलोड करें',
    'cta.quickSetup': 'त्वरित सेटअप',
    'cta.expertSupport': 'विशेषज्ञ सहायता',
    'cta.trialPeriod': 'परीक्षण अवधि',
    
    // Common
    'common.learnMore': 'और जानें',
    'common.getStarted': 'शुरू करें',
    'common.contactUs': 'संपर्क करें',
    'common.readMore': 'और पढ़ें'
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    return localStorage.getItem('language') || 'en';
  });

  const setLanguage = (lang: string) => {
    // Add smooth transition during language change
    document.body.style.transition = 'opacity 0.2s ease-in-out';
    document.body.style.opacity = '0.9';
    
    setTimeout(() => {
      setLanguageState(lang);
      localStorage.setItem('language', lang);
      document.body.style.opacity = '1';
    }, 100);
  };

  const t = (key: string): string => {
    const langTranslations = translations[language as keyof typeof translations];
    return langTranslations?.[key as keyof typeof langTranslations] || key;
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};