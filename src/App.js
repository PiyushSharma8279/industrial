import About from "./Components/About";
import ContactForm from "./Components/ContactForm";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import HeroSlider from "./Components/HeroSlider";
import Products from "./Components/Products";
import Testimonials from "./Components/Testimonials";


export default function App() {
  return (
    <div className="font-sans text-gray-800">
      <Header />
      <HeroSlider />
      <About />
      <Products />
      <Testimonials />
      <ContactForm />
      <Footer />
    </div>
  );
}
