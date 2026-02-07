import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from './includes/header/Header';
import Menu from './includes/menu/Menu';
import Footer from './includes/footer/Footer';

import AboutUs from './pages/AboutUs/AboutUs';
import ContactUs from './pages/ContactUs/ContactUs';
import Gallery from './pages/Gallery/Gallery';

function App() {
  return (
    <BrowserRouter>
      <div className="App">

        {/* COMMON HEADER */}
        <Header />

        {/* COMMON MENU */}
        <Menu />

        {/* DYNAMIC CONTENT */}
        <div id="content">
          <Routes>
            <Route path="/" element={<h2>Home Page</h2>} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/login" element={<h2>Login Page</h2>} />
          </Routes>
        </div>

        {/* COMMON FOOTER */}
        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;
