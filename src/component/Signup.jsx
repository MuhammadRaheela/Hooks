// import React, { useState } from 'react'
// import { getAuth } from 'firebase/auth'
// import { createUserWithEmailAndPassword } from 'firebase/auth'
// import {app} from '../firebase'


// const Signup = () => {
    
  
//     const [email, setEmail] = useState("")
//     const [password, setPassword] = useState("")

//     const auth = getAuth(app)
 
//   const Data =()=>{
//     createUserWithEmailAndPassword(auth,email,password)
//     setEmail("")
//     setPassword("")
    
//   }

  
//   return (
// <>

// <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)}/>
// <input type="text" value={password} onChange={(e)=>setPassword(e.target.value)}/>
// <button onClick={Data} >Button</button>

// </>

// )
// }

// export default Signup











import React from 'react'
import { getAuth,GoogleAuthProvider,signInWithPopup } from 'firebase/auth'
import {app} from '../firebase'


const Signup = () => {
const auth = getAuth(app)

const handleGoogle = () =>{
  const provider = new GoogleAuthProvider()
  signInWithPopup(auth,provider)

}
  return (
   <>
      <button onClick={handleGoogle}>Sign in with Google</button>
   </>
  )
}

export default Signup






