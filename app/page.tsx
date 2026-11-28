import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Programs from "@/components/Programs";
import Why from "@/components/Why";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Join from "@/components/Join";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Gallery />
        <Programs />
        <Why />
        <Testimonials />
        <Join />
      </main>
      <Footer />
    </>
  );
}
