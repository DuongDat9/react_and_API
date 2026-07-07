import Header from './components/Header.jsx'
import Banner from './components/Banner.jsx'
import Content from './components/Content.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div className="app-shell">
      <Header />
      <Banner />
      <main className="app-content">
        <Content />
      </main>
      <Footer />
    </div>
  )
}

export default App
