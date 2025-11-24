import { Check } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    { name: 'Standard Hair Cut', price: '$30', description: 'Classic haircut tailored to your preference.', features: ['Consultation', 'Cut', 'Style Finish'] },
    { name: 'Zero Fade', price: '$35', description: 'Clean fade down to the skin for a sharp look.', features: ['Fade Technique', 'Blend', 'Line Work'] },
    { name: 'Razor Fade', price: '$40', description: 'Smooth razor fade for an extra sharp finish.', features: ['Razor Work', 'Tight Blend', 'Line Up'] },
    { name: 'Clipper Cut (One Number All Over)', price: '$20', description: 'Simple and quick clipper cut.', features: ['One Number Cut', 'Neck Clean', 'Quick Service'] },
    { name: 'Beard Trim + Razor Line Up', price: '$20', description: 'Detailed beard grooming with razor lineup.', features: ['Beard Trim', 'Razor Line', 'Hot Towel'] },
    { name: 'Facial Shave', price: '$20', description: 'Clean facial shave with a smooth finish.', features: ['Hot Towel', 'Razor Shave', 'Moisturiser'] },
    { name: 'Head Shave', price: '$20', description: 'Full head shave using razor technique.', features: ['Razor Work', 'Hot Towel', 'Polished Finish'] },
    { name: 'Senior Citizens (Gold Card)', price: '$25', description: 'Discounted haircut for seniors with a Gold Card.', features: ['Standard Cut', 'Gentle Service'] },
    { name: 'Boys Under 10', price: '$25', description: 'Kids cut for children under 10.', features: ['Kid-Friendly', 'Quick Cut'] },
    { name: 'Kids Zero Fade', price: '$30', description: 'Zero fade haircut for children.', features: ['Fade Cut', 'Line Work'] },
    { name: 'Flat Top', price: '$35', description: 'Flat top style with precision shaping.', features: ['Shape Up', 'Precision Cut'] },
    { name: 'Design & Pattern', price: 'From $10', description: 'Custom hair designs and patterns.', features: ['Custom Design', 'Razor Detail'] },
    { name: 'Hair Color', price: '$35', description: 'Professional hair coloring service.', features: ['Color Application'] },
    { name: 'Wash & Shampoo', price: '$5', description: 'Hair wash and shampoo service.', features: ['Shampoo Wash'] },
    { name: 'Waxing', price: 'From $5', description: 'Wax services for grooming.', features: ['Wax Application'] }
  ];

  return (
    <div className="pt-20 bg-dark-grey min-h-screen">
      <section className="relative py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">Our Services</h1>
          <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Authentic West Side Barber services at affordable prices.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-10 text-center">Service List</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-black border border-gray-800 p-8 hover:border-gold transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-white group-hover:text-gold transition-colors">
                    {service.name}
                  </h3>
                  <span className="text-3xl font-bold text-gold">{service.price}</span>
                </div>
                <p className="text-gray-400 mb-6">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-3 text-gray-300">
                      <Check className="w-5 h-5 text-gold flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-white mb-6">Need Help Choosing?</h2>
          <p className="text-xl text-gray-400 mb-8">
            Call us and our barbers will guide you to the best service.
          </p>
          <a href="tel:0983888811" className="bg-gold text-black px-10 py-4 text-lg font-bold hover:bg-white transition-all inline-block">
            CALL NOW
          </a>
        </div>
      </section>
    </div>
  );
}
