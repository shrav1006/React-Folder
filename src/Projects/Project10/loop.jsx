function LOOP() {
  const userData = [
    {
        index:1,
        name : "shravani",
        age: 19
    },
    {
        index:2,
        name: "bhoomi",
        age : 10
    },
    {
        index:3,
        name:"bhavana",
        age:20
    }
  ]
  return (
     <>
      <table border={1} >
        <thead> {/* Table header row (column titles) */}
            <tr> {/* <tr> means table row it defines a horizontal row inside a table. */}
                <th>index</th>
               <th>name</th> 
               <th>age</th>
            </tr>
        </thead>
        <tbody>
            {   // Loop through each object in userData array
                userData.map((u , index) =>{  // Each row must have a unique key (here we use the loop index)
                    return(
                    <tr key = {index}>
                        {/* Display object values in table cells */}
                        <td>{u.index}</td>
                        <td>{u.name}</td> 
                        <td>{u.age}</td>
                    </tr>);
                })
            }
        </tbody>
      </table>
    </>
  )
}

export default LOOP