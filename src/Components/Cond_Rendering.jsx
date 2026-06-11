/*import React from 'react'

const Cond_Rendering = ({isloggedIn}) => {
    if(isloggedIn){
        return(
            <>
            <h2>LOGIN successful!!!!</h2>
            </>
        )
    }else{
  return (
    <>
      <h2>LOGIN failed, Try Again</h2>
    </>
  )
}
}

export default Cond_Rendering */

//ternary
import React from 'react'

const Cond_Rendering = ({isLoggedIn}) => {
  return (
    <>
      {isLoggedIn? <h1>welcome!!</h1>:<h1>Ooops! Try Again</h1>}
      {isLoggedIn && <h1>Welcome</h1>
      }
    </>
  )
}

export default Cond_Rendering
