import React from 'react'

const Card = () => {
    return (
        <div className='card'>
            <img src="https://images.unsplash.com/photo-1589254066007-898d52d910d3?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="profile picture" className='card-image'></img>
            <h2 className='card-title'>
                Sukumar
            </h2>
            <p className='card-text'>I read React Js and make websites.</p>
        </div>
    )
} 

export default Card