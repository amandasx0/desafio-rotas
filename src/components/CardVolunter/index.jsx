import "./cardVolunter.scss"

const CardVolunter = ({ title, description }) => {
    return (
        <div className="Box-Card-Volunter">
            <h6>{title}</h6>
            <p>{description}</p>
        </div>
    )
}

export default CardVolunter