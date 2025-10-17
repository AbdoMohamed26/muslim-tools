import Navbar from "./components/Navbar";
import PrayerContainer from "./components/PrayerContainer";
import Footer from "./components/Footer";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      {/* Navbar should be outside Routes so it renders on all pages */}
      <Navbar />
      <Routes>
        <Route path="/" element={<PrayerContainer />} />
        <Route path="/#home" element={<PrayerContainer />} />
        
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
