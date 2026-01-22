import GameHeader from "./components/GameHeader"
import Card from "./components/Card"
import WinMessage from "./components/WinMessage"
import {useGameLogic} from "./hooks/useGameLogic"

const cardValues = [
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
];

function App() {
 const { cards, moves, score, isGameCompleted, initializeGame, handleClick } = useGameLogic(cardValues);

  return (
    <>
      <div className="app">
        <GameHeader score={score} moves={moves} onReset={initializeGame} />

        {isGameCompleted && <WinMessage moves={moves} />}

        <div className="cards-grid">
          {
            cards.map((card) => {
              return <Card key={card.id} card={card} onClick={() => handleClick(card)} />
            })
          }
        </div>
      </div>
    </>
  )
}

export default App
