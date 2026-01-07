"use client";

import { motion } from "framer-motion";
interface section {
    title: string;
    content: string;    
    list?: string[];
    sec?: string;
}
export default function TermsOfServicePage() {
  const sections: section[] = [
    {
      title: "1. Introduction",
      content:
        "Welcome to WeLoveUsed. By accessing or using our website, you agree to follow these Terms of Service. If you do not agree, please discontinue use of the website.",
    },
    {
      title: "2. Eligibility",
      content:
        "To use our services or place orders, you must be at least 18 years old, or have permission from a parent or legal guardian.",
    },
    {
      title: "3. Your Account",
      content:
        "You may place orders without an account. However, an account may be automatically created during checkout to manage your orders, delivery information, and reviews.",
      list: [
        "You are responsible for safeguarding your account credentials.",
        "All activity under your account is your responsibility.",
        "Contact us immediately if you suspect unauthorised access.",
      ],
    },
    {
      title: "4. Orders & Payments",
      content:
        "All orders placed on WeLoveUsed must contain accurate information. Payments are processed securely through Stripe, and WeLoveUsed does not store your full payment details.",
      list: [
        "We reserve the right to cancel orders for suspected fraud or incorrect pricing.",
        "You must provide accurate contact and delivery details.",
      ],
    },
    {
      title: "5. Shipping & Delivery",
      content:
        "We use trusted third-party delivery companies, including Evri and Royal Mail, to deliver your orders.",
      list: [
        "Delivery times are estimates and not guaranteed.",
        "Responsibility for delays or lost parcels lies with the courier once dispatched.",
      ],
    },
    {
      title: "6. Returns & Refunds",
      content:
        "Returns and refunds are handled in accordance with UK consumer rights laws. Certain items may be exempt depending on product type and condition.",
    },
    {
      title: "7. Used Item Condition",
      content:
        "Many products sold on WeLoveUsed are pre-owned. We aim to photograph and describe items accurately, but minor cosmetic imperfections may exist.",
    },
    {
      title: "8. Reviews & User Content",
      content:
        "Users may post product reviews after ordering. Reviews must be honest and respectful.",
      list: [
        "We may moderate or remove inappropriate content.",
        "We may reuse reviews for marketing purposes.",
      ],
    },
    {
      title: "9. Prohibited Activities",
      content: "You agree not to engage in any activity that:",
      list: [
        "Attempts to hack, disrupt, or damage the website.",
        "Attempts to access another user's data.",
        "Involves fraudulent orders or payment activity.",
      ],
    },
    {
      title: "10. Intellectual Property",
      content:
        "All content on WeLoveUsed, including text, graphics, logos, images, and website design, is owned by or licensed to us and may not be reused without permission.",
    },
    {
      title: "11. Limitation of Liability",
      content:
        "WeLoveUsed is not responsible for indirect, incidental, or consequential damages arising from the use of our products or website. Your statutory rights remain unaffected.",
    },
    {
      title: "12. Updates to These Terms",
      content:
        "We may update these Terms from time to time. Continued use of the website constitutes acceptance of the updated Terms.",
    },
    {
      title: "13. Contact Us",
      content:
        "For questions about these Terms, please reach out to us at support@weloveused.co.uk.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800 px-6 py-10 max-w-3xl mx-auto">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-3xl font-bold mb-6"
      >
        Terms of Service
      </motion.h1>

      <div className="space-y-6">
        {sections.map((sec, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="p-4 border border-gray-200 rounded-xl bg-gray-50"
          >
            <h2 className="text-lg font-semibold mb-2">{sec.title}</h2>
            <p className="text-gray-700 text-sm leading-relaxed mb-2">
              {sec.content}
            </p>

            {/* Safe optional list handling */}
{(() => {
  const list = sec.list;
  if (!list || list.length === 0) return null;

  return (
    <ul className="space-y-1 mt-2">
      {list.map((item, j) => (
        <li key={j} className="flex items-start gap-2">
          <span className="text-blue-600 text-xs mt-1">▸</span>
          <span className="text-gray-700 text-sm">{item}</span>
        </li>
      ))}
    </ul>
  );
})()}

          </motion.div>
        ))}
      </div>
    </div>
  );
}
