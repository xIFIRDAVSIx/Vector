import Background from "@/components/Background/Background";
import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Departments from "@/components/Departments/Departments";
import Projects from "@/components/Projects/Projects";
import Achievements from "@/components/Achievements/Achievements";
import Team from "@/components/Team/Team";
import Contact from "@/components/Contact/Contact";
import Footer from "@/components/Footer/Footer";
export default function Home() {
  return (
    <>
      <Background />
      <Header />
      <main>
        <Hero />
        <About />
        <Departments />
        <Projects />
        <Achievements />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
