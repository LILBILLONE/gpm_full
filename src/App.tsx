import Benefits from './components/Benefits';
import CampaignShowcase from './components/CampaignShowcase';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import WhatsAppButton from './components/WhatsAppButton';

const App = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <CampaignShowcase />
      <Benefits />
      <Pricing />
      <Testimonials />
      <ContactForm />
    </main>
    <Footer />
    <WhatsAppButton />
  </>
);

export default App;
