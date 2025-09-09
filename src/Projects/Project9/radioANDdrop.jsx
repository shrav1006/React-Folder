import { useState } from 'react'
function RD() {
    const [gender , setgen] = useState(" ")
    const [city , setcity] = useState(" ")
  
  return (
     <>
     <h1>Select Gender</h1>
       {/* Radio buttons (only one can be selected at a time because of same 'name') */}
      <input onChange={(event) => setgen(event.target.value)} type='radio' name='gender' value='male' id='male'/>
      <label htmlFor='male' > male</label>
      <input onChange={(event) => setgen(event.target.value)} type='radio' name='gender' value ='female' id='female'/> 
      <label htmlFor='female' > female</label>
      <br/>

      <h2> selected gender : {gender}</h2>
       {/* Dropdown menu using <select> with <option> choices */}
        <h1>select city</h1>
        <select onChange={(event) => setcity(event.target.value)} defaultValue={""}>
            <option  value = "pune"> pune </option>
            <option  value = "mumbai"> mumbai </option>
            <option  value = "nashik"> nashik </option>
            <option  value = "delhi"> delhi </option>
            <option value = "benglore"> benglore </option>
        </select>

        <h2> selected city :{city} </h2>
    </>
  )
}

export default RD;