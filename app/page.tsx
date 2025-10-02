'use client';
import { Box } from '@mui/material';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import ArchitectureSection from '@/components/ArchitectureSection';
import DemoSection from '@/components/DemoSection';
import UseCasesSection from '@/components/UseCasesSection';
import PerformanceSection from '@/components/PerformanceSection';
import GettingStartedSection from '@/components/GettingStartedSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <Box>
      <Navigation />
      <main>
        <HeroSection />
        <Box id="features">
          <FeaturesSection />
        </Box>
        <Box id="architecture">
          <ArchitectureSection />
        </Box>
        <DemoSection />
        <Box id="use-cases">
          <UseCasesSection />
        </Box>
        <Box id="performance">
          <PerformanceSection />
        </Box>
        <GettingStartedSection />
      </main>
      <Footer />
    </Box>
  );
}
