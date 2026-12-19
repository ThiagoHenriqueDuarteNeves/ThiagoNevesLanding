import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Expertise from "@/components/Expertise";
import Performance from "@/components/Performance";
import Automation from "@/components/Automation";
import AiSection from "@/components/AiSection";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Dashboard from "@/components/Dashboard";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Expertise />
        <Performance />
        <Automation />
        <AiSection />
        <Projects />
        <Experience />
        <Dashboard />
        <Contact />
      </main>
    </>
  );
}
