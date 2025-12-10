import "./cardMission.scss"

const CardMission = ({ title, description }) => {
    return (
        <div className="Card-Mission">
            <h5>{title}</h5>
            <p>{description}</p>
        </div>
    )
}

export default CardMission