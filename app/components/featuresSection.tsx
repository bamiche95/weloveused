import { motion } from "framer-motion";
import { Truck, Lock, Headphones, BadgeCheck } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Get your items within 3-5 business days with real-time tracking",
    },
    {
      icon: Lock,
      title: "Secure Payment",
      description: "Your transactions are protected with industry-leading encryption",
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Our dedicated team is always ready to help with any questions",
    },
    {
      icon: BadgeCheck,
      title: "Authenticated Items",
      description: "Every product is verified and inspected for quality assurance",
    },
  ];

  return (
    <section className="w-full bg-white border-t border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group flex flex-col items-start p-4 rounded-lg hover:bg-gray-50 transition-colors duration-200"
              >
                {/* Icon Container */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="mb-3 p-2.5 rounded-lg bg-gray-100 text-gray-900 inline-flex"
                >
                  <Icon className="w-6 h-6" />
                </motion.div>

                {/* Content */}
                <h3 className="text-base font-semibold text-gray-900 mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}