import React from 'react'

const Student = (props) => {
  return (
    <div className='student-name'>
        <ul>
            <li>Name: {props.name}</li>
            <li>Age: {props.age}</li>
            <li>hasHouse: {props.hasHouse? "Yes":"No"}</li>
        </ul>
    </div>
  )
}

export default Student