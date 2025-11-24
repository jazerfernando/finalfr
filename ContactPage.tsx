import { MapPin, Phone, Clock } from 'lucide-react';

export default function ContactPage() {
  const openingHours = [
    { day: 'Monday', hours: '9:00 AM - 6:00 PM' },
    { day: 'Tuesday', hours: '9:00 AM - 6:00 PM' },
    { day: 'Wednesday', hours: '9:00 AM - 6:00 PM' },
    { day: 'Thursday', hours: '9:00 AM - 7:00 PM' },
    { day: 'Friday', hours: '9:00 AM - 7:00 PM' },
    { day: 'Saturday', hours: '9:00 AM - 5:00 PM' },
    { day: 'Sunday', hours: '9:00 AM - 2:00 PM' },
  ];

  return (
    <div className="pt-20 bg-dark-grey min-h-screen">
      <section className="relative py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">Get In Touch</h1>
          <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Visit us on Lincoln Road or book your appointment online
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-white mb-8">Contact Information</h2>

              <div className="space-y-6 mb-10">
                <div className="flex items-start space-x-4 p-6 bg-black border border-gray-800 hover:border-gold transition-all">
                  <MapPin className="w-6 h-6 text-gold mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-white font-bold mb-2">Location</h3>
                    <p className="text-gray-400">Shop 6, 52-54 Lincoln Road</p>
                    <p className="text-gray-400">Henderson, Auckland 0610</p>
                    <p className="text-gray-400">New Zealand</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 bg-black border border-gray-800 hover:border-gold transition-all">
                  <Phone className="w-6 h-6 text-gold mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-white font-bold mb-2">Phone</h3>
                    <a
                      href="tel:0983888811"
                      className="text-gray-400 hover:text-gold transition-colors"
                    >
                      (09) 838 8811
                    </a>
                  </div>
                </div>

              </div>

              <div className="bg-black border border-gray-800 p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <Clock className="w-6 h-6 text-gold" />
                  <h3 className="text-white font-bold text-xl">Opening Hours</h3>
                </div>
                <div className="space-y-3">
                  {openingHours.map((schedule, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center py-2 border-b border-gray-800 last:border-0"
                    >
                      <span className="text-white font-medium">{schedule.day}</span>
                      <span className="text-gray-400">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Walk-Ins Welcome</h2>
          <p className="text-xl text-gray-400">
            While we recommend booking ahead to secure your preferred time, we always do our best to accommodate walk-in clients during business hours.
          </p>
        </div>
      </section>
    </div>
  );
}
