import List from "./List"

function App() {

     const fruits = [
          {id:1 , name:'Apple', calories:20 }
        , {id:2 , name:'Banana', calories: 40}
        , {id:3 , name:'Orange', calories: 60}
        , {id:4 , name:'Mango', calories: 70}
        , {id:5 , name:'Pineapple', calories: 20}
    ]
   const vegetables = [
          {id:6 , name:'Potato', calories: 53 }
        , {id:7 , name:'Cabbage', calories: 39 }
        , {id:8 , name:'Carrot', calories: 89 }
        , {id:9 , name:'Radish', calories: 75 }
        , {id:10 , name:'Tomato', calories: 63 }
    ]

  return (
    <div>
     <List items = {fruits} category= "Fruits"/>
     <List items = {vegetables} category= "Vegetables"/>
    </div>
  )
}

export default App
