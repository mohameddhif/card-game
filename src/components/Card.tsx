import React from 'react'
import { CardData } from '../hooks/useGameLogic'

interface CardProps {
    card: CardData;
    onClick: (card: CardData) => void;
}

const Card: React.FC<CardProps> = ({card, onClick}) => {
    

    return (
    <div className={`card ${card.isFlipped ? "flipped" : ""} ${card.isMatched ? "matched" : ""}`} onClick={() => onClick(card)}>
        <div className='card-front'>
            ?
        </div>
        <div className='card-back'>
            {card.value}
        </div>
    </div>
  )
}

export default Card
