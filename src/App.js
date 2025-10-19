
import './App.css';
import Header from './header';
import Main from './main';
import Footer from './footer';
import { Route, Routes, Link } from 'react-router-dom';
import Contact from './Contact';
import Homepage from './Homepage';
import AboutLittleLemon from './AboutLittleLemon';
import ConfirmedBooking from './ConfirmedBooking';

function App() {
  return (
    <div className="App">
     <Header />
     <nav>
      <Link to="/" className="nav-item">Homepage</Link>
      <Link to="/Reservation" className="nav-item">Reservation</Link>
      <Link to="/AboutLittleLemon" className="nav-item">About Little Lemon</Link>
      <Link to="/contact" className="nav-item">Contact</Link>
	  </nav>
      <Routes>
          <Route path="/" element={<Homepage />}></Route>
          <Route path="/Reservation" element={<Main />}></Route>
          <Route path="/AboutLittleLemon" element={<AboutLittleLemon />}></Route>
          <Route path="/Contact" element={<Contact />}></Route>
         <Route path="/Confirmed" element={<ConfirmedBooking/>}></Route>
      </Routes>
     <Footer />
    </div>
  );
}

export default App;
