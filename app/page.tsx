'use client';
import { useEffect, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import ProductList from "./components/productList";
import FeaturesSection from "./components/featuresSection";
import HeroSection from "./components/heroSection";
import NavigationList from "./components/navigationList";
import ReviewSection from "./components/ReviewSection";

export default function HomePage() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="w-full bg-black text-white">
      {/* Hero Section */}

      <HeroSection />
<FeaturesSection />
      {/* Products Section */}
      <ProductList />
      <ReviewSection />

      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .bg-grid {
          background-image: radial-gradient(
            circle,
            rgba(255, 255, 255, 0.1) 1px,
            transparent 1px
          );
          background-size: 50px 50px;
        }
      `}</style>
    </div>
  );
}