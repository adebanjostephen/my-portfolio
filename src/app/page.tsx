import About from "@/components/About";
import CertifiedTutor from "@/components/CertifiedTutor";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Project from "@/components/Project";
import SocialProof from "@/components/SocialProof";

export default function Home() {
  return (
    <div>
      <Hero />
      <About />
      <Project />
      <SocialProof />
      <CertifiedTutor />
      <Experience />
      <Contact />
    </div>
  );
}
