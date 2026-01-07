'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Mail, Globe } from 'lucide-react';

interface SubSection {
  subtitle: string;
  content?: string;
  list?: string[];
}

interface Section {
  number: string;
  title: string;
  content?: string;
  list?: string[];
  subsections?: SubSection[];
  footer?: string;
}

export default function PrivacyPolicyPage() {
  const today = new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' });

const sections: Section[] = [

    {
      number: '1',
      title: 'Information We Collect',
      subsections: [
        {
          subtitle: '1.1 Information You Provide to Us',
          content: 'When placing an order, creating an account, or contacting us, you may provide:',
          list: ['Full name', 'Email address', 'Phone number', 'Billing address', 'Delivery address', 'Order details', 'Account login information (if you choose to create an account)']
        },
        {
          subtitle: '1.2 Payment Information',
          content: '',
          list: [
            'All payments are processed securely by Stripe.',
            'We do NOT store or have access to your full card details.',
            'Stripe may collect payment-related information such as card type, last 4 digits, and billing postcode for verification.'
          ]
        },
        {
          subtitle: '1.3 Automatically Collected Information',
          content: 'When you browse our site, we may collect:',
          list: ['IP address', 'Browser type', 'Device information', 'Pages viewed', 'Cookies and tracking data for site functionality and analytics']
        }
      ]
    },
    {
      number: '2',
      title: 'How We Use Your Information',
      content: 'We use your information to:',
      list: [
        'Process and fulfil your orders',
        'Arrange delivery via third-party couriers (Evri, Royal Mail, or others)',
        'Communicate order updates, confirmations, and support',
        'Maintain your customer account (if created)',
        'Improve website performance and user experience',
        'Detect and prevent fraud or misuse',
        'Comply with legal and regulatory obligations'
      ]
    },
    {
      number: '3',
      title: 'Sharing Your Information',
      content: 'We only share your information with trusted third parties when necessary to operate our business:',
      subsections: [
        {
          subtitle: '3.1 Delivery Partners',
          content: 'We provide your name, delivery address, and contact details to: Evri, Royal Mail, or other courier partners. This is required to deliver your order.'
        },
        {
          subtitle: '3.2 Payment Processor',
          content: 'Payments are handled by: Stripe Payments UK, Ltd. Stripe processes your payment information securely. WeLoveUsed does not store or access your full payment card details.'
        },
        {
          subtitle: '3.3 Other Third Parties',
          content: 'We may also share information with: IT service providers (hosting, email delivery, security), Legal authorities if required by law, Fraud prevention services. We never sell your data to third parties.'
        }
      ]
    },
    {
      number: '4',
      title: 'Cookies & Tracking Technologies',
      content: 'We use cookies to:',
      list: [
        'Enable essential website functions',
        'Improve navigation and performance',
        'Analyse traffic and visitor behaviour',
        'You can manage cookies in your browser settings at any time.'
      ]
    },
    {
      number: '5',
      title: 'Data Retention',
      content: 'We retain personal data only for as long as necessary:',
      list: [
        'Order records: up to 6 years (legal requirement)',
        'Account information: until you request deletion',
        'Email communication: until no longer needed'
      ]
    },
    {
      number: '6',
      title: 'Your Rights',
      content: 'Under UK GDPR, you have the right to:',
      list: [
        'Access the personal data we hold about you',
        'Correct inaccurate information',
        'Request deletion of your data',
        'Restrict or object to processing',
        'Request transfer of your data',
        'Withdraw consent (for marketing)'
      ],
      footer: 'To exercise any of these rights, contact us at: support@weloveused.co.uk'
    },
    {
      number: '7',
      title: 'Data Security',
      content: 'We take strong measures to protect your personal data, including:',
      list: [
        'SSL encrypted website',
        'Secure payment processing with Stripe',
        'Restricted data access',
        'Regular system monitoring'
      ],
      footer: 'However, no online service can be 100% secure, and we encourage you to use strong passwords and protect your login details.'
    },
    {
      number: '8',
      title: 'Children\'s Privacy',
      content: 'We do not knowingly collect data from individuals under 16 years old. If you believe a child has provided data, contact us immediately.'
    },
    {
      number: '9',
      title: 'Changes to This Policy',
      content: 'We may update this Privacy Policy if our practices change or to comply with legal requirements. The updated version will always be posted on this page.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-b from-gray-50 to-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-start gap-4"
          >
            <Shield className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
              <p className="text-base text-gray-600">Last Updated: {today}</p>
              <p className="text-sm text-gray-500 mt-2">Welcome to WeLoveUsed. This Privacy Policy explains how we collect, use, and protect your personal information.</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Intro */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-12 p-6 bg-blue-50 border border-blue-200 rounded-lg"
        >
          <p className="text-sm text-gray-700">
            By using our website <span className="font-semibold">weloveused.co.uk</span>, you agree to the practices described in this policy. Please read this document carefully to understand our privacy practices.
          </p>
        </motion.div>

        {/* Sections */}
        <div className="space-y-8">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="scroll-mt-20"
              id={`section-${section.number}`}
            >
              {/* Section Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 font-semibold text-sm">
                  {section.number}
                </div>
                <h2 className="text-2xl font-bold text-gray-900 pt-0.5">{section.title}</h2>
              </div>

              {/* Main Content */}
              {section.content && (
                <p className="text-gray-700 ml-12 mb-3">{section.content}</p>
              )}

              {/* List Items */}
              {section.list && (
                <ul className="ml-12 space-y-2 mb-4">
                  {section.list.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-blue-600 font-bold mt-1">•</span>
                      <span className="text-gray-700 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Subsections */}
              {section.subsections && (
                <div className="ml-12 space-y-5">
                  {section.subsections.map((sub, i) => (
                    <div key={i}>
                      <h3 className="font-semibold text-gray-900 mb-2">{sub.subtitle}</h3>
                      {sub.content && (
                        <p className="text-gray-700 text-sm mb-3">{sub.content}</p>
                      )}
                   {sub.list && sub.list.length > 0 && (

  <ul className="space-y-1">
{sub.list?.map((item, j) => (
  <li key={j} className="flex items-start gap-2">
    <span className="text-blue-600 text-xs mt-1">▸</span>
    <span className="text-gray-700 text-sm">{item}</span>
  </li>
))}

                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Footer Text */}
              {section.footer && (
                <p className="ml-12 text-gray-700 text-sm mt-4 italic">{section.footer}</p>
              )}
            </motion.div>
          ))}
        </div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: sections.length * 0.05 }}
          className="mt-16 pt-12 border-t border-gray-200"
        >
          <div className="flex items-start gap-4 mb-4">
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 font-semibold text-sm">
              10
            </div>
            <h2 className="text-2xl font-bold text-gray-900 pt-0.5">Contact Us</h2>
          </div>

          <p className="text-gray-700 ml-12 mb-6">
            For questions about this Privacy Policy or your personal data, contact:
          </p>

          <div className="ml-12 space-y-3">
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <Mail className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <a href="mailto:support@weloveused.co.uk" className="text-blue-600 hover:text-blue-700 font-medium">
                support@weloveused.co.uk
              </a>
            </div>

            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <Globe className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <a href="https://weloveused.co.uk" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 font-medium">
                https://weloveused.co.uk
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}