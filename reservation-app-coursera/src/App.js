
import './App.css';
import Header from './header';
import Main from './main';
import Footer from './footer';
import { Route, Routes, Link } from 'react-router-dom';
import Contact from './Contact';
import Homepage from './Homepage';
import AboutLittleLemon from './AboutLittleLemon';
import Reservation from './reservation';

function App() {
  return (
    <div className="App">
     <Header />
     <nav>
      <Link to="/" className="nav-item">Homepage</Link>
      <Link to="/" className="nav-item">Reservation</Link>
      <Link to="/about" className="nav-item">About Little Lemon</Link>
      <Link to="/contact" className="nav-item">Contact</Link>
	  </nav>
      <Routes>
        <Route path="/" element={<Homepage />}></Route>
        <Route path="/" element={<Contact />}></Route>
        <Route path="/" element={<AboutLittleLemon />}></Route>
        <Route path="/" element={<Reservation />}></Route>
      </Routes>
     <Main />
     <Footer />
    </div>
  );
}

export default App;
