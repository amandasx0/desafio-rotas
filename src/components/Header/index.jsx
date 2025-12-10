import { useState } from "react";
import Button from "../Button";
import Heart from "../../assets/coracao.png";
import Layout from "../Layout";
import { Link, useNavigate } from "react-router-dom";
import "./header.scss";

const Header = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleVoluntary = () => {
    navigate("/voluntary");
    setMenuOpen(false);
  };

  const handleHome = () => {
    navigate("/");
    setMenuOpen(false);
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <header>
      <Layout>
        <div className="Container">

          <div className="Box-Title" onClick={handleHome}>
            <img src={Heart} alt="imagem de coração" />
            <h2>Médicos & Dentistas</h2>
          </div>

          <div className="Box-Link">
            <Link to="/">Home</Link>
            <Button variant="contained" onClick={handleVoluntary}>
              Seja voluntário
            </Button>
          </div>

          <div className={`Hamburger ${menuOpen ? "open" : ""}`} onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </div>

        </div>
      </Layout>

      <nav className={`MobileMenu ${menuOpen ? "show" : ""}`}>
        <Link to="/" onClick={handleHome}>Home</Link>

        <Button variant="contained" onClick={handleVoluntary}>
          Seja voluntário
        </Button>
      </nav>

      {menuOpen && <div className="Overlay" onClick={toggleMenu}></div>}
    </header>
  );
};

export default Header;