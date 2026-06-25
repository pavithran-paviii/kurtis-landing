import Navbar from '../../components/Navbar/Navbar';
import Hero from '../../components/Hero/Hero';
import WhoIsFor from '../../components/WhoIsFor/WhoIsFor';
import AmazingThings from '../../components/AmazingThings/AmazingThings';
import GameCode from '../../components/GameCode/GameCode';
import HowItWorks from '../../components/HowItWorks/HowItWorks';
import Testimonial from '../../components/Testimonial/Testimonial';
import Stats from '../../components/Stats/Stats';
import ReadyCTA from '../../components/ReadyCTA/ReadyCTA';
import Footer from '../../components/Footer/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhoIsFor />
        <AmazingThings />
        <GameCode />
        <HowItWorks />
        <Testimonial />
        <Stats />
        <ReadyCTA />
      </main>
      <Footer />
    </>
  );
}
