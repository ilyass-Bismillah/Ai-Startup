import Navbar from './components/Navbar';
import { BrowserRouter } from 'react-router-dom';
import LandingPage from './LandingPage';
import Footer from './components/Footer';


function App() {
  return (
  <>
  <BrowserRouter>
  <Navbar />
  <LandingPage />
  <Footer />
  </BrowserRouter>
  </>
  )
}

export default App