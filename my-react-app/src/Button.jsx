import React from 'react'

const Button = () => {
    let count = 0;
    const handleClick =() => console.log("Ouch");
    const handleClick2 =(name) => console.log(`Please stop clicking me, ${name}`);
    const handleClick3 =(name) => {
        if(count < 3){
            console.log(`${name} stop clicking me, ${count} times`);
            count++;           
        }
        else{
            console.log(`Please stop clicking me, ${name}`)
        }
    };
    const handleClick4 = (e) => e.target.textContent = "Ouch! 🤕";
    


  return (
    // <button onClick = {handleClick2("Bro")}>Click Me 😀</button> // If we pass arguments with parameters, the function gets invoked on its own
    // <button onClick = {() => handleClick2("Bro")}>Click Me 😀</button> // If we So we pass it inside a line function
    // <button onClick = {() => handleClick3("Bro")}>Click Me 😀</button>
    // <button onClick = {(e) => handleClick4(e)}>Click Me 😀</button>
    <button onDoubleClick = {(e) => handleClick4(e)}>Click Me 😀</button>

  )
}

export default Button