import "./main.scss";
import { useNavigate } from "react-router-dom";
import Person from "../../assets/person.png";
import IconStethoscope from "../../assets/icon-stethoscope.png";
import Layout from "../Layout";
import Button from "../Button";

const Main = () => {
  const navigate = useNavigate();

  const handleVoluntary = () => {
    navigate("/voluntary");
  };

  return (
    <Layout>
      <section className="Container-Main">
        <div className="Box-All-Main">
          <div className="Box-Icon">
            <img src={IconStethoscope} alt="Icone do estetoscópio" />
            <p>Saúde para todos</p>
          </div>
          <h1>Saúde e cuidado sem barreiras</h1>
          <p className="Description-Main">
            Um projeto dedicado a oferecer atendimento médico e odontológico
            gratuito para pessoas que mais precisam na nossa comunidade.
          </p>

          <div className="Box-Button">
            <Button onClick={handleVoluntary}>Seja Voluntário</Button>
            <Button variant="outlined">Como Ajudar</Button>
          </div>
        </div>
        <img src={Person} alt="Imagem de um voluntário" className="Image-Person"/>
      </section>
    </Layout>
  );
};

export default Main;
