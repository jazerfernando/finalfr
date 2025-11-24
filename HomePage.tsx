import { Scissors, MapPin, Clock, Star } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="pt-20">
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg?auto=compress&cs=tinysrgb&w=1920')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
              Fresh Cuts. <span className="text-gold">Clean Fades.</span>
              <br />
              Westside Style.
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Premium barbering on Lincoln Road, Auckland
            </p>
            <a
              href="tel:0983888811"
              className="bg-gold text-black px-10 py-4 text-lg font-bold tracking-wide hover:bg-white transition-all transform hover:scale-105 inline-block"
            >
              CALL NOW
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gold rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-gold rounded-full"></div>
          </div>
        </div>
      </section>

      <section className="bg-dark-grey py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-black border border-gray-800 hover:border-gold transition-all">
              <Scissors className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Expert Barbers</h3>
              <p className="text-gray-400">
                Skilled professionals delivering precision cuts and fresh fades
              </p>
            </div>
            <div className="text-center p-8 bg-black border border-gray-800 hover:border-gold transition-all">
              <Star className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Premium Service</h3>
              <p className="text-gray-400">
                Top-tier grooming experience in a modern, clean environment
              </p>
            </div>
            <div className="text-center p-8 bg-black border border-gray-800 hover:border-gold transition-all">
              <MapPin className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Lincoln Road</h3>
              <p className="text-gray-400">
                Conveniently located in Henderson, Auckland
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Our Services</h2>
            <div className="w-24 h-1 bg-gold mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Haircut', price: '$35' },
              { name: 'Skin Fade', price: '$40' },
              { name: 'Beard Trim', price: '$25' },
              { name: 'Line-up', price: '$20' },
              { name: 'Student Cut', price: '$30' },
              { name: 'Kids Cut', price: '$28' },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-dark-grey p-6 border border-gray-800 hover:border-gold transition-all group"
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold text-white group-hover:text-gold transition-colors">
                    {service.name}
                  </h3>
                  <span className="text-2xl font-bold text-gold">{service.price}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('services')}
              className="text-gold font-bold tracking-wide hover:text-white transition-colors"
            >
              VIEW ALL SERVICES →
            </button>
          </div>
        </div>
      </section>

      <section className="bg-dark-grey py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Where Style Meets Precision
              </h2>
              <p className="text-gray-400 text-lg mb-6">
                Located in the heart of Henderson, Westside Barbers brings together
                traditional barbering expertise with modern style. Our team of skilled
                barbers is dedicated to delivering exceptional grooming experiences.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-6 h-6 text-gold mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-white font-bold">Location</p>
                    <p className="text-gray-400">54 Lincoln Road, Henderson, Auckland</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="w-6 h-6 text-gold mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-white font-bold">Hours</p>
                    <p className="text-gray-400">Mon-Fri: 9am-6pm | Sat: 9am-5pm | Sun: 10am-4pm</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => onNavigate('contact')}
                className="mt-8 bg-gold text-black px-8 py-3 font-bold tracking-wide hover:bg-white transition-colors"
              >
                GET DIRECTIONS
              </button>
            </div>
            <div className="relative h-96 lg:h-full">
              <img
                src="https://images.pexels.com/photos/1570807/pexels-photo-1570807.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Barbershop interior"
                className="w-full h-full object-cover border-2 border-gold"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready for a Fresh Look?</h2>
          <a
            href="tel:0983888811"
            className="bg-gold text-black px-10 py-4 text-lg font-bold tracking-wide hover:bg-white transition-all transform hover:scale-105 inline-block"
          >
            CALL NOW
          </a>
        </div>
      </section>
    </div>
  );
}
