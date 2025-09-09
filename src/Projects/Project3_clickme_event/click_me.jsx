
function Click_me() {
    function operation () {
        alert("Function called")
    }
    const fruit = (name) =>{
        alert("your fruit is ",name)
    }
  return (
    <>
    <button onClick={operation}>click me for operation function</button>
    <button onClick={() => fruit("apple")}>click me for fruit</button>
    </>
  )
}

export default Click_me;