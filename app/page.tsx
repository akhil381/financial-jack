import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import NexusMap from "@/components/NexusMap";
import ProofStats from "@/components/ProofStats";
import Testimonials from "@/components/Testimonials";
import HowItWorks from "@/components/HowItWorks";
import FAQ from "@/components/FAQ";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is economic nexus and does my business have it?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Economic nexus requires businesses to collect and remit sales tax in states where they exceed certain sales thresholds — even without a physical presence. Most states set this at $100,000 in sales or 200 transactions annually.",
      },
    },
    {
      "@type": "Question",
      name: "What is SALT compliance and why does it matter?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SALT stands for State and Local Tax. SALT compliance refers to accurately calculating, collecting, and remitting sales and use taxes to every applicable state jurisdiction. Non-compliance can result in audits, back taxes, interest, and significant penalties.",
      },
    },
    {
      "@type": "Question",
      name: "What is a nexus study and how does it work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A nexus study is a formal analysis of your business's connections to various states — physical locations, employees, inventory, and sales volume — to determine where you have tax obligations.",
      },
    },
    {
      "@type": "Question",
      name: "How does the free consultation work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Book a 30-minute call with one of our CPAs at no charge and with no obligation. We'll discuss your business structure, current tax situation, any compliance concerns, and potential savings opportunities.",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <WhyUs />
        <NexusMap />
        <ProofStats />
        <Testimonials />
        <HowItWorks />
        <FAQ />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
