import React from 'react'
import Propss from './Components/Propss'
import UseStatee from './Components/UseStatee'
import Cond_Rendering from './Components/Cond_Rendering'
import List_Render from './Components/List_Render'

const App = () => {
  return (
    <div>
      <Propss name='John Wick'  age ={45}/>
      <UseStatee/>
      <Cond_Rendering isloggedIn={false}/>
      <List_Render/>
    </div>
  )
}

export default App




