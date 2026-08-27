import Background3D from '@/components/Background3D';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import Services from '@/components/Services';
import MidPageCta from '@/components/MidPageCta';
import BookingSection from '@/components/BookingSection';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Background3D />
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Services />
        <MidPageCta />
        <BookingSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
