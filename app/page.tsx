import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Motion from '@/components/Motion';
import Stats from '@/components/Stats';
import Projects from '@/components/Projects';
import AiLab from '@/components/AiLab';
import Experience from '@/components/Experience';
import Certificates from '@/components/Certificates';
import About from '@/components/About';
import Contact from '@/components/Contact';

export default function Page() {
  return (
    <>
      <Motion />
      <Nav />
      <main id="main">
        <Hero />
        <Stats />
        <Projects />
        <AiLab />
        <Experience />
        <Certificates />
        <About />
        <Contact />
      </main>
    </>
  );
}
