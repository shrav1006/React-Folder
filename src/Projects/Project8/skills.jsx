import { useState } from 'react'
function Skills() {
    const [skills , setSkill] = useState([]);
    const handle = (event) =>{
        console.log(event.target.value , event.target.checked);
        // event.target.value → which checkbox (java/react/etc.)
        // event.target.checked → true/false if checkbox is ticked
        if(event.target.checked){
          // Add selected skill to array
            setSkill([...skills , event.target.value])
        }
        else{
          // Remove unselected skill from array
            setSkill([skills.filter((s)=>s!== event.target.value)]);
        }
    }
    return (
    <>
      <h1>Select your skills</h1>
      {/* Each checkbox has a value (skill name) and triggers handle() on change */}
      <input onChange={handle} type='checkbox' id='java' value='java' /> 
      <label htmlFor="java">java</label>
     <br/>
      <input onChange={handle} type='checkbox' id='react' value='react' /> 
      <label htmlFor="react">react</label>
        <br/>
      <input onChange={handle} type='checkbox' id='html' value='html' /> 
      <label htmlFor="html">html</label>
         <br/>
      <input onChange={handle} type='checkbox' id='js' value='js' /> 
      <label htmlFor="js">js</label>
     <br/>
      <input onChange={handle} type='checkbox' id='css' value='css' /> 
      <label htmlFor="css">css</label>
      {/* Display selected skills as comma-separated string */}
      <h1>{skills.toString()}</h1>
    </>
  )
}

export default Skills;

