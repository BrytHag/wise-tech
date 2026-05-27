import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function ProjectFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'How long does a typical project take?',
      answer:
        'Project timelines vary based on complexity. Simple websites typically take 2-4 weeks, while custom applications may take 2-3 months. During our consultation, we\'ll provide you with a detailed timeline specific to your project needs.',
    },
    {
      question: 'How much do websites cost?',
      answer:
        'Website costs range from $2,000 for simple sites to $20,000+ for complex custom applications. The final price depends on features, design complexity, and functionality. We\'ll provide a transparent quote after understanding your requirements.',
    },
    {
      question: 'Do you work with startups?',
      answer:
        'Absolutely! We have extensive experience working with startups. We offer flexible pricing packages and can help you build your MVP within budget. Many of our success stories started with startups that are now thriving businesses.',
    },
    {
      question: 'Can Wise Tech manage our branding?',
      answer:
        'Yes! We provide complete branding services including logo design, brand identity, color schemes, and brand guidelines. We ensure consistency across all your digital and physical touchpoints.',
    },
    {
      question: 'Do you offer support after launch?',
      answer:
        'Yes, we provide ongoing support and maintenance packages for all our projects. This includes bug fixes, updates, security patches, and performance optimization. We have 24/7 support available for urgent issues.',
    },
    {
      question: 'What if I need changes after launch?',
      answer:
        'We make it easy! All our projects come with a revision period and ongoing support options. You can request changes, updates, or new features anytime. We\'ll provide transparent pricing for any additional work needed.',
    },
    {
      question: 'How do you handle confidentiality?',
      answer:
        'We take confidentiality seriously. All projects are covered by NDAs, and your business information is never shared. We only showcase work with explicit client permission in our portfolio.',
    },
    {
      question: 'Can you help with marketing my digital product?',
      answer:
        'Definitely! Beyond development, we offer digital marketing services including SEO, social media marketing, content creation, and paid advertising. We can build a complete growth strategy for your business.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 md:py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-600/5 to-transparent"></div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-16 animate-fade-in">
          <h2 className="section-title text-3xl md:text-4xl">Frequently Asked Questions</h2>
          <p className="section-subtitle text-base md:text-lg mt-4">Got questions? We've got answers. If not, just ask!</p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto mt-6"></div>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3 md:space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="group card p-0 overflow-hidden hover:border-blue-500/50 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.03}s` }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-start md:items-center justify-between p-4 md:p-6 text-left hover:bg-dark-700/50 transition-colors active:bg-dark-700"
              >
                <h3 className="text-base md:text-lg font-semibold text-white group-hover:text-blue-300 transition-colors pr-4">
                  {faq.question}
                </h3>
                <ChevronDown
                  size={20}
                  className={`text-blue-400 transition-transform duration-300 flex-shrink-0 mt-1 md:mt-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Answer */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 md:max-h-full' : 'max-h-0'
                }`}
              >
                <div className="px-4 md:px-6 pb-4 md:pb-6 text-gray-400 text-sm md:text-base border-t border-dark-700 pt-4 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 md:mt-16 text-center animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <p className="text-gray-300 mb-6 text-base">
            Didn't find the answer you're looking for?
          </p>
          <a
            href="https://wa.me/1234567890?text=Hi%20WISE%20TECH!%20I%20have%20a%20question%20about%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4"
          >
            Chat With Us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
