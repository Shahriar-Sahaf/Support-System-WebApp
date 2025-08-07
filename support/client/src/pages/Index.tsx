import SupportHeader from "@/components/SupportHeader";
import HeroSection from "@/components/HeroSection";
import TicketForm from "@/components/TicketForm";
import KnowledgeBase from "@/components/KnowledgeBase";
import ContactSection from "@/components/ContactSection";
import SupportFooter from "@/components/SupportFooter";
import LiveChat from "@/components/LiveChat";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SupportHeader />
      <HeroSection />
      <TicketForm />
      <KnowledgeBase />
      <ContactSection />
      <SupportFooter />
      <LiveChat />
    </div>
  );
};

export default Index;
