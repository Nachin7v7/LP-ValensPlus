import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import WhatIsValens from "@/components/WhatIsValens";
import ProtectionExamples from "@/components/ProtectionExamples";
import Features from "@/components/Features";
import FamilyManagement from "@/components/FamilyManagement";
import ParentalControl from "@/components/ParentalControl";
import SecuritySection from "@/components/SecuritySection";
import DashboardOverview from "@/components/DashboardOverview";
import ComparisonTable from "@/components/ComparisonTable";
import Ecosystem from "@/components/Ecosystem";
import Vision from "@/components/Vision";
import Waitlist from "@/components/Waitlist";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { useAnalytics } from "@/hooks/useAnalytics";

export default function LandingPage() {
  useAnalytics();

  return (
    <div className="w-full min-h-screen bg-white text-slate-900">
      <Navbar />
      <Hero />
      <ProblemSection />
      <WhatIsValens />
      <ProtectionExamples />
      <Features />
      <FamilyManagement />
      <ParentalControl />
      <SecuritySection />
      <DashboardOverview />
      <ComparisonTable />
      <Ecosystem />
      <Vision />
      <Waitlist />
      <FAQ />
      <Footer />
    </div>
  );
}
