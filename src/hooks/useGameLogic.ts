import { useEffect, useState, useCallback } from 'react'

export interface CardData {
    id: number;
    value: string;
    isFlipped: boolean;
    isMatched: boolean;
}

export const useGameLogic = (cardValues: string[]) => {
    const [cards, setCards] = useState<CardData[]>([]);
    const [flippedCards, setFlippedCards] = useState<number[]>([]);
    const [score, setScore] = useState(0);
    const [moves, setMoves] = useState(0);
    const [isLocked, setIsLocked] = useState<boolean>(false);

    const shuffleArray = (array: string[]) => {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
        }
        return shuffled;
    }

    const initializeGame = useCallback(() => {
        const shuffled = shuffleArray(cardValues);

        setCards(shuffled.map((value, index) => ({
            id: index,
            value,
            isFlipped: false,
            isMatched: false,
        })));

        setScore(0);
        setMoves(0);
        setFlippedCards([]);
        setIsLocked(false);
    }, [cardValues]);

    useEffect(() => {
        initializeGame();
    }, [initializeGame]);

    const handleCardClick = (clickedCard: CardData) => {
        if (clickedCard.isFlipped || clickedCard.isMatched || isLocked || flippedCards.length === 2) {
            return;
        }

        // Flip the card
        setCards((prevCards) => 
            prevCards.map((c) => (c.id === clickedCard.id ? { ...c, isFlipped: true } : c))
        );

        const newFlippedCards = [...flippedCards, clickedCard.id];
        setFlippedCards(newFlippedCards);

        if (newFlippedCards.length === 2) {
            setIsLocked(true);
            setMoves((prev) => prev + 1);

            const firstCardId = newFlippedCards[0];
            const firstCard = cards.find(c => c.id === firstCardId);

            if (firstCard && firstCard.value === clickedCard.value) {
                // Match found
                setTimeout(() => {
                    setCards((prev) => prev.map((c) => 
                        (c.id === clickedCard.id || c.id === firstCardId) 
                            ? { ...c, isMatched: true } 
                            : c
                    ));
                    setScore((prev) => prev + 1);
                    setFlippedCards([]);
                    setIsLocked(false);
                }, 600);
            } else {
                // No match
                setTimeout(() => {
                    setCards((prev) => prev.map((c) => 
                        (c.id === clickedCard.id || c.id === firstCardId) 
                            ? { ...c, isFlipped: false } 
                            : c
                    ));
                    setFlippedCards([]);
                    setIsLocked(false);
                }, 1000);
            }
        }
    };

    const isGameComplete = cards.length > 0 && cards.every(card => card.isMatched);

    return { cards, score, moves, initializeGame, isGameComplete, handleCardClick };
}