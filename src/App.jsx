import "./globalStyles.scss";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/home";
import Voluntary from "./pages/voluntary";

function App() {
  return (
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/voluntary" element={<Voluntary />} />
        </Routes>
        <Footer />
      </BrowserRouter>
  );
}

export default App;
