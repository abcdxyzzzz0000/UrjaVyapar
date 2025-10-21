import { Zap, Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[#0FA958] to-[#004AAD] rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold">UrjaVyapar</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              India's first AI-powered CBG marketplace connecting bulk buyers with verified, PESO-compliant producers.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#0FA958] transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#0FA958] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Platform</h3>
            <ul className="space-y-3">
              <li><a href="#features" className="text-gray-400 hover:text-[#0FA958] transition-colors">Features</a></li>
              <li><a href="#pricing" className="text-gray-400 hover:text-[#0FA958] transition-colors">Pricing</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#0FA958] transition-colors">Marketplace</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#0FA958] transition-colors">Mobile App</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#0FA958] transition-colors">API Access</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Resources</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-[#0FA958] transition-colors">Documentation</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#0FA958] transition-colors">Case Studies</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#0FA958] transition-colors">Blog</a></li>
              <li><a href="#compliance" className="text-gray-400 hover:text-[#0FA958] transition-colors">Compliance</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#0FA958] transition-colors">Support</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#0FA958] mt-0.5" />
                <div>
                  <div className="text-gray-400">sales@urjavyapar.in</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#0FA958] mt-0.5" />
                <div>
                  <div className="text-gray-400">+91 1800-123-4567</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0FA958] mt-0.5" />
                <div>
                  <div className="text-gray-400">Mumbai, Maharashtra, India</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-gray-400 text-sm">
              © 2024 UrjaVyapar. All rights reserved.
            </div>

            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-[#0FA958] transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-[#0FA958] transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-[#0FA958] transition-colors">Cookie Policy</a>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#0FA958] rounded"></div>
              <span>PESO Certified</span>
            </div>
            <div>•</div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#004AAD] rounded"></div>
              <span>PNGRB Registered</span>
            </div>
            <div>•</div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#FFA500] rounded"></div>
              <span>ISO 27001</span>
            </div>
            <div>•</div>
            <div>MoPNG Approved</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
