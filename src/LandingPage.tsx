import HeroSection from "./components/HeroSection"
import Teams from "./components/Teams"
import Skills from './components/Skills';
import Seo from "./components/Seo";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import Waitlist from "./components/Waitlist";

const LandingPage = () => {
  return (
    <div>
      <HeroSection />
      <Teams />
      <Skills />
      <Seo />
      <Testimonials />
      <Pricing />
      <Waitlist />
    </div>
  )
}

export default LandingPage
