import React from 'react'
import './Card.css'
const Card = (props) => {
    console.log(props)
    return (
        < >
            <div className="card">
                <img className='cardImage' src={props.imageUrl} alt="" />

                <h2 className="cardTitle">{props.title}</h2>

                <p className="cardDescription">
                    {props.description}
                </p>
                <button className="cardButton">{props.buttonText}</button>
            </div>
        </>
    )
}

export default Card
