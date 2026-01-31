
import './App.css'
import Navbar from './assets/components/NavBar'
import Footer from './assets/components/Footer'
import HeroSection from "./assets/components/HeroSection"
import AboutSection from './assets/components/AboutSection'
import ProductsSection from './assets/components/ProductsSection'
import HeroEurope from './assets/components/HeroEurope'
import RoadmapSection from './assets/components/RoadmapSection'
import FooterSection from './assets/components/FooterSection'


function App() {

  return (
    <>
    <div className="app">
    {/* Navbar */}
    
    <Navbar/>

    {/* Main Content */}
    <main className="hero">
      <h1>By Europeans, for Europeans</h1>
      <p>
        Privacy and security that Europeans need, demand and expect.
        <br />
        Without giving other nations control over our data.
      </p>
    </main>

    <Footer/>
   
    
  </div>
  
    <div>
    <HeroSection/>
    <AboutSection/>
    <ProductsSection/>

    <HeroEurope/>
    <RoadmapSection/>
    <FooterSection/>
    
    </div>
    
    </>
  )
}

export default App
