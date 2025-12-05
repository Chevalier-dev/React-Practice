import React from 'react'

const UserGreeting = (props) => {
  return ((props.isLoggedIn)?<h2>Welcome {props.name}</h2>:<h2>Please Login Sire</h2>
    
  )
}

export default UserGreeting