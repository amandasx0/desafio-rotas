import Layout from "../Layout"
import CardVolunter from "../CardVolunter"
import "./volunter.scss"

const Volunter = () => {
    const items = [
        {
            title: "Impacto Direto",
            description: "Sua dedicação salva vidas e transforma comunidades"
        },
         {
            title: "Crescimento Pessoal",
            description: "Desenvolva habilidades e cresça profissionalmente"
        },
         {
            title: "Comunidade",
            description: "Faça parte de uma rede de profissionais comprometidos"
        },
    ]

    return (
        <section className="Container-Volunter">
            <Layout>
                <h2>Seja Voluntário</h2>
                <p>Junte-se a nós e faça a diferença na vida de pessoas que precisam</p>
                <div className="Box-Items-Volunter">
                    {items.map(item => (
                        <CardVolunter
                            title={item.title}
                            description={item.description}
                        />
                    ))}
                </div>
            </Layout>
        </section>
    )
}

export default Volunter