import UserGreeting from "./UserGreetings/UserGreeting"

function App() {
  return (
    <div>
      <UserGreeting name="Oggy" age={35} hasHouse={true} isLoggedIn={true}/>
      <UserGreeting name="Jack" age={39} hasHouse={false} isLoggedIn={true}/>
      
    </div>
  )
}

export default App
