
import User from './User.jsx'
function Props() {
    let userobj = {
      name : "name",
      age : "age",
      email :"mymail"
    }
    let userobj2 = {
      name : "name2",
      age : "age2",
      email :"mymail2"
    }
  return (
    <>
    {/*<User name="This is props" age={29} email = "mymail"/>*/}
    <User user={userobj}/>
    <User user={userobj2}/>
    </>
  )
}

export default Props;