/*import React from 'react'

const Propss = (props) => {
  return (
    <div>
      <h1>Name :{props.name}
            Age :{props.age}
      </h1>
    </div>
  )
}

export default Propss */

//destructuring
import React from 'react'

const Propss = ({name, age}) => {
  return (
    <div>
      <h1>Name - {name} Age - {age}</h1>
    </div>
  )
}

export default Propss

