'use client';
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
export default function ContactPage() {
const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  const contactMethods = [
     {
      icon: Mail,
      title: 'Email',
      details: 'support@weloveused.co.uk',
      description: 'We\'ll respond within 24 hours',
      href: 'mailto:support@weloveused.co.uk'
    },
    {
      icon: Phone,
      title: 'Phone',
      details: '+44 (0) 7932 703066 /0121 792 1966',
      description: 'Monday - Friday, 9am - 6pm',
      href: 'tel:+447932703066'
    },
    {
      icon: MapPin,
      title: 'Location',
      details: 'Birmingham, UK',
      description: 'You can as well do a pickup',
      href: 'https://maps.google.com'
    },
    {
      icon: Clock,
      title: 'Hours',
      details: '9:00 AM - 6:00 PM GMT',
      description: 'Everyday except weekends',
      href: '#'
    }
  ];




  const faqCategories = [
    {
      category: 'Ordering',
      faqs: [
        {
          question: 'How do I place an order?',
          answer: 'Browse our collection, select items you like, and add them to your cart. Click the cart icon to review your items and proceed to checkout. Follow the simple checkout process to complete your order.'
        },
        {
          question: 'Can I modify my order after placing it?',
          answer: 'Orders can be modified within 1 hour of placement. Contact our support team immediately at support@vintage.com with your order number and requested changes.'
        },
        {
          question: 'Do you accept guest checkout?',
          answer: 'Yes, you can checkout as a guest without creating an account. However, creating an account allows you to track orders and manage your wishlist.'
        }
      ]
    },
    {
      category: 'Payment',
      faqs: [
        {
          question: 'What payment methods do you accept?',
          answer: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, and Google Pay. All transactions are securely encrypted.'
        },
        {
          question: 'Is my payment information secure?',
          answer: 'Yes, we use industry-leading SSL encryption and comply with PCI DSS standards. Your payment details are never stored on our servers.'
        },
        {
          question: 'Do you offer payment plans?',
          answer: 'For orders over £200, we offer interest-free payment plans through Klarna. Select this option at checkout to split your payment into instalments.'
        }
      ]
    },
    {
      category: 'Shipping',
      faqs: [
        {
          question: 'How long does shipping take?',
          answer: 'Standard UK delivery takes 3-5 business days. Express delivery (1-2 business days) is available for orders placed before 2pm. International shipping is available to over 100 countries.'
        },
        {
          question: 'What are the shipping costs?',
          answer: 'Standard UK shipping is £4.99 for orders under £50, and FREE for orders over £50. Express delivery is £9.99. International shipping costs vary by location.'
        },
        {
          question: 'Can I track my order?',
          answer: 'Yes! You\'ll receive a tracking number via email as soon as your order ships. Track your parcel in real-time through our website or the carrier\'s tracking portal.'
        }
      ]
    },
    {
      category: 'Returns',
      faqs: [
        {
          question: 'What is your return policy?',
          answer: 'We offer a 30-day returns policy on unworn, unused items in original packaging. Items must be returned within 30 days of delivery for a full refund or exchange.'
        },
        {
          question: 'How do I initiate a return?',
          answer: 'You will need to contact our support team at support@weloveused.co.uk to initiate a return. Provide your order number and reason for return, and we will guide you through the process.'
        },
        {
          question: 'Do I need to return items in original packaging?',
          answer: 'For vintage and pre-owned items, original packaging is appreciated but not required. Items must be clean and in the condition described in the product listing.'
        }
      ]
    },
    {
      category: 'Refunds',
      faqs: [
        {
          question: 'How long does a refund take?',
          answer: 'Once we receive and inspect your returned item, we process refunds within 5-7 business days. The refund will appear in your original payment method within 1-2 weeks.'
        },
        {
          question: 'Can I get a refund without returning the item?',
          answer: 'Returns must be sent back to us for inspection before a refund is issued. Damaged or significantly different items will be refused and returned to you.'
        },
        {
          question: 'What if I\'m not satisfied with my refund?',
          answer: 'If you believe your refund has been processed incorrectly, contact our support team within 30 days with your order number and we\'ll investigate.'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">

      {/* Header */}
      <div className="bg-gradient-to-b from-gray-50 to-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Contact & Support</h1>
            <p className="text-base text-gray-600">Find answers to your questions or reach out to our team</p>
          </motion.div>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <motion.a
                key={index}
                href={method.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group block p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all duration-200"
              >
                <div className="flex items-start gap-3 mb-2">
                  <Icon className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">{method.title}</h3>
                    <p className="text-sm font-medium text-gray-800 mt-1">{method.details}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-600 pl-8">{method.description}</p>
              </motion.a>
            );
          })}
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Frequently Asked Questions</h2>
            <p className="text-base text-gray-600">Quick answers to common questions</p>
          </div>

          <div className="space-y-3">
            {faqCategories.map((section, sectionIndex) => (
              <div key={sectionIndex} className="space-y-2">
                {/* Category Title */}
                <h3 className="text-base font-bold text-gray-900 mt-8 mb-4 pt-4 border-t border-gray-200">
                  {section.category}
                </h3>

                {/* FAQs */}
              {section.faqs.map((faq, faqIndex) => {
  const uniqueId = `${sectionIndex}-${faqIndex}`;
  const isExpanded = expandedFaq === uniqueId; // just read the state

  return (
    <motion.div
      key={uniqueId}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: faqIndex * 0.05 }}
      className="border border-gray-200 rounded-lg overflow-hidden hover:border-gray-300 transition-colors"
    >
      <button
        onClick={() => setExpandedFaq(isExpanded ? null : uniqueId)}
        className="w-full px-4 py-3.5 flex items-start justify-between gap-3 hover:bg-gray-50 transition-colors text-left"
      >
        <span className="font-medium text-gray-900 text-sm">{faq.question}</span>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0 mt-0.5"
        >
          <ChevronDown className="w-5 h-5 text-gray-600" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
              <p className="text-sm text-gray-700 leading-relaxed">{faq.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
})}

              </div>
            ))}
          </div>
        </motion.div>

        {/* Support CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 bg-blue-50 border border-blue-200 rounded-lg p-8 text-center"
        >
          <h3 className="text-lg font-bold text-gray-900 mb-2">Didn't find what you're looking for?</h3>
          <p className="text-sm text-gray-700 mb-4">Our support team is here to help!</p>
          <a
            href="mailto:support@weloveused.co.uk"
            className="inline-block px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition"
          >
            Contact Support
          </a>
        </motion.div>
      </div>
    </div>
  );
}