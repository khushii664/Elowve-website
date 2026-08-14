import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Women from "./pages/Women";
import Men from "./pages/Men";
import Lookbook from "./pages/Lookbook";
import CurateLook from "./pages/CurateLook";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ProductDetail from "./pages/ProductDetail";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/women" element={<Women />} />
        <Route path="/men" element={<Men />} />
        <Route path="/lookbook" element={<Lookbook />} />
        <Route path="/curate-a-look" element={<CurateLook />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
