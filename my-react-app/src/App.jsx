import Student from "./Students/Student"

function App() {
  return (
    <div>
      <Student name="Oggy" age={35} hasHouse={true}/>
      <Student name="Jack" age={39} hasHouse={false}/>
    
    </div>
  )
}

export default App
