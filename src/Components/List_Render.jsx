import React from 'react'

const List_Render = () => {

    const students = [
        {id:1, name: 'John'},
        {id:2, name: 'Jane'},
        {id:3, name: 'Will'},
        {id:4, name: 'Katie'},
        {id:5, name: 'Nikki'},
    ];
  return (
    <>
      <ul>
        {
            students.map((studs)=>(
                <li key={studs.id}>ID: {studs.id} - Name: {studs.name}</li>
            ))
        }
      </ul>
    </>
  )
}

export default List_Render
