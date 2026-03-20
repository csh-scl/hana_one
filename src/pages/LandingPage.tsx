import { motion } from 'motion/react';
import HeroSection from '@/components/landing/HeroSection';
import ServiceFlow from '@/components/landing/ServiceFlow';
import FeatureCards from '@/components/landing/FeatureCards';
import StatsSection from '@/components/landing/StatsSection';
import CTASection from '@/components/landing/CTASection';

export default function LandingPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <HeroSection />
      <ServiceFlow />
      <FeatureCards />
      <StatsSection />
      <CTASection />
    </motion.div>
  );
}
