import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Work from './sections/Work';
import About from './sections/About';
import Pricing from './sections/Pricing';
import Contact from './sections/Contact';

export default function App() {
  return (
    <div id="top">
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <About />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
