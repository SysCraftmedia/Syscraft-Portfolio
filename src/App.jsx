import {
  Navbar,
  Hero,
  Introduction,
  SelectedWork,
  Services,
  Approach,
  About,
  Contact,
  Footer,
} from './components'

export default function App() {
  return (
    <div className="min-h-screen bg-offwhite text-charcoal">
      <Navbar />
      <main>
        <Hero />
        <Introduction />
        <SelectedWork />
        <Services />
        <Approach />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
