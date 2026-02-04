import { useEffect, useState } from 'react'

export const useGameLogic = (cardValues: string[]) => {
    const [cards, setCards] = useState([]);
    const [flippedCards, setFlippedCards] = useState([]);
    const [matchedCards, setMatchedCards] = useState([]);
    const [score, setScore] = useState(0);
    const [moves, setMoves] = useState(0);
    const [isLocked, setIsLocked] = useState<boolean>(false);

    const shuffleArray = (array: string[]) => {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i +1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
        } 
        return (shuffled)
    }

    const initializeGame = () => {
        const shuffled = shuffleArray(cardValues);

        setCards(shuffled.map((value, index) => ({
        id: index,
        value,
        isFlipped: false,
        isMatched: false,
        })));
        

        setScore(0);
        setMoves(0);
        setMatchedCards([]);
        setFlippedCards([]);
        setIsLocked(false);
    }

    useEffect(() => {
        initializeGame();
    });

    const handleCardClick = (card) => {
        if (card.isFlipped || card.isMatched || isLocked || flippedCards.length === 2) {
        return;
        }

        const newCards = cards.map((c) => {
        if (c.id === card.id) {
            return {...c, isFlipped: true};
        } else {
            return c;
        }
        });
        setCards(newCards);

        const newFlippedCards = [...flippedCards, card.id];
        setFlippedCards(newFlippedCards);

        if (flippedCards.length === 1) {
        setIsLocked(true);
        const firstCard = cards[flippedCards[0]];
        if (firstCard.value === card.value) {
            setTimeout(()=> {
            setMatchedCards((prev) => [...prev, firstCard.id, card.id]);
            setScore((prev) => prev + 1);
            
            setCards((prev) => prev.map((c) => {
                if (c.id === card.id || c.id === firstCard.id) {
                    return {...c, isMatched: true};
                } else {
                    return c;
                }
                })
            );
            setFlippedCards([]);
            setIsLocked(false);
            }, 200)
        } else {
            setTimeout(() => {
            const flippedBackCards = newCards.map((c) => {
                if (newFlippedCards.includes(c.id) || c.id === card.id) {
                return {...c, isFlipped: false};
                } else {
                return c;
                }
                
            });
            setCards(flippedBackCards);
            setFlippedCards([]);
            setIsLocked(false);
            }, 500);
            
        }
        setMoves((prev) => prev + 1);
        }

    };

    const isGameComplete = matchedCards.length === cardValues.length;
    return {cards, score, moves, initializeGame, isGameComplete, handleCardClick};
}