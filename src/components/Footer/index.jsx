import "./footer.scss";
import Layout from "../Layout";

import Heart from "../../assets/coracao.png";
import IconEmail from "../../assets/icon-email.png"
import IconLocation from "../../assets/icon-location.png"
import IconPhone from "../../assets/icon-phone.png"
import { Link, useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  const handleHome = () => {
    navigate("/");
  };

  return (
    <footer>
      <Layout>
        <div className="Box-Section">
          <section>
            <div className="Box-Image-Footer" onClick={handleHome}>
              <img src={Heart} alt="imagem de coração" />
              <h2>Médicos & Dentistas</h2>
            </div>
            <p>Saúde e cuidado sem barreiras para toda comunidade.</p>
          </section>
          <section>
            <h6>Contato</h6>
            <div className="Box-Information">
                <img src={IconEmail} alt="Icone de email" />
                <Link to={"#"}>contato@medico-dentista.org</Link>
            </div>
            <div className="Box-Information">
                <img src={IconPhone} alt="Icone de phone" />
                <Link to={"#"}>(11) 3000-0000</Link>
            </div>
            <div className="Box-Information">
                <img src={IconLocation} alt="Icone de localização" />
                <Link to={"#"}>São Paulo, Brasil</Link>
            </div>
          </section>
          <section>
            <h6>Redes Sociais</h6>
            <Link to={"#"}>Facebook</Link>
            <Link to={"#"}>Instagram</Link>
            <Link to={"#"}>Linkedin</Link>
          </section>
        </div>
        <p className="Text-Footer">
          © 2025 Médicos e Dentistas pela Comunidade. Todos os direitos
          reservados.
        </p>
      </Layout>
    </footer>
  );
};

export default Footer;
