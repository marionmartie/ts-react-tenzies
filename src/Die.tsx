import { type JSX } from "react"
type Props = {
    // backgroundColor?: React.CSSProperties
    value: number
}

export default function Die({backgroundColor, value} : Props): JSX.Element {
    const styles = {
        backgroundColor: '#f9f9f9'
    }
    return (
        <button style={styles} className="rounded-md py-2 px-1 shadow-lg w-12 h-12 mx-auto cursor-pointer">
            {value}
        </button>
    )
}