import { useState } from 'react'

function Disable() {
  // yaha pe humne ek state banayi hai jisme by default "This is text" rakha hai
  // useState ek React ka hook hai jo hume variable ke sath ek function deta hai 
  // variable (text) me value store hoti hai aur function (setText) us value ko change karne ka kaam karta hai
  const [text , setText] = useState("This is text");  

  // yeh function button click hote hi chalega
  // aur jo text hai usko empty string bana dega, matlab text gayab ho jayega
  const disable = () => {
    setText(" ");
  }
  
  return (
    <>
      {/* Heading dikhane ke liye */}
      <h1>Toggle text after a click</h1>

      {/* yaha pe jo bhi text state me hoga wo screen pe dikhega */}
      <h1>{text}</h1>

      {/* button banaya hai, jab ispe click karenge toh disable() function chalega */}
      <button onClick={disable}>click me to disappear the text</button>
    </>
  )
}

export default Disable;