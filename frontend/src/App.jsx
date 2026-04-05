import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import './App.css';
import Home from './pages/Home';
import Movie from './pages/Movie';
import About from './pages/About';

function App() {

  return (
    <>
    <Router>
      <NavBar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movies' element={<Movie />} />
        <Route path='/about' element={<About />} />
        <Route path='*' element={<div className='text-center small-muted' style={{ marginTop: 48 }}>Page Not Found</div>} />
      </Routes>
      <Footer />
    </Router>
    </>

  )
}

export default App
