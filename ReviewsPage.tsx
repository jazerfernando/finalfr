import { Star, Quote } from 'lucide-react';

export default function ReviewsPage() {
  const reviews = [
    {
      name: 'James T.',
      rating: 5,
      date: 'March 2024',
      text: 'Best fade I\'ve had in Auckland. Marcus is a master with clippers. Clean shop, professional service, and the attention to detail is unmatched.',
    },
    {
      name: 'Michael R.',
      rating: 5,
      date: 'March 2024',
      text: 'Always consistent, always sharp. Been going to Westside for over a year now. Never disappointed. Book with David, he knows what he\'s doing.',
    },
    {
      name: 'Chris K.',
      rating: 5,
      date: 'February 2024',
      text: 'Professional setup, skilled barbers, and great atmosphere. Jordan did an incredible job on my textured cut. Highly recommend.',
    },
    {
      name: 'Ryan P.',
      rating: 5,
      date: 'February 2024',
      text: 'These guys take their craft seriously. Clean environment, good vibes, and quality cuts every single time. Worth every dollar.',
    },
    {
      name: 'Daniel M.',
      rating: 5,
      date: 'January 2024',
      text: 'First time here and already booked my next appointment. Alex gave me exactly what I asked for. No more searching for barbers.',
    },
    {
      name: 'Tom S.',
      rating: 5,
      date: 'January 2024',
      text: 'Reliable and professional. The online booking system makes it easy to secure a spot. The team here delivers consistent quality.',
    },
    {
      name: 'Andrew L.',
      rating: 5,
      date: 'December 2023',
      text: 'Clean shop, skilled barbers, no gimmicks. Just solid barbering done right. This is my go-to spot now.',
    },
    {
      name: 'Mark W.',
      rating: 5,
      date: 'December 2023',
      text: 'Excellent service from start to finish. The consultation was thorough and the execution was flawless. Will definitely be back.',
    },
    {
      name: 'Ben H.',
      rating: 5,
      date: 'November 2023',
      text: 'Best barbershop in the Henderson area. Fair prices, skilled team, and they actually listen to what you want.',
    },
  ];

  const averageRating = 5.0;
  const totalReviews = reviews.length;

  return (
    <div className="pt-20 bg-dark-grey min-h-screen">
      <section className="relative py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">Client Reviews</h1>
          <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            See what our clients say about the Westside experience
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-black border-2 border-gold p-12 mb-16 text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-8 h-8 fill-gold text-gold" />
              ))}
            </div>
            <div className="text-5xl font-bold text-white mb-2">{averageRating.toFixed(1)}</div>
            <p className="text-gray-400 text-lg">
              Based on {totalReviews} reviews
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-black border border-gray-800 p-6 hover:border-gold transition-all group"
              >
                <Quote className="w-8 h-8 text-gold mb-4 opacity-50" />
                <div className="flex items-center space-x-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 leading-relaxed">{review.text}</p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                  <span className="text-white font-bold">{review.name}</span>
                  <span className="text-gray-500 text-sm">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Experience the Difference</h2>
          <p className="text-xl text-gray-400 mb-8">
            Join our satisfied clients and discover why Westside Barbers is the premier choice for men's grooming in Auckland
          </p>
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
