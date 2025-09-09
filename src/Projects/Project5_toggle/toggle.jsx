import { useState } from "react";

function Toggle(){
    const [text , setText] = useState(true)
    return (
        <>
        <h1>Toggle text</h1>
        <button onClick={() => setText(!text)}>toggle</button>
        {
            text? <h2>this is text</h2>:null
             // If "text" is true, show <h2>this is text</h2>  
            // Otherwise, render nothing (null) 
        }
        
        </>
    )

}

export default Toggle;