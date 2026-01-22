import { useState, useEffect } from "react";

export const useGameLogic = (cardValues) => {
    const [cards, setCards] = useState([]);
 const [flippedCards, setFlippedCards] = useState([]);
 const [matchedCards, setMatchedCards] = useState([]);
 const [moves, setMoves] = useState(0);
 const [score, setScore] = useState(0);
 const [isLocked, setIsLocked] = useState(false);

 const shuffleArray = (array) => {
    const shuffledArray = [...array];
    for (let i = shuffledArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
    }
    return shuffledArray;
 }

 const initializeGame = () => {
    // Shuffle the cards
    const shuffledValues = shuffleArray(cardValues);
    
    const finalCards = shuffledValues.map((value, index) => {
      return {
        id: index,
        value,
        isFlipped: false,
        isMatched: false,
      }
    });
    setCards(finalCards);
    setIsLocked(false);
    setMoves(0);
    setScore(0);
    setFlippedCards([]);
    setMatchedCards([]);
 }

  useEffect(() => {
    initializeGame();

  }, []);

  const handleClick = (card) => {
    // don't do anything if the card is already flipped or matched
    if (card.isFlipped || card.isMatched || isLocked || flippedCards.length === 2) return;
    // update card flipped state
    const newCards = cards.map(c => {
      return c.id === card.id ? {...c, isFlipped: true} : c;
    })
    setCards(newCards);    
    // add to flipped cards
    const newFlippedCards = [...flippedCards, card.id];
    setFlippedCards(newFlippedCards);

    // check for match if two cards are flipped

    if (flippedCards.length === 1) {
      setIsLocked(true);
      const firstCard = cards[flippedCards[0]];
      if (firstCard.value === card.value) {
        setTimeout(() => {
          // it's a match
          setMatchedCards(prev => [...prev, firstCard.id, card.id]);
          setScore(prev => prev + 1);
          setCards((prev) => prev.map(c => {
            return c.id === firstCard.id || c.id === card.id ? {...c, isMatched: true} : c;
          }));
          setIsLocked(false);
          setFlippedCards([]);
        }, 500);
        
      } else {
        //flip back card 1, card 2
        setTimeout(() => {
          const flipBackCards = newCards.map(c => {
            return newFlippedCards.includes(c.id) || c.id === card.id ? {...c, isFlipped: false} : c;
          })
          setCards(flipBackCards);
          setFlippedCards([]);
          setIsLocked(false);
        }, 1000);
        
      }

      setMoves(prev => prev + 1);
    }
  }

  const isGameCompleted = matchedCards.length === cards.length

  return {
    cards,    
    moves,
    score,
    isLocked,
    isGameCompleted,
    initializeGame,
    handleClick
  }
}
