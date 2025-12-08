import { useState } from "react"
import React from 'react'

const MyComponent = () => {

    let [name,setName] = useState('Guest');
    let [age,setAge] = useState(20);
    let [isEmployed,setIsEmployed] = useState(true);


    const updateName= () => {
        setName("SpongeBob");              
    }
    const updateAge= () => {
        setAge(age +1);              
    }
    const updateIsEmployed = () => {
        setIsEmployed(!isEmployed)
    }
  return (
    <div>
        <p>Name: {name}</p>
        <button onClick={updateName}>Set Name</button>

        <p>Age: {age}</p>
        <button onClick={updateAge}>Increment Age</button>
  
        <p>Is Employed: {isEmployed?"Yes":"No"}</p>
        <button onClick={updateIsEmployed}>Increment Is Employed</button>
    </div>
    )
}

export default MyComponent