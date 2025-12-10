import "./cardImpact.scss"

const CardImpact = ({ title, descrption }) => {
    return (
        <div className="Box-Impact">
            <h6>{title}</h6>
            <p>{descrption}</p>
        </div>
    )
}

export default CardImpact