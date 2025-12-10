import "./ourImpact.scss"

import Layout from "../Layout"
import CardImpact from "../CardImpact"

const OurImpact = () => {
    const items = [
        {
            title: "2,500+",
            description: "Pessoas Atendidas"
        },
        {
            title: "150+",
            description: "Profissionais Voluntários"
        },
        {
            title: "98%",
            description: "Satisfação dos Pacientes"
        },
        {
            title: "5+",
            description: "Anos de Dedicação"
        }
    ]

    return (
        <section className="Container-Our-Impact">
            <Layout>
            <h2>Nosso Impacto</h2>
            <p className="Description-Our-Impact">Transformando a saúde de nossa comunidade, um paciente de cada vez</p>

            <div className="Box-Card-Impact">
                {items.map(item => (
                    <CardImpact
                        title={item.title}
                        descrption={item.description}
                    />
                ))}
            </div>
            </Layout>
        </section>
    )
}

export default OurImpact