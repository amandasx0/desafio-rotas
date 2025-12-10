import Layout from "../Layout"
import CardMission from "../CardMission"
import "./ourMission.scss"

const OurMission = () => {
    const items = [
        {
            title: "Acesso Equitativo",
            description: "Garantir que todos tenham acesso a cuidados de saúde de qualidade, independentemente de sua condição financeira."
        },
        {
            title: "Comunidade Forte",
            description: "Construir uma rede de profissionais de saúde dedicados a servir com compaixão e profissionalismo."
        },
        {
            title: "Bem-estar Total",
            description: "Oferecer atendimento integral em medicina geral e odontologia para melhorar a qualidade de vida."
        },
    ]


    return (
        <section className="Container-Our-Mission">
            <Layout>
                <h2>Nossa Missão</h2>
                <p className="Description-Our-Mission">Transformar vidas através do acesso universal a saúde de qualidade</p>

                <div className="Box-Cards">
                    {items.map(item => (
                    <CardMission
                        title={item.title}
                        description={item.description}
                    />
                ))}
                </div>
                
            </Layout>
        </section>
    )
}

export default OurMission