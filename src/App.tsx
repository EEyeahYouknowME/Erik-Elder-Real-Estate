import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedProperties from './components/FeaturedProperties';
import Neighborhoods from './components/Neighborhoods';
import Blog from './components/Blog';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import MarketReport from './components/MarketReport';

type Page = 'home' | 'market-report';

function App() {
  const [page, setPage] = useState<Page>('home');

  if (page === 'market-report') {
    return <MarketReport onBack={() => setPage('home')} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <FeaturedProperties />
        <About />
        <Neighborhoods />
        <Testimonials />
        <Blog onReadFeatured={() => setPage('market-report')} />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}

export default App;
