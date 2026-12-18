import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Work from "@/components/Work";
import About from "@/components/About";
import Stack from "@/components/Stack";
import Services from "@/components/Services";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Work />
        <About />
        <Stack />
        <Services />
        <Contact />
      </main>
    </>
  );
}
