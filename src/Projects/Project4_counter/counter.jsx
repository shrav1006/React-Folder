import { useState } from 'react'
function Counter() {
    const [num , setnum] = useState(0); 
    const incr = () =>{
        setnum(num+1);
    }
    const decr = () =>{
        setnum(num-1);
    }
    const reset = () =>{
        setnum(0);
    }
    
    return(
        <div>
        <h1>Counter App</h1>
        <h1>{num}</h1>
        <button  onClick={incr}>Increment</button>
        <button  onClick={decr}>Decrement</button>
        <button  onClick={reset}>Reset</button>
    </div>
    )
}

export default Counter;

