import { Scissors, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Scissors className="w-8 h-8 text-gold rotate-90" />
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight">WESTSIDE</h3>
                <p className="text-xs text-gold tracking-widest">BARBERS</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Premium barbering services on Lincoln Road, Auckland. Fresh cuts, clean fades, Westside style.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-gray-400 hover:text-gold transition-colors text-sm">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-gray-400 hover:text-gold transition-colors text-sm">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#reviews" className="text-gray-400 hover:text-gold transition-colors text-sm">
                  Reviews
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-gold mt-1 flex-shrink-0" />
                <span className="text-gray-400 text-sm">
                  Shop 6, 52-54 Lincoln Road<br />
                  Henderson, Auckland 0610
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="tel:0983888811" className="text-gray-400 hover:text-gold transition-colors text-sm">
                  (09) 838 8811
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="mailto:info@westsidebarbers.co.nz" className="text-gray-400 hover:text-gold transition-colors text-sm">
                  info@westsidebarbers.co.nz
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Hours</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between text-gray-400">
                <span>Mon-Wed:</span>
                <span>9am-6pm</span>
              </li>
              <li className="flex justify-between text-gray-400">
                <span>Thu-Fri:</span>
                <span>9am-7pm</span>
              </li>
              <li className="flex justify-between text-gray-400">
                <span>Saturday:</span>
                <span>9am-5pm</span>
              </li>
              <li className="flex justify-between text-gray-400">
                <span>Sunday:</span>
                <span>9am-2pm</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Westside Barbers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
