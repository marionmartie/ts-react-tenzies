import { type JSX } from "react"
type Props = {
    backgroundColor?: React.CSSProperties
    value: number
    onHoldDice: (id: string) => void
    id: string
    held: boolean
}

export default function Die({backgroundColor, value, onHoldDice, id, held} : Props): JSX.Element {
    const styles = {
        backgroundColor: held ? '#59E391' : 'white' 
    }

    return (
        <button onClick={() => onHoldDice(id)} style={styles} className="rounded-md py-2 px-1 shadow-lg w-12 h-12 mx-auto cursor-pointer">
            {value}
        </button>
    )
}