import Die from "./Die"
import { useState, useEffect, useRef } from "react"
import { nanoid } from "nanoid"

type Die = {
  value: number,
  isHeld: boolean,
  id: string
}

function App() {
  

  const [dice, setDice] = useState( () => generateAllNewDice())
  const gameWon = dice.every(die => die.isHeld) && dice.every(die => die.value === dice[0].value)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (gameWon && buttonRef.current) {
      buttonRef.current.focus()
    } else {
      return 
    }
  }, [gameWon])

  // Generate 10 random numbers
  function generateAllNewDice(): Die[] {
    return new Array(10)
      .fill(0)
      .map(() => ({
        value: Math.ceil(Math.random() * 6),
        isHeld: false,
        id: nanoid()
      }))
  }

  function holdDice(id: string): void {
    setDice(prevDie => prevDie.map(die => 
      die.id === id ? 
        {...die, isHeld: !die.isHeld} : die
    ))
  }

  function roll(): void {
    if(!gameWon) {
      setDice(prevDie => prevDie.map(die => 
        die.isHeld ? die : { ...die, value: Math.ceil(Math.random() * 6) }
      ))
    }
  }

  return (
    <div className="max-w-md mx-auto bg-yellow-50 rounded-lg p-8 my-12">
      <h1 className="text-center text-2xl font-bold">Tenzies</h1>
      <div className="grid grid-cols-5 gap-8 py-8">
        {
          dice.map(el => (
            <Die key={el.id} id={el.id} held={el.isHeld} onHoldDice={holdDice} value={el.value} />
          ))
        }
        
        <div className="col-span-5 text-center">
          <button onClick={roll} ref={buttonRef} className="bg-red-500 text-white font-bold shadow-lg cursor-pointer px-4 py-2 rounded-lg">Roll</button>
        </div>
      </div>
    </div>
  )
}

export default App