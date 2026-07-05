import { Routes, Route } from "react-router-dom";

import ScrollToTop from "./components/scrolltotop";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Services from "./pages/services";
import Portfolio from "./pages/portfolio";
import Blog from "./pages/blog";
import Contact from "./pages/contact";
import Legale from "./pages/Legale";
import Github from "./pages/github";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/legal" element={<Legale />} />
        <Route path="/github" element={<Github />} />
      </Routes>

      <Footer />
      <ScrollToTop />
    </>
  );
}

export default App;