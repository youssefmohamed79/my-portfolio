import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectCards from "@/components/ProjectCards";
import Contact from "@/components/Contact";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <main>
      <SmoothScroll />
      <Navbar />
      <Hero />
      <ProjectCards />
      <Contact />
    </main>
  );
}