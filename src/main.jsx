import { createRoot } from 'react-dom/client';
import Navbar from './Components/Navbar/Navbar.jsx';
import Home from './Views/Home/Home.jsx';
import About from './Views/About/About.jsx';
import Contact from './Views/Contact/Contact.jsx';
import { BrowserRouter, Routes, Route } from 'react-router';
import Button from './Components/Button/Button.jsx';


const root = createRoot(document.getElementById('root'));
root.render(<>
  <BrowserRouter>
    <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
    </Routes>
  </BrowserRouter>

  </>
    );