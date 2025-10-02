import { useState } from "react"

export default function Batsman() {
    const [runs, setRuns] = useState(0);
    const handleSignle =() =>{
        const updateRuns = runs+1;
        setRuns(updateRuns);
    }
    const handleFour =()=>{
        const updateRuns= runs+4;
        setRuns(updateRuns);
    }
    const handleSix =() =>{
        const updateRuns = runs+6;
        setRuns(updateRuns);
    }
    return (
        <div>
            <h3>Player: Bangla Batsman</h3>
            {
                runs >50 && <p>You score: 50</p>
            }
            <h1>Score: {runs}</h1>
            <button onClick={handleSignle}>singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}