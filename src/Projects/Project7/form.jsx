import { useState } from "react"

function Control() {
  const [name , setname] = useState('')
  const [password , setpass] = useState('')
  const [email , setemail] = useState('')
  return (
    <>
      <form action="" method="get">
        {/* Controlled inputs: value comes from state, updated via onChange */}
        <input type="text" value={name} onChange={(event) => setname(event.target.value)} on placeholder = "Enter the name"/>
        <input type="password" value={password} onChange={(event) => setpass(event.target.value)} placeholder = "Enter the password"/>
        <input type="text" value={email} onChange={(event) => setemail(event.target.value)} placeholder = "Enter the email"/>
        <button>submit</button>
        <button onClick = {() =>{setname('');setpass('');setemail('')}}>clear</button>
        {/* Showing live values below the form */}
        <h3>{name}</h3>
        <h3>{password}</h3>
        <h3>{email}</h3>
      </form>
    </>
  )
}

export default Control;