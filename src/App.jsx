import Hero from './components/Hero'
import Highlight from './components/Highlight'
import Navbar from './components/Navbar'
import ModelSection from './components/ModelSection'
import FeaturesInGrid from './components/FeaturesInGrid'
import ChipComponent from './components/chipComponent'
import Footer from './components/Footer'



const App = () =>  {

  return (
    <>
     <main className="bg-black">
      <Navbar />
      <Hero />
      <Highlight />
      <ModelSection />
      <FeaturesInGrid />
      <ChipComponent />
      <Footer />
     </main>
    </>
  )
}

export default App;
