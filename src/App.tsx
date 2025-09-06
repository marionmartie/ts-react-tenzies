import Die from "./Die"
import { useState } from "react"
import { nanoid } from "nanoid"

type Die = {
  value: number,
  isHeld: boolean,
  id: string
}

function App() {
  

  const [dice, setDice] = useState( () => generateAllNewDice())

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
  return (
    <div className="max-w-md mx-auto bg-yellow-50 rounded-lg p-8 my-12">
      <h1 className="text-center text-2xl font-bold">Tenzies</h1>
      <div className="grid grid-cols-5 gap-8 py-8">
        {
          dice.map(el => (
            <Die value={el.value} />
          ))
        }
        
        <div className="col-span-5 text-center">
          <button className="bg-red-500 text-white font-bold shadow-lg cursor-pointer px-4 py-2 rounded-lg">Roll</button>
        </div>
      </div>
    </div>
  )
}

export default App